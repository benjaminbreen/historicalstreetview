"""Check a subagent's roadway output. Usage: python3 check_w14d.py full/w14d/coded/<kind><run>_<batch>.jsonl
kind is loc or role; batch is a file name in full/w14d/batches/ without .json (e.g. new_01, check_01)."""
import json, os, re, sys
from schema_role import ROLES, CATEGORY
LOCS = ['sidewalk', 'roadway', 'crossing', 'pedestrian_area', 'no_curb_street', 'on_vehicle', 'unclear']
path = sys.argv[1]
kind, run, batch = re.match(r'(loc|role)(\d)_(.+)\.jsonl$', os.path.basename(path)).groups()
want = {m['test_id']: m['boxes'] for m in json.load(open('full/w14d/batches/%s.json' % batch))}
keys = {'loc': {'id', 'location', 'confidence', 'reason'}, 'role': {'id', 'role', 'items', 'other_items', 'confidence', 'reason'}}[kind]
probs, got = [], {}
for i, l in enumerate(open(path), 1):
    if not l.strip(): continue
    try: r = json.loads(l)
    except Exception as e: probs.append('line %d unreadable: %s' % (i, e)); continue
    got[r.get('test_id')] = r
for t, ids in want.items():
    r = got.get(t)
    if not r: probs.append('%s missing' % t); continue
    bx = {b.get('id'): b for b in r.get('boxes', [])}
    if sorted(bx) != sorted(ids): probs.append('%s ids %s expected %s' % (t, sorted(bx), ids))
    for b in bx.values():
        if set(b) != keys: probs.append('%s #%s fields %s' % (t, b.get('id'), sorted(set(b) ^ keys))); continue
        if b['confidence'] not in ('high', 'medium', 'low'): probs.append('%s #%s confidence' % (t, b['id']))
        if kind == 'loc' and b['location'] not in LOCS: probs.append('%s #%s location %r' % (t, b['id'], b['location']))
        if kind == 'role':
            if b['role'] not in ROLES: probs.append('%s #%s role %r' % (t, b['id'], b['role']))
            if not isinstance(b['items'], list) or any(x not in CATEGORY for x in b['items']): probs.append('%s #%s items %r' % (t, b['id'], b['items']))
for t in set(got) - set(want): probs.append('%s not in batch' % t)
print('%d frames checked, %d problems' % (len(want), len(probs)))
for p in probs: print(' ', p)
