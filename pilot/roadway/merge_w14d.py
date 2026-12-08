"""Add the wave 14 dense-frame roadway labels (Claude Haiku 5.5 subagents in Claude Code, two passes each for location and
role, same instructions as the Haiku run: prompt_v3.md, prompt_role.md) to full/roadway_labels.json and
data/roadway_labels.json. Rules as analyse.py (location) and merge_role.py (role, items).
Rows already present for wave 14 are replaced, so it can be rerun."""
import glob, json
from collections import Counter
ROOT = '/Users/benbreen/Code/street-and-lens/'
ROAD, NOT_FOOT = {'roadway', 'crossing'}, {'fixed_work', 'moving_vehicle'}
man = json.load(open('full/w14d/manifest.json'))
def load(kind, run):
    d = {}
    for p in glob.glob('full/w14d/coded/%s%d_new_*.jsonl' % (kind, run)):
        for l in open(p):
            if l.strip():
                r = json.loads(l)
                for b in r['boxes']: d[(r['test_id'], b['id'])] = b
    return d
L1, L2, R1, R2 = load('loc', 1), load('loc', 2), load('role', 1), load('role', 2)
def loc(a, c):
    if a is None or c is None: return 'missing'
    if a == c: return a
    if a in ROAD and c in ROAD: return 'roadway'
    return 'unclear'
def role(a, b):
    if a is None or b is None: return 'unclear'
    if a == b: return a
    if a in NOT_FOOT and b in NOT_FOOT: return 'work_or_vehicle'
    return 'unclear'
new_ids = {m['frame_id'] for m in man}
for path in ('full/roadway_labels.json', ROOT + 'data/roadway_labels.json'):
    pilot = not path.startswith(ROOT)
    rows = [r for r in json.load(open(path)) if r['frame_id'] not in new_ids]
    agree = n = 0
    for m in man:
        for b in m['boxes']:
            k = (m['frame_id'], b)
            a, c = (L1.get(k) or {}).get('location'), (L2.get(k) or {}).get('location')
            ra, rb = R1.get(k), R2.get(k)
            i1, i2 = (ra or {}).get('items', []), (rb or {}).get('items', [])
            r = dict(frame_id=m['frame_id'], box_id=b, film_id=m['film_id'], year=m['year'], country=m['country'],
                     region=m['region_group'], scene=m['scene'], run1=a, run2=c, location=loc(a, c),
                     role=role(ra and ra['role'], rb and rb['role']), items=sorted(set(i1) & set(i2)),
                     coder='claude-haiku-5-5 (Claude Code subagent)')
            if pilot:
                r.update(role1=ra and ra['role'], role2=rb and rb['role'], items1=sorted(i1), items2=sorted(i2),
                         other1=(ra or {}).get('other_items', ''), other2=(rb or {}).get('other_items', ''))
            rows.append(r); n += 1; agree += (a == c and a is not None)
    json.dump(rows, open(path, 'w'), indent=0 if pilot else None, separators=None if pilot else (',', ':'))
print('%d wave 14 dense-frame people; location passes agree on %.1f%%' % (n, 100 * agree / n))
w = [r for r in rows if r['frame_id'] in new_ids]
print('location:', Counter(r['location'] for r in w).most_common())
print('role:', Counter(r['role'] for r in w).most_common())
print('role passes agree on %.1f%%' % (100 * sum(R1.get((r['frame_id'], r['box_id']), {}).get('role') == R2.get((r['frame_id'], r['box_id']), {}).get('role') for r in w) / len(w)))
