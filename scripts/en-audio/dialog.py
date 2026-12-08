"""
Builds the Klar English dialog audio from scripts/en-audio/dialog-texts.json: one mp3 per line,
spoken by "f" (Piper Cori, public-domain LibriVox recordings, same voice as the cards) or
"m" (Piper VCTK speaker p243, CC BY 4.0, also used in the Listening tests).

Output: public/audio/en/dialog/*.mp3 and lib/en/dialog-audio.json  ("m|text" → src)

  python scripts/en-audio/dialog.py --voices <dir with en_GB-cori-high.onnx and en_GB-vctk-medium.onnx>
"""

import argparse
import hashlib
import json
import subprocess
import tempfile
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEXTS = Path(__file__).with_name("dialog-texts.json")
OUT = ROOT / "public" / "audio" / "en" / "dialog"
MANIFEST = ROOT / "lib" / "en" / "dialog-audio.json"

VOICES = {"f": ("en_GB-cori-high.onnx", None), "m": ("en_GB-vctk-medium.onnx", "p243")}

# same clean-up as the German dialogs: trim silence, even loudness
AF = (
    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
    "loudnorm=I=-16:TP=-1.5:LRA=11,adelay=60|60,apad=pad_dur=0.12"
)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voices", required=True, help="folder with the .onnx voice files")
    ap.add_argument("--length-scale", type=float, default=1.05)
    args = ap.parse_args()

    from piper import PiperVoice, SynthesisConfig

    models, cfgs = {}, {}
    for who, (file, spk) in VOICES.items():
        path = Path(args.voices) / file
        if file not in models:
            models[file] = PiperVoice.load(str(path))
        sid = json.loads(Path(str(path) + ".json").read_text(encoding="utf-8"))["speaker_id_map"][spk] if spk else None
        cfgs[who] = (models[file], SynthesisConfig(speaker_id=sid, length_scale=args.length_scale, noise_scale=0.6, noise_w_scale=0.8))

    lines = json.loads(TEXTS.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    manifest, keep = {}, set()

    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.wav"
        for n, line in enumerate(lines, 1):
            h = hashlib.sha1(f"{line['key']}|{args.length_scale}".encode()).hexdigest()[:12]
            dst = OUT / f"{h}.mp3"
            keep.add(dst.name)
            if not dst.exists():
                voice, cfg = cfgs[line["who"]]
                with wave.open(str(raw), "wb") as wf:
                    voice.synthesize_wav(line["text"], wf, syn_config=cfg)
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", AF, "-ac", "1", "-ar", "44100", "-b:a", "64k", str(dst)],
                    check=True,
                )
            manifest[line["key"]] = f"/audio/en/dialog/{dst.name}"
            if n % 50 == 0:
                print(f"  {n}/{len(lines)}")

    for f in OUT.glob("*.mp3"):  # drop clips whose text changed
        if f.name not in keep:
            f.unlink()
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"dialog audio: {len(manifest)} lines")


if __name__ == "__main__":
    main()
