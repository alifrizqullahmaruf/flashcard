"""Build Japanese dialog and vocabulary MP3s with Kokoro-82M and Misaki.

Run after npm ci with ffmpeg, kokoro, misaki and pyopenjtalk (or
pyopenjtalk-plus on Windows) installed. Supply a local directory containing
config.json, kokoro-v1_0.pth, jm_kumo.pt and jf_alpha.pt from REVISION.

    python scripts/ja-audio/dialog.py /path/to/kokoro
    python scripts/ja-audio/dialog.py /path/to/kokoro --cards --workers 4
"""

import argparse
import hashlib
import json
import subprocess
from concurrent.futures import ProcessPoolExecutor
from functools import cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AUDIO = ROOT / "public" / "audio" / "ja"
REVISION = "f3ff3571791e39611d31c381e3a41a3af07b4987"
VOICES = {"m": "jm_kumo", "f": "jf_alpha"}


def init_renderer(model_dir: Path, speakers: set[str], threads: int):
    import torch
    from kokoro import KModel
    from misaki.ja import JAG2P

    global model, g2p, voices
    torch.set_num_threads(threads)
    model = KModel(
        repo_id="hexgrad/Kokoro-82M",
        config=str(model_dir / "config.json"),
        model=str(model_dir / "kokoro-v1_0.pth"),
    ).eval()
    g2p = JAG2P(version="pyopenjtalk")
    voices = {
        name: torch.load(model_dir / f"{name}.pt", map_location="cpu", weights_only=True)
        for name in speakers
    }


def render(job: tuple[str, str, Path]):
    voice, speech, target = job
    phonemes, _ = g2p(speech)
    if not phonemes:
        raise ValueError(f"No phonemes for {speech}")
    audio = model(phonemes, voices[voice][len(phonemes) - 1])
    if not audio.numel() or not audio.isfinite().all():
        raise ValueError(f"Invalid audio for {speech}")

    pending = target.with_suffix(".mp3.tmp")
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", "24000",
            "-ac", "1", "-i", "pipe:0", "-af", "loudnorm=I=-17:TP=-1.5:LRA=8",
            "-ar", "24000", "-ac", "1", "-b:a", "64k", "-f", "mp3", str(pending),
        ],
        input=audio.float().contiguous().numpy().tobytes(),
        check=True,
    )
    pending.replace(target)
    return target.name


def card_reader():
    """Keep dictionary pitch only if the model's reading matches the card."""
    import pyopenjtalk
    from misaki.ja import JAG2P

    phonemes = JAG2P(version="pyopenjtalk")
    homophones = str.maketrans("ヲヂヅ", "オジズ")

    def matches(text: str, expected: str):
        kana = pyopenjtalk.g2p(text, kana=True).translate(homophones)
        # Open JTalk spells long vowels with ー (キョウ → キョー).
        return len(kana) == len(expected) and all(
            a == b or (a == "ー" and b in "アイウエオ") for a, b in zip(kana, expected)
        )

    @cache
    def choose(source: str, reading: str, speech: str):
        expected = speech.translate(homophones)
        if matches(source, expected):
            # Reuse the kana clip if the model input, including pitch, is identical.
            if source != speech and source != reading and not source.endswith("。"):
                if phonemes(source)[0] == phonemes(reading)[0]:
                    return reading
            return source
        # e.g. 九じ → くじ, not きゅうじ; 何時 → なんじ, not なにじ.
        if matches(reading, expected):
            return reading
        if matches(speech, expected):
            return speech
        raise ValueError(f"Cannot render {source} as {speech}")

    return choose


def main(model_dir: Path, cards: bool, workers: int):
    collector = Path(__file__).with_name("collect-cards.ts" if cards else "collect-dialogs.ts")
    tsx = ROOT / "node_modules" / "tsx" / "dist" / "cli.mjs"
    lines = json.loads(subprocess.check_output(["node", str(tsx), str(collector)], cwd=ROOT))
    folder = "cards" if cards else "dialog"
    output = AUDIO / folder
    output.mkdir(parents=True, exist_ok=True)
    manifest_path = ROOT / "lib" / "ja" / ("card-audio.json" if cards else "dialog-audio.json")

    manifest = {}
    jobs = {}
    choose = card_reader() if cards else None
    for line in lines:
        voice = VOICES[line["voice"]]
        speech = line["speech"]
        if choose:
            speech = choose(line["source"], line["reading"], speech)
        fingerprint = f"{REVISION}|misaki-pyopenjtalk|{voice}|{speech}"
        filename = hashlib.sha256(fingerprint.encode("utf-8")).hexdigest()[:16] + ".mp3"
        target = output / filename
        shared = AUDIO / "dialog" / filename
        if cards and shared.is_file():
            target = shared
        if not target.exists():
            jobs[target] = (voice, speech, target)
        manifest[line["key"]] = f"/audio/ja/{target.parent.name}/{filename}"

    if jobs:
        speakers = {job[0] for job in jobs.values()}
        with ProcessPoolExecutor(
            max_workers=workers,
            initializer=init_renderer,
            initargs=(model_dir, speakers, max(1, 4 // workers)),
        ) as pool:
            for index, _ in enumerate(pool.map(render, jobs.values()), start=1):
                if index % 25 == 0 or index == len(jobs):
                    print(f"Generated {index}/{len(jobs)} clips", flush=True)

    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(manifest)} entries to {manifest_path.relative_to(ROOT)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model_dir", type=Path)
    parser.add_argument("--cards", action="store_true")
    parser.add_argument("--workers", type=int, default=1)
    args = parser.parse_args()
    main(args.model_dir, args.cards, args.workers)
