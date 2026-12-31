#!/usr/bin/env python3
"""Put teacher-approved recordings live.

    python3 tools/publish.py results.txt

results.txt is what "Copy results" on audit.html gives. Each line is
    OK <key>#<version> <key>#<version> ...
    REDO <key>#<version> <note>
    NOPIC <key>#<version> ...
where key is w:<word>, h:<word> in the Heart voice, t:<word> in the teacher's own voice, b:<clip> for Bolt's house, p:<passage id> or i:<passage id> for its picture (from pictures.html). Only the exact version that was heard goes live.
A waiting sentence appears in the app once its recording and every word in it are approved.
"""
import json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORD = re.compile(r"[A-Za-z0-9’']+(?:-[A-Za-z]+)*")


def dump(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf8')


def main(results):
    live = json.loads((ROOT / 'audio.json').read_text('utf8'))
    rev = json.loads((ROOT / 'review/audio.json').read_text('utf8'))
    clips, ok, redo, skipped, pics = rev['clips'], [], [], [], {}
    for line in Path(results).read_text('utf8').splitlines():
        kind, _, rest = line.strip().partition(' ')
        if kind == 'OK':
            ok += rest.split()
        elif kind == 'NOPIC':
            pics.update((k.partition('#')[0][2:], 'none') for k in rest.split())
        elif kind == 'REDO':
            redo.append(rest)
    done = 0
    for item in ok:
        key, _, version = item.rpartition('#')
        if key.startswith('i:'):
            pics[key[2:]] = version
            continue
        clip = clips.get(key)
        if not clip or clip['v'] != version:
            skipped.append(item)
            continue
        kind, name = key.split(':', 1)
        src = ROOT / 'review' / kind / (clip['f'] + '.mp3')
        (ROOT / kind).mkdir(exist_ok=True)
        shutil.move(src, ROOT / kind / src.name)
        live.setdefault(kind, {})[name] = {k: clip[k] for k in ('d', 's', 'vo') if k in clip} if kind == 'p' else clip['f']
        del clips[key]
        done += 1

    if pics:
        path = ROOT / 'pics.js'
        text = path.read_text('utf8')
        line = re.search(r'^window\.PICS_OK=(\{.*\});$', text, re.M)
        seen = json.loads(line.group(1))
        seen.update(pics)
        path.write_text(text[:line.start(1)] + json.dumps(seen, separators=(',', ':')) + text[line.end(1):], encoding='utf8')
        print(f"{sum(v != 'none' for v in pics.values())} pictures approved, {sum(v == 'none' for v in pics.values())} left out.")

    shown, waiting = [], []
    for name in ('starter.js', 'passages.js'):
        lines = []
        for line in (ROOT / name).read_text('utf8').split('\n'):
            m = re.match(r"\{id:'([^']+)',pend:1,", line)
            if m and m.group(1) in live['p']:
                text = re.search(r",x:'(.*?)'[,}]", line).group(1)
                missing = sorted({w.lower().replace('’', "'") for w in WORD.findall(text)} - set(live['w'])
                                 - set(live.get(live['p'][m.group(1)].get('vo'), {})))
                if missing:
                    waiting.append(f"{m.group(1)} (needs: {', '.join(missing)})")
                else:
                    line = line.replace('pend:1,', '', 1)
                    shown.append(m.group(1))
            lines.append(line)
        (ROOT / name).write_text('\n'.join(lines), encoding='utf8')
    dump(ROOT / 'audio.json', live)
    dump(ROOT / 'review/audio.json', rev)
    print(f"{done} recordings live, {len(clips)} still waiting.")
    if shown: print('New sentences now in the app:', ' '.join(shown))
    if waiting: print('Approved, but waiting for a word:', '; '.join(waiting))
    if skipped: print('Skipped (already live, or re-recorded since):', ' '.join(skipped))
    if redo: print('To redo:\n  ' + '\n  '.join(redo))


if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1])
