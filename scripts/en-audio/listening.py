"""
Builds the Klar English Listening test recordings from scripts/en-audio/listening-texts.json.

One mp3 per part. Each line is spoken by one of five British voices; {"pause": s} lines become
silence (reading time, as in the real test). The manifest also stores when each script line
starts, so practice mode can jump to the line that holds an answer.

Voices (all with licences that allow this use; credited on /en/kredit):
  narrator  Piper VCTK, speaker p228 (CC BY 4.0, CSTR VCTK Corpus, University of Edinburgh)
  f1        Piper Cori (public-domain LibriVox recordings)
  f2        Piper VCTK, speaker p250
  m1        Piper VCTK, speaker p243
  m2        Piper VCTK, speaker p274

Output: public/audio/en/listening/*.mp3 and lib/en/listening-audio.json
  id → { "src": "/audio/en/listening/s1-p1-<hash>.mp3", "dur": 312.4, "marks": [0, 4.1, …] }

  python scripts/en-audio/listening.py --voices <dir with en_GB-cori-high.onnx and en_GB-vctk-medium.onnx>
"""

import argparse
import hashlib
import json
import subprocess
import tempfile
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEXTS = Path(__file__).with_name("listening-texts.json")
OUT = ROOT / "public" / "audio" / "en" / "listening"
MANIFEST = ROOT / "lib" / "en" / "listening-audio.json"
RATE = 22050
GAP_S = 0.55  # between two spoken lines

VOICES = {
    "narrator": ("en_GB-vctk-medium.onnx", "p228"),
    "f1": ("en_GB-cori-high.onnx", None),
    "f2": ("en_GB-vctk-medium.onnx", "p250"),
    "m1": ("en_GB-vctk-medium.onnx", "p243"),
    "m2": ("en_GB-vctk-medium.onnx", "p274"),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voices", required=True, help="folder with the .onnx voice files")
    ap.add_argument("--length-scale", type=float, default=1.0)
    args = ap.parse_args()

    from piper import PiperVoice, SynthesisConfig

    models, cfgs = {}, {}
    for vid, (file, spk) in VOICES.items():
        path = Path(args.voices) / file
        if file not in models:
            models[file] = PiperVoice.load(str(path))
        sid = None
        if spk:
            sid = json.loads(Path(str(path) + ".json").read_text(encoding="utf-8"))["speaker_id_map"][spk]
        cfgs[vid] = (models[file], SynthesisConfig(speaker_id=sid, length_scale=args.length_scale, noise_scale=0.6, noise_w_scale=0.8))

    clips = json.loads(TEXTS.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    old = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    manifest, keep = {}, set()

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for clip in clips:
            sig = json.dumps(clip["lines"], ensure_ascii=False) + json.dumps(VOICES) + f"|{args.length_scale}"
            h = hashlib.sha1(sig.encode()).hexdigest()[:10]
            dst = OUT / f"{clip['id']}-{h}.mp3"
            keep.add(dst.name)
            src = f"/audio/en/listening/{dst.name}"
            if dst.exists() and old.get(clip["id"], {}).get("src") == src:
                manifest[clip["id"]] = old[clip["id"]]
                continue
            frames, marks = b"", []
            prev_spoken = False
            for line in clip["lines"]:
                if "pause" in line:
                    marks.append(round(len(frames) / 2 / RATE, 2))
                    frames += b"\x00\x00" * int(RATE * line["pause"])
                    prev_spoken = False
                    continue
                if prev_spoken:
                    frames += b"\x00\x00" * int(RATE * GAP_S)
                marks.append(round(len(frames) / 2 / RATE, 2))
                voice, cfg = cfgs[line["voice"]]
                raw, norm = tmp / "raw.wav", tmp / "norm.wav"
                with wave.open(str(raw), "wb") as wf:
                    voice.synthesize_wav(line["text"], wf, syn_config=cfg)
                # every voice → mono 22 kHz, loudness-matched, so the speakers sound alike in level
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", "loudnorm=I=-19:TP=-2", "-ac", "1", "-ar", str(RATE), "-sample_fmt", "s16", str(norm)],
                    check=True,
                )
                with wave.open(str(norm), "rb") as w:
                    frames += w.readframes(w.getnframes())
                prev_spoken = True
            joined = tmp / "clip.wav"
            with wave.open(str(joined), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(RATE)
                w.writeframes(frames)
            subprocess.run(
                ["ffmpeg", "-y", "-loglevel", "error", "-i", str(joined), "-ac", "1", "-ar", "44100", "-b:a", "56k", str(dst)],
                check=True,
            )
            manifest[clip["id"]] = {"src": src, "dur": round(len(frames) / 2 / RATE, 1), "marks": marks}
            print(f"  {clip['id']}: {manifest[clip['id']]['dur']} s")

    for f in OUT.glob("*.mp3"):  # drop recordings whose script changed
        if f.name not in keep:
            f.unlink()
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"listening audio: {len(manifest)} parts")


if __name__ == "__main__":
    main()
