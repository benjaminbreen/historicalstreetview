"""Pick 40 everyday-street frames stratified by period and build an audit page of the merged labels."""
import json, random, collections
random.seed(40)
rows = json.load(open('full/roadway_labels.json'))
man = {m['test_id']: m for m in json.load(open('full/manifest.json'))}
used = {m['film_id'] for p in ('manifest.json', 'test2/manifest.json') for m in json.load(open(p))}
def period(y):
    for lo, hi in [(1888,1911),(1912,1932),(1933,1954),(1955,1975),(1976,2009)]:
        if lo <= y <= hi: return lo
byf = collections.defaultdict(list)
for r in rows: byf[r['frame_id']].append(r)
pool = collections.defaultdict(list)
for f, rs in byf.items():
    m = man[f]
    if m['scene'] == 'everyday_street' and m['year'] < 2010 and m['film_id'] not in used:
        pool[period(m['year'])].append(f)
pick = []
for p in sorted(pool):
    films = set(); fs = pool[p][:]; random.shuffle(fs)
    for f in fs:
        if man[f]['film_id'] in films: continue
        films.add(man[f]['film_id']); pick.append(f)
        if len(films) == 8: break
LOCS = ['sidewalk','roadway','crossing','pedestrian_area','no_curb_street','on_vehicle','unclear']
cards = []
for i, f in enumerate(pick, 1):
    m = man[f]; trs = []
    for r in sorted(byf[f], key=lambda r: r['box_id']):
        opts = ''.join(f'<option{" selected" if l == r["location"] else ""}>{l}</option>' for l in LOCS)
        trs.append(f'<tr><td>{r["box_id"]}</td><td><select data-t="{f}" data-b="{r["box_id"]}" data-orig="{r["location"]}">{opts}</select></td><td class="c">{r["run1"]} / {r["run2"]}</td></tr>')
    cards.append(f'<section><img src="full/sheets/{f}.jpg" loading="lazy"><div><h2>A{i:02d} · {m["year"]} {m["city"]}</h2><p>{m["camera"]}</p>'
                 f'<table><tr><th>Box</th><th>Haiku label (edit)</th><th>run 1 / run 2</th></tr>{"".join(trs)}</table></div></section>')
tpl = open('review.html').read()
head = tpl[:tpl.index('<div id="bar">')]; script = tpl[tpl.index('<script>'):]
bar = (f'<div id="bar"><b>Audit: {len(pick)} random everyday-street frames, 8 per period, from films not used in testing.</b> '
       'Correct any label you disagree with, press <button id="exp">Copy my changes</button> and paste into the chat. '
       '<span id="n">0 changed</span><textarea id="out" readonly></textarea></div>')
open('audit.html', 'w').write(head.replace('check gold labels', 'audit of full run') + bar + ''.join(cards) + script)
json.dump(pick, open('full/audit_frames.json', 'w'))
print(len(pick), 'frames', sum(len(byf[f]) for f in pick), 'boxes', collections.Counter(period(man[f]['year']) for f in pick))
