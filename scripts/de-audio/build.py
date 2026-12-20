"""Build German or British English MP3s and the course audio manifest.

Run scripts/{de,en}-audio/collect.ts and scripts/pron/build.ts first. Requires
piper-tts (with [[phoneme]] support), ffmpeg, and the matching .onnx.json.

    python scripts/de-audio/build.py --voice path/to/de_DE-thorsten-high.onnx
    python scripts/de-audio/build.py --course en --voice path/to/en_GB-cori-high.onnx
"""

import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import unicodedata
import wave
from pathlib import Path

from piper_tts import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parents[2]
PRON = ROOT / 'scripts' / 'pron'
AF = (
    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
    'loudnorm=I=-16:TP=-1.5:LRA=11,adelay=60|60,apad=pad_dur=0.12,asetpts=N/SR/TB'
)


def clean(phonemes: str) -> str:
    # Language switches and explicit syllable boundaries are guide notation, not sounds.
    return re.sub(r'\([a-z]+\)|-', '', phonemes)


def example_readings(course: str, fixes: dict[str, str]) -> dict[str, str]:
    if course == 'de':
        # Only replace exact noun forms. Keep the sentence's actual article and case.
        nouns = {k.split(' ', 1)[1]: clean(ph.split(' ', 1)[1]) for k, ph in fixes.items()
                 if k.startswith(('der ', 'die ', 'das '))}
        return nouns | {k: clean(fixes[k]) for k in ('einundzwanzig', 'zumachen', 'wohin', 'geradeaus')}

    # Only unambiguous uses in this corpus. "rent increase", "a graduate" and
    # "we will refund" must not take the verb, verb and noun readings respectively.
    words = {k: clean(fixes[k]) for k in (
        'download', 'upload', 'update', 'implement', 'resit', 'buffet', 'document', 'reset',
        'graduate scheme', 'passport', 'IBAN', 'password', 'classroom', 'basket', 'branch',
    )}
    return words | {
        'Update': words['update'],
        'updates': words['update'] + 's',
        'graduated': clean(fixes['graduate']) + 'ɪd',
        'increases': clean(fixes['increase']) + 'ɪz',
        'exports': clean(fixes['export']) + 's',
        'hands increase': 'hˈandz ' + clean(fixes['increase']),
        'will increase': 'wɪl ' + clean(fixes['increase']),
        'to increase': 'tə ' + clean(fixes['increase']),
        'full refund': 'fˈʊl ' + clean(fixes['refund']),
        'record patient': 'ɹɪkˈɔːd pˈeɪʃənt',
        'record levels': 'ɹˈɛkɔːd lˈɛvəlz',
    }


def synthesis_input(voice: PiperVoice, key: str, phonemes: str | None, pattern: re.Pattern, examples: dict[str, str]) -> str:
    if not phonemes:
        if '|' in key:
            raise ValueError(f'Missing contextual pronunciation: {key}')
        # Include adjacent punctuation in the raw block; punctuation on its own
        # would be dropped when Piper phonemizes the remaining text.
        return pattern.sub(lambda m: f'[[{examples[m[1]]}{m[2]}]]', key)
    phones = clean(phonemes)
    block = f'[[{phones}]]'
    target = voice.phonemize(block)
    # Piper decomposes characters such as German ç into a base and a combining mark.
    if target != [list(unicodedata.normalize('NFD', phones))]:
        raise ValueError(f'Piper cannot render the specified phonemes for {key}: {target}')
    # Keep existing URLs and sentence punctuation when the voice already says this reading.
    if '|' not in key:
        actual = ''.join(''.join(sentence) for sentence in voice.phonemize(key))
        if re.sub(r'[.,!?;:]', '', actual) == ''.join(target[0]):
            return key
    return block


def render(voice: PiperVoice, cfg: SynthesisConfig, speech: str, dst: Path, wav: Path, course: str):
    with wave.open(str(wav), 'wb') as wf:
        voice.synthesize_wav(speech, wf, syn_config=cfg)
    rate, bitrate = ('22050', '32k') if course == 'en' else ('44100', '64k')
    pending = wav.with_suffix('.mp3')
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error', '-i', str(wav), '-af', AF,
        '-ac', '1', '-ar', rate, '-b:a', bitrate, str(pending),
    ], check=True)
    if not pending.stat().st_size:
        raise ValueError(f'ffmpeg produced empty speech for {speech}')
    pending.replace(dst)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', required=True)
    ap.add_argument('--length-scale', type=float, default=1.08)
    ap.add_argument('--course', choices=['de', 'en'], default='de')
    ap.add_argument('--shard', default='0/1', help='k/n: render a shard, then run without --shard for the manifest')
    args = ap.parse_args()
    course = args.course
    shard, total = map(int, args.shard.split('/'))
    if not 0 <= shard < total:
        ap.error('expected --shard k/n with 0 <= k < n')

    texts = ROOT / 'scripts' / f'{course}-audio' / 'texts.json'
    items = json.loads(texts.read_text(encoding='utf-8'))
    readings = json.loads((PRON / 'raw.json').read_text(encoding='utf-8'))[course]
    fixes = json.loads((PRON / 'overrides.json').read_text(encoding='utf-8'))[course]
    readings.update(fixes)
    examples = example_readings(course, fixes)
    pattern = re.compile(r'(?<![\w-])(' + '|'.join(map(re.escape, examples)) + r')(?![\w-])([.,!?;:]?)')
    out = ROOT / 'public' / 'audio' / course / 'tts'
    out.mkdir(parents=True, exist_ok=True)
    data = ROOT / 'lib' / course
    native = json.loads((data / 'native-audio.json').read_text(encoding='utf-8')) if course == 'de' else {}
    for key, clip in native.items():
        if key != clip['word'] or key not in readings or not clip['author'] or not clip['licenseUrl']:
            raise ValueError(f'Invalid or uncredited recording: {key}')
        if not (ROOT / 'public' / clip['src'].lstrip('/')).is_file():
            raise FileNotFoundError(clip['src'])

    voice = PiperVoice.load(args.voice)
    if voice.config.espeak_voice != course:
        raise ValueError(f'Wrong voice for {course}: {voice.config.espeak_voice}')
    cfg = SynthesisConfig(length_scale=args.length_scale, noise_scale=0.6, noise_w_scale=0.8)
    manifest = {}
    rendered = 0
    with tempfile.TemporaryDirectory() as tmp:
        for item in items[shard::total]:
            key = item['key']
            speech = synthesis_input(voice, key, readings.get(key), pattern, examples)
            # Changed sounds get new URLs so offline caches cannot serve stale pronunciation.
            digest = hashlib.sha1(f'{speech}|{args.length_scale}'.encode()).hexdigest()[:12]
            dst = out / f'{digest}.mp3'
            if not dst.exists() or not dst.stat().st_size:
                render(voice, cfg, speech, dst, Path(tmp) / 'speech.wav', course)
                rendered += 1
            entry = {'tts': f'/audio/{course}/tts/{dst.name}'}
            if key in native:
                entry['native'] = native[key]
            manifest[key] = entry

    if total == 1:
        missing = readings.keys() - manifest.keys()
        if missing:
            raise ValueError(f'Run the audio collector; missing headwords: {missing}')
        (data / 'audio-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{course}: {len(manifest)} entries, {rendered} new MP3s, {len(native)} native recordings')


if __name__ == '__main__':
    main()
