"""Raw espeak-ng phonemes for every headword (scripts/pron/texts.json → scripts/pron/raw.json).

Uses the espeak-ng bundled with piper-tts (the same phonemizer the card voices are built on):
    pip install piper-tts
    python scripts/pron/espeak.py

Voices: German "de", English "en" (British, non-rhotic — matches the Cori recordings).
The output is turned into IPA + an Indonesian-style respelling by scripts/pron/build.ts.
"""
import json
import os
import sys

import piper.espeakbridge as espeak

HERE = os.path.dirname(os.path.abspath(__file__))
VOICES = {"de": "de", "en": "en"}


def main():
    espeak.initialize(os.path.join(os.path.dirname(espeak.__file__), "espeak-ng-data"))
    texts = json.load(open(os.path.join(HERE, "texts.json"), encoding="utf-8"))
    out = {}
    for course, voice in VOICES.items():
        espeak.set_voice(voice)
        # "…" and "/" would split into odd clauses; the phonemes of each clause are joined by a space
        out[course] = {t: " ".join(p for p, _, _ in espeak.get_phonemes(t.replace("/", " ").replace("…", " ")) if p) for t in texts[course]}
        print(course, len(out[course]), file=sys.stderr)
    json.dump(out, open(os.path.join(HERE, "raw.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
