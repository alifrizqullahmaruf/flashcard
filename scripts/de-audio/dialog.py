"""
Builds the dialog audio from scripts/de-audio/dialog-texts.json: one mp3 per line, spoken by
"m" (Piper Thorsten, CC0 dataset) or "f" (Piper Kerstin, CC0 dataset).

Output: public/audio/de/dialog/*.mp3 and lib/de/dialog-audio.json  ("m|text" → src)

  python scripts/de-audio/dialog.py --male de_DE-thorsten-high.onnx --female de_DE-kerstin-low.onnx
"""

import argparse
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEXTS = Path(__file__).with_name("dialog-texts.json")
OUT = ROOT / "public" / "audio" / "de" / "dialog"
MANIFEST = ROOT / "lib" / "de" / "dialog-audio.json"

# same clean-up as the word audio: trim silence, even loudness
AF = (
    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
    "loudnorm=I=-16:TP=-1.5:LRA=11,adelay=60|60,apad=pad_dur=0.12"
)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--male", required=True)
    ap.add_argument("--female", required=True)
    ap.add_argument("--length-scale", type=float, default=1.05)
    args = ap.parse_args()

    import wave
    from piper import PiperVoice, SynthesisConfig

    voices = {"m": PiperVoice.load(args.male), "f": PiperVoice.load(args.female)}
    cfg = SynthesisConfig(length_scale=args.length_scale, noise_scale=0.6, noise_w_scale=0.8)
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
                with wave.open(str(raw), "wb") as wf:
                    voices[line["who"]].synthesize_wav(line["text"], wf, syn_config=cfg)
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", AF, "-ac", "1", "-ar", "44100", "-b:a", "64k", str(dst)],
                    check=True,
                )
            manifest[line["key"]] = f"/audio/de/dialog/{dst.name}"
            if n % 50 == 0:
                print(f"  {n}/{len(lines)}")

    for f in OUT.glob("*.mp3"):  # drop clips whose text changed
        if f.name not in keep:
            f.unlink()
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"dialog audio: {len(manifest)} lines")


if __name__ == "__main__":
    main()
