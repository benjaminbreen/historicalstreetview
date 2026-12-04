"""Add an 'activity' field (pedestrian / working / unclear) to the roadway labels.

Two Haiku passes (full/act_run1.jsonl, full/act_run2.jsonl) ask whether each person
is a member of the public or doing street work. A person is marked working only
when both passes say so; one vote is recorded as 'unclear' and kept in the count.
Boxes not sent to the activity pass (not placed on roadway, crossing or sidewalk)
get no activity field."""
import json
ROOT = '/Users/benbreen/Code/street-and-lens/'
# The first instructions called off-duty soldiers and sailors "working". Frames that
# got any working vote were rerun with the revised instructions (act_v2_*), and those
# frames' answers replace the first ones.
runs = []
for first, second in (('full/act_run1.jsonl', 'full/act_v2_run1.jsonl'), ('full/act_run2.jsonl', 'full/act_v2_run2.jsonl')):
    d = {}
    for p in (first, second):
        for l in open(p):
            r = json.loads(l)
            for b in r['boxes']:
                d[(r['test_id'], b['id'])] = b['activity']
    runs.append(d)
for path in (ROOT + 'data/roadway_labels.json', 'full/roadway_labels.json'):
    rows = json.load(open(path))
    for r in rows:
        k = (r['frame_id'], r['box_id'])
        a, b = runs[0].get(k), runs[1].get(k)
        if a is None and b is None:
            r.pop('activity', None); continue
        r['act1'], r['act2'] = a, b
        r['activity'] = 'working' if a == b == 'working' else 'pedestrian' if a == b == 'pedestrian' else 'unclear'
    json.dump(rows, open(path, 'w'), indent=0 if path.startswith('full') else None,
              separators=None if path.startswith('full') else (',', ':'))
from collections import Counter
print(Counter(r.get('activity') for r in rows))
