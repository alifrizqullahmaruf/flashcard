"""Import reviewed German Commons recordings. Requires Python 3.10+ and ffmpeg.

Run collect.ts, then python scripts/de-audio/native.py eins zwei ...
Only request speech keys whose isolated reading has been checked. With no words,
rebuild the current selection. The cache keeps the API response and Ogg originals;
--offline only reads that cache. Run build.py afterwards to update the app manifest.
"""

import argparse
import hashlib
import html
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
CREDITS = ROOT / 'lib/de/native-audio.json'
LICENSES = {
    f'https://creativecommons.org/licenses/{kind}/{version}/': f'CC {kind.upper()} {version}'
    for kind in ('by', 'by-sa') for version in ('2.5', '3.0', '4.0')
}
# These three file descriptions credit joni outside the Information template.
JONI = {'eins', 'zehn', 'vierzehn'}


def fetch(url):
    # Sequential, intentionally slow. Stop on rate limits and keep completed work.
    time.sleep(5)
    with urlopen(Request(url, headers={'User-Agent': 'KlarAudio/1.0 (educational pronunciation clips)'}), timeout=30) as response:
        return response.read()


def credit(word, info):
    fields = info['extmetadata']

    def text(key):
        return html.unescape(re.sub('<[^>]*>', '', fields.get(key, {}).get('value', ''))).strip()

    license_url = text('LicenseUrl').replace('http://', 'https://').rstrip('/') + '/'
    license_name = text('LicenseShortName')
    if LICENSES.get(license_url) != license_name or text('Restrictions'):
        raise ValueError(f'Check license for {word}')
    author = text('Attribution') or text('Artist')
    if not author and word in JONI and info['user'] == 'Joni~commonswiki':
        author = 'joni'
    if not author or author.lower() in {'own work', 'myself'}:
        raise ValueError(f'Check author for {word}')
    return {
        'src': f"/audio/de/native/{info['sha1'][:16]}.mp3",
        'file': f'De-{word}.ogg', 'page': info['descriptionurl'], 'author': author,
        'license': license_name, 'word': word, 'licenseUrl': license_url,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('words', nargs='*')
    parser.add_argument('--cache', type=Path, default=Path(tempfile.gettempdir()) / 'klar-de-commons')
    parser.add_argument('--offline', action='store_true')
    args = parser.parse_args()
    cache = args.cache
    cache.mkdir(parents=True, exist_ok=True)
    records = json.loads(CREDITS.read_text('utf-8')) if CREDITS.exists() else {}
    words = args.words or list(records)
    if args.words:
        items = json.loads(Path(__file__).with_name('texts.json').read_text('utf-8'))
        eligible = {item['key'] for item in items if item['key'].isalpha()}
        if not set(words) <= eligible:
            parser.error(f'Not a single-word speech key: {set(words) - eligible}')
    for word in words:
        title = f'File:De-{word}.ogg'
        metadata = cache / f'{word}.json'
        if not metadata.exists() and not args.offline:
            query = urlencode(dict(action='query', format='json', formatversion=2, titles=title,
                                   prop='imageinfo', iiprop='user|url|sha1|extmetadata'))
            page = json.loads(fetch('https://commons.wikimedia.org/w/api.php?' + query))['query']['pages'][0]
            if 'imageinfo' not in page:
                raise ValueError(f'No exact Commons recording: {title}')
            metadata.write_text(json.dumps(page), 'utf-8')
        page = json.loads(metadata.read_text('utf-8'))
        if page['title'] != title:
            raise ValueError(f'Unexpected title for {word}')
        info = page['imageinfo'][0]
        entry = credit(word, info)
        source = cache / (info['sha1'] + '.ogg')
        if not source.exists() and not args.offline:
            source.write_bytes(fetch(info['url'].split('?')[0]))
        if hashlib.sha1(source.read_bytes()).hexdigest() != info['sha1']:
            raise ValueError(f'Commons checksum mismatch: {word}')
        target = ROOT / 'public' / entry['src'].lstrip('/')
        target.parent.mkdir(parents=True, exist_ok=True)
        if not args.words and entry != records[word]:
            raise ValueError(f'Commons recording or attribution changed; review {word} before reimporting')
        filters = 'loudnorm=I=-16:TP=-1.5:LRA=11,adelay=60:all=1,apad=pad_dur=0.12,asetpts=N/SR/TB'
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(source), '-map_metadata', '-1',
                        '-af', filters, '-ac', '1', '-ar', '44100', '-b:a', '64k', str(target)], check=True)
        if records.get(word) != entry:
            records[word] = entry
            CREDITS.write_text(json.dumps(records, indent=2, ensure_ascii=False, sort_keys=True) + '\n', 'utf-8')


if __name__ == '__main__':
    main()
