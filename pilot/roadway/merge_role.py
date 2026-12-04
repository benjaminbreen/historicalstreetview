"""Add each person's role and items to the roadway labels.

Two Haiku passes (full/role_run1.jsonl, full/role_run2.jsonl, prompt_role.md) give a
role (on_foot, fixed_work, moving_vehicle, unclear) and a list of items for every box.

role: a person is left out of the pedestrian count only when both passes give a
non-pedestrian role (fixed_work or moving_vehicle). If both agree, that role is kept;
if they name different non-pedestrian roles, 'work_or_vehicle'. Any other
disagreement is 'unclear' and the person stays in the count.
items: only items both passes list. The pilot copy also keeps each pass's list.
Replaces the earlier 'activity' fields (merge_activity.py)."""
import json
from collections import Counter
ROOT = '/Users/benbreen/Code/street-and-lens/'
NOT_FOOT = {'fixed_work', 'moving_vehicle'}
runs = []
for p in ('full/role_run1.jsonl', 'full/role_run2.jsonl'):
    d = {}
    for l in open(p):
        r = json.loads(l)
        for b in r['boxes']:
            d[(r['test_id'], b['id'])] = b
    runs.append(d)

def role(a, b):
    if a is None or b is None: return 'unclear'
    if a == b: return a
    if a in NOT_FOOT and b in NOT_FOOT: return 'work_or_vehicle'
    return 'unclear'

for path in (ROOT + 'data/roadway_labels.json', 'full/roadway_labels.json'):
    rows = json.load(open(path))
    pilot = not path.startswith(ROOT)
    for r in rows:
        for k in ('activity', 'act1', 'act2'): r.pop(k, None)
        k = (r['frame_id'], r['box_id'])
        a, b = runs[0].get(k), runs[1].get(k)
        r['role'] = role(a and a['role'], b and b['role'])
        i1, i2 = (a or {}).get('items', []), (b or {}).get('items', [])
        r['items'] = sorted(set(i1) & set(i2))
        if pilot:
            r['role1'], r['role2'] = a and a['role'], b and b['role']
            r['items1'], r['items2'] = sorted(i1), sorted(i2)
            r['other1'], r['other2'] = (a or {}).get('other_items', ''), (b or {}).get('other_items', '')
    json.dump(rows, open(path, 'w'), indent=0 if pilot else None, separators=None if pilot else (',', ':'))
print(Counter(r['role'] for r in rows))
