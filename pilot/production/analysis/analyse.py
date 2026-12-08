"""Provisional check: do the findings hold once production type is controlled for?

Uses the unreviewed Opus tags plus the 4 December rulings. For each finding:
  A  the published specification, rebuilt (should match summary.box_grounded in dataset.json)
  B  A plus production group as a control (films with group 'unclear' dropped)
  C  A on the same films as B, without the group control (to separate the effect of dropping films)
  D  the period effect within single production groups, where both sides of the break have enough films
Writes results.json and prints a table.
"""
import json, warnings
import numpy as np, pandas as pd
import statsmodels.formula.api as smf

warnings.filterwarnings('ignore')
ROOT = '/Users/benbreen/Code/street-and-lens/'
HERE = ROOT + 'pilot/production/analysis/'
people = pd.read_csv(HERE + 'people.csv')
people['intl'] = 1 - people.usa
people['metropolis'] = people.metro


def fit(df, y, term, controls):
    df = df.copy()
    df['film_code'] = df.film_id.astype('category').cat.codes
    f = f"{y} ~ {term} + " + ' + '.join(controls) if controls else f"{y} ~ {term}"
    try:
        m = smf.logit(f, df).fit(disp=0, cov_type='cluster', cov_kwds={'groups': df.film_code}, maxiter=200)
        b, p = m.params[term], m.pvalues[term]
        lo, hi = m.conf_int().loc[term]
        return dict(n=len(df), films=int(df.film_id.nunique()), OR=round(float(np.exp(b)), 3),
                    lo=round(float(np.exp(lo)), 3), hi=round(float(np.exp(hi)), 3), p=round(float(p), 4))
    except Exception as e:
        return dict(n=len(df), films=int(df.film_id.nunique()), error=str(e)[:80])


def films_each_side(df, term):
    return df.groupby(term).film_id.nunique().to_dict()


# ---- box-level findings (published spec from summary.box_grounded)
FIND = {}
d = people[people.social.isin(['solo', 'group'])].copy()
d['y'] = (d.social == 'solo').astype(int); d['period'] = d.year.between(1933, 1975).astype(int)
FIND['Walking alone: 1933–1975 vs rest (published OR 0.563)'] = (d, ['parade', 'handheld', 'metropolis', 'intl', 'winter'])
d = people[people.motion.isin(['lingering', 'moving'])].copy()
d['y'] = (d.motion == 'lingering').astype(int); d['period'] = d.year.between(1933, 1975).astype(int)
FIND['Lingering: 1933–1975 vs rest (published OR 1.525)'] = (d, ['parade', 'handheld', 'metropolis', 'intl', 'winter'])
d = people[(people.sex_age == 'man') & people.headwear.isin(['hatted', 'bareheaded'])].copy()
d['y'] = (d.headwear == 'hatted').astype(int); d['period'] = (d.year >= 1955).astype(int)
FIND['Men in hats: after 1954 (published OR 0.055)'] = (d, ['parade', 'metropolis', 'intl', 'winter'])
d = people[people.sex_age.isin(['man', 'woman', 'child'])].copy()
d['y'] = (d.sex_age == 'child').astype(int); d['period'] = (d.year >= 1976).astype(int)
FIND['Children as share of people: after 1975 (published OR 0.601)'] = (d, ['parade', 'handheld', 'metropolis', 'intl'])
d = people[people.formality.isin(['formal', 'smart_casual', 'casual', 'traditional_or_work'])].copy()
d['y'] = (d.formality == 'formal').astype(int); d['period'] = (d.year >= 1976).astype(int)
FIND['Formal dress: after 1975 (published OR 0.061)'] = (d, ['parade', 'metropolis', 'intl', 'winter'])
d = d.copy(); d['y'] = (d.formality == 'casual').astype(int)
FIND['Casual dress: after 1975 (published OR 27.1)'] = (d, ['parade', 'metropolis', 'intl', 'winter'])

d = people[people.gaze.isin(['direct', 'camera', 'away', 'other'])].copy()
d['y'] = d.gaze.isin(['direct', 'camera']).astype(int); d['period'] = (d.year >= 1933).astype(int)
FIND['Looking at the camera: 1933 on vs before (published: Spearman rho -0.37)'] = (d, ['parade', 'handheld', 'metropolis', 'intl'])

# ---- roadway (pilot/roadway/regress.py spec: everyday streets, 1888–1932, people on foot)
road = pd.DataFrame(json.load(open(ROOT + 'data/roadway_labels.json')))
road = road[(road.scene == 'everyday_street') & road.location.isin(['roadway', 'crossing', 'sidewalk'])]
road = road[road.role.fillna('on_foot').isin(['on_foot', 'unclear'])]
road = road[road.year <= 1932].copy()
road['y'] = road.location.isin(['roadway', 'crossing']).astype(int); road['period'] = (road.year >= 1912).astype(int)
fmeta = people.drop_duplicates('frame_id').set_index('frame_id')
for c in ['camera', 'metro', 'usa', 'group', 'production_type']:
    road[c] = road.frame_id.map(fmeta[c])
