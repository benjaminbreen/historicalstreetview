"""Merge the two full passes and compute the share of pedestrians in the roadway by period and region."""
import json, random, collections
random.seed(1)
man = {m['test_id']: m for m in json.load(open('full/manifest.json'))}
def load(p):
    return {r['test_id']: {b['id']: b['location'] for b in r['boxes']} for r in map(json.loads, open(p))}
r1, r2 = load('full/run1.jsonl'), load('full/run2.jsonl')
ROAD = {'roadway', 'crossing'}
rows, agree, n = [], 0, 0
for t, m in man.items():
    for b in m['boxes']:
        a, c = r1.get(t, {}).get(b), r2.get(t, {}).get(b)
        if a is None or c is None: lab = 'missing'
        elif a == c: lab = a; agree += 1
        elif a in ROAD and c in ROAD: lab = 'roadway'
        else: lab = 'unclear'
        n += 1
        rows.append(dict(frame_id=t, box_id=b, film_id=m['film_id'], year=m['year'], country=m['country'],
                         region=m['region_group'], scene=m['scene'], run1=a, run2=c, location=lab))
json.dump(rows, open('full/roadway_labels.json', 'w'), indent=0)
print(f'{n} boxes, runs agree exactly on {agree/n:.1%}')
print('labels:', collections.Counter(r['location'] for r in rows).most_common())

EU = {'UK','United Kingdom','France','Germany','Netherlands','Spain','Italy','Belgium','Austria','Hungary','Sweden',
      'Russia','USSR','Denmark','Switzerland','Portugal','Czechoslovakia','Poland','Ireland','Norway','Finland','Greece'}
def period(y):
    for lo, hi in [(1888,1911),(1912,1932),(1933,1954),(1955,1975),(1976,1999),(2000,2009),(2010,2024)]:
        if lo <= y <= hi: return f'{lo}–{hi}'
def table(sel, title):
    films = collections.defaultdict(lambda: [0, 0])  # film -> [road, road+sidewalk]
    for r in rows:
        if not sel(r) or r['location'] not in ROAD | {'sidewalk'}: continue
        films[r['film_id']][0] += r['location'] in ROAD; films[r['film_id']][1] += 1
    byp = collections.defaultdict(list)
    yr = {r['film_id']: r['year'] for r in rows}
    for f, v in films.items(): byp[period(yr[f])].append(v)
    print(f'\n{title}\nperiod        films  people  in roadway   95% CI (film bootstrap)')
    for p in sorted(byp):
        v = byp[p]; road = sum(a for a, _ in v); tot = sum(b for _, b in v)
        boots = []
        for _ in range(2000):
            s = [random.choice(v) for _ in v]; d = sum(b for _, b in s)
            boots.append(sum(a for a, _ in s) / d if d else 0)
        boots.sort()
        print(f'{p:12s} {len(v):5d} {tot:7d}   {road/tot:6.1%}     {boots[50]:.0%}–{boots[1949]:.0%}')
everyday = lambda r: r['scene'] == 'everyday_street'
table(everyday, 'Everyday streets, all regions (share of people in roadway, of those on roadway or sidewalk)')
table(lambda r: everyday(r) and r['country'] == 'USA', 'Everyday streets, United States')
table(lambda r: everyday(r) and r['country'] in EU, 'Everyday streets, Europe')
