"""Film-clustered logistic regression: is a pedestrian in the roadway (vs on the sidewalk)?"""
import json, pandas as pd, statsmodels.formula.api as smf
rows = pd.DataFrame(json.load(open('full/roadway_labels.json')))
d = json.load(open('../../data/dataset.json'))
film = {f['film_id']: f for f in d['films']}
man = {m['test_id']: m for m in json.load(open('full/manifest.json'))}
rows = rows[rows.scene == 'everyday_street']
rows = rows[rows.location.isin(['roadway', 'crossing', 'sidewalk'])].copy()
rows['road'] = rows.location.isin(['roadway', 'crossing']).astype(int)
rows['tier'] = rows.film_id.map(lambda f: film[f].get('city_tier'))
rows['camera'] = rows.frame_id.map(lambda f: man[f]['camera'])
rows['us'] = (rows.country == 'USA').astype(int)
rows['post1911'] = (rows.year >= 1912).astype(int)
rows['film_code'] = rows.film_id.astype('category').cat.codes
def fit(df, formula, label):
    m = smf.logit(formula, df).fit(disp=0, cov_type='cluster', cov_kwds={'groups': df.film_code})
    import numpy as np
    b = m.params['post1911']; p = m.pvalues['post1911']; lo, hi = m.conf_int().loc['post1911']
    print(f'{label:55s} n={len(df):4d} films={df.film_id.nunique():3d}  OR={np.exp(b):.2f} ({np.exp(lo):.2f}–{np.exp(hi):.2f}) p={p:.3f}')
early = rows[rows.year <= 1932].copy()
early['film_code'] = early.film_id.astype('category').cat.codes
print(early.groupby('post1911').road.agg(['mean', 'count']), '\n', early.groupby(['post1911', 'tier']).road.agg(['mean', 'count']),
      '\n', early.groupby(['post1911', 'camera']).road.agg(['mean', 'count']))
fit(early, 'road ~ post1911', '1888–1932, no controls')
fit(early, 'road ~ post1911 + C(tier) + C(camera)', '1888–1932, city size + camera')
fit(early, 'road ~ post1911 + C(tier) + C(camera) + us', '1888–1932, city size + camera + US')
for lab, sub in [('US only', early[early.us == 1]), ('outside US', early[early.us == 0])]:
    sub = sub.copy(); sub['film_code'] = sub.film_id.astype('category').cat.codes
    fit(sub, 'road ~ post1911', f'{lab}, no controls')