road['camera'] = road.camera.fillna('unknown')
FIND['Pedestrians in the roadway: 1912–1932 vs 1888–1911 (published OR 0.243)'] = (road, ['C(camera)', 'metro', 'usa'])

# ---- children without an adult (frame counts; everyday streets)
ds = json.load(open(ROOT + 'data/dataset.json'))
tagged = people.drop_duplicates('film_id').set_index('film_id')[['group', 'production_type', 'own_group_in_street']]
opus = json.load(open(ROOT + 'pilot/production/model_claude-opus-5-5.json'))
rul = json.load(open(ROOT + 'pilot/production/rulings.json'))
GROUP = {'camera_test': 'early', 'early_actuality': 'early', 'home_movie': 'home', 'activist_community': 'activist',
         'online_video': 'online', 'unclear': 'unclear'}
rows = []
for f in ds['films']:
    if f['film_id'] not in opus:
        continue
    pt = rul.get(f['film_id'], {}).get('production_type') or opus[f['film_id']]['production_type']
    for fr in f['frames']:
        if not fr.get('usable_outdoor_street') or fr.get('scene_type') == 'parade_or_event':
            continue
        for y, n in ((1, fr.get('children_unaccompanied', 0)), (0, fr.get('children_accompanied', 0))):
            rows += [dict(film_id=f['film_id'], year=f['year'], y=y, group=GROUP.get(pt, 'professional'),
                          own=opus[f['film_id']]['own_group_in_street'],
                          metro=int(f.get('city_tier') == 'metropolis'), usa=int(f['country'] == 'USA'))] * n
kids = pd.DataFrame(rows); kids['period'] = (kids.year >= 1955).astype(int)
FIND['Children without an adult, everyday streets: after 1954 (published: Spearman, p = 0.03)'] = (kids, ['metro', 'usa'])

# ---- run
out = {}
for name, (df, controls) in FIND.items():
    r = {'composition': {}}
    for side in (0, 1):
        g = df[df.period == side].groupby('group').film_id.nunique()
        r['composition']['before' if side == 0 else 'after'] = g.to_dict()
    r['A_published'] = fit(df, 'y', 'period', controls)
    known = df[df.group != 'unclear']
    r['C_same_films_no_group'] = fit(known, 'y', 'period', controls)
    r['B_with_group'] = fit(known, 'y', 'period', controls + ['C(group)'])
    r['D_within'] = {}
    for g in ['professional', 'home', 'early', 'activist']:
        sub = df[df.group == g]
        sides = films_each_side(sub, 'period')
        if sides.get(0, 0) >= 5 and sides.get(1, 0) >= 5:
            r['D_within'][g] = dict(fit(sub, 'y', 'period', controls), films_before=sides[0], films_after=sides[1])
    if 'own' in df:
        r['E_no_own_group_films'] = fit(df[(df.own != 'yes') & (df.group != 'unclear')], 'y', 'period', controls + ['C(group)'])
    out[name] = r

# ---- planned test 4 (docs/sourcing-plan.md): roadway share against year, 1900–1919, camera controlled,
# for all films and within early actualities only. A falling trend inside early actualities would mean the
# drop is not only the change in film type after 1911.
r4 = road[road.year.between(1900, 1919)].copy()
r4['year10'] = (r4.year - 1900) / 10
out['Roadway trend 1900–1919 (planned test 4)'] = {
    'all_films': fit(r4, 'y', 'year10', ['C(camera)', 'metro', 'usa']),
    'early_actualities_only': fit(r4[r4.group == 'early'], 'y', 'year10', ['C(camera)', 'metro', 'usa']),
    'early_1900_1911_only': fit(r4[(r4.group == 'early') & (r4.year <= 1911)], 'y', 'year10', ['C(camera)', 'metro', 'usa']),
    'films_by_group': r4.groupby('group').film_id.nunique().to_dict(),
    'note': 'OR per decade',
}

json.dump(out, open(HERE + 'results.json', 'w'), indent=1)


def show(x):
    if 'error' in x:
        return f"error ({x['n']} obs)"
    return f"OR {x['OR']:.2f} ({x['lo']:.2f}–{x['hi']:.2f}) p={x['p']:.3f}  [{x['n']} obs, {x['films']} films]"


for name, r in out.items():
    print('\n' + name)
    if 'all_films' in r:
        for k in ('all_films', 'early_actualities_only', 'early_1900_1911_only'): print('  ', k, show(r[k]))
        print('   films by group', r['films_by_group']); continue
    print('  films by group, before:', r['composition']['before'])
    print('  films by group, after: ', r['composition']['after'])
    print('  A rebuilt published spec      ', show(r['A_published']))
    print('  C same films, no group control', show(r['C_same_films_no_group']))
    print('  B with production group       ', show(r['B_with_group']))
    for g, x in r['D_within'].items():
        print(f"  D within {g:13s}           ", show(x), f"films {x['films_before']}→{x['films_after']}")
    if 'E_no_own_group_films' in r:
        print('  E dropping films of own family', show(r['E_no_own_group_films']))
