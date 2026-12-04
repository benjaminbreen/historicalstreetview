"""Tally what people hold, carry, push or lead, by period (items both passes listed)."""
import json
from collections import Counter, defaultdict
from schema_role import ITEMS, CATEGORY
rows = json.load(open('full/roadway_labels.json'))
ERAS = [(1888, 1911), (1912, 1932), (1933, 1954), (1955, 1975), (1976, 2024)]
era = lambda y: next(f'{a}–{b}' for a, b in ERAS if a <= y <= b)
people = Counter(era(r['year']) for r in rows)
item_n = defaultdict(Counter); cat_n = defaultdict(Counter)
for r in rows:
    e = era(r['year'])
    for i in r['items']: item_n[i][e] += 1
    for c in {CATEGORY[i] for i in r['items']}: cat_n[c][e] += 1
eras = [f'{a}–{b}' for a, b in ERAS]
any1 = sum(bool(r['items1']) for r in rows); both = sum(bool(r['items']) for r in rows)
listed = sum(len(set(r['items1']) | set(r['items2'])) for r in rows); agreed = sum(len(r['items']) for r in rows)
print(f'{len(rows)} people; pass 1 listed an item for {any1}; both passes agreed on {agreed} of {listed} distinct item mentions ({agreed/listed:.0%})')
print('people per period:', dict(people))
print('\n| Item | ' + ' | '.join(eras) + ' | Total |\n|---|' + '---|' * (len(eras) + 1))
for c, items in ITEMS.items():
    print(f'| **{c}** (any) | ' + ' | '.join(f'{100*cat_n[c][e]/people[e]:.1f}' for e in eras) + f' | {sum(cat_n[c].values())} |')
    for i in items:
        t = sum(item_n[i].values())
        if t: print(f'| {i} | ' + ' | '.join(f'{100*item_n[i][e]/people[e]:.1f}' for e in eras) + f' | {t} |')
others = Counter(o.strip().lower() for r in rows for o in [r['other1']] if o.strip())
print('\nCommon "other" (pass 1):', others.most_common(25))
