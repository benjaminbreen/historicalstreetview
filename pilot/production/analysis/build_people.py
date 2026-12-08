"""One row per verified pedestrian box, with frame-level controls and the film's production group."""
import json, pandas as pd
ROOT = '/Users/benbreen/Code/street-and-lens/'
HERE = ROOT + 'pilot/production/'
d = json.load(open(ROOT + 'data/dataset.json'))
films = {f['film_id']: f for f in d['films']}
frames = {fr['frame_id']: fr for f in d['films'] for fr in f['frames']}
for f in d['films']:
    for fr in f.get('hat_frames', []) or []:
        frames.setdefault(fr['frame_id'], fr)
opus = json.load(open(HERE + 'model_claude-opus-5-5.json'))
rulings = json.load(open(HERE + 'rulings.json'))
GROUP = {'camera_test': 'early', 'early_actuality': 'early', 'home_movie': 'home', 'activist_community': 'activist',
         'online_video': 'online', 'unclear': 'unclear'}

def tags(fid):
    t = {k: opus.get(fid, {}).get(k) for k in ('production_type', 'filmer', 'subject', 'own_group_in_street')}
    t.update({k: v for k, v in rulings.get(fid, {}).items() if k != 'why'})
    t['group'] = GROUP.get(t['production_type'], 'professional') if t['production_type'] else None
    return t

rows = []
for fr in json.load(open(ROOT + 'data/boxes_corpus.json'))['frames']:
    if fr.get('excluded_from_counts'):  # frames excluded by later ruling (e.g. street interviews)
        continue
    f = films[fr['film_id']]; meta = frames.get(fr['frame_id'], {})
    t = tags(fr['film_id'])
    for b in fr['boxes']:
        if not b.get('valid_person'):
            continue
        rows.append(dict(film_id=fr['film_id'], frame_id=fr['frame_id'], year=f['year'], country=f['country'],
                         sex_age=b['sex_age'], headwear=b['headwear'], motion=b['motion'], social=b['social'],
                         gaze=b.get('gaze'), formality=b.get('formality'),
                         scene=meta.get('scene_type'), camera=meta.get('camera_setup'), season=meta.get('season_dress'),
                         parade=int(meta.get('scene_type') == 'parade_or_event'),
                         handheld=int(meta.get('camera_setup') == 'handheld_walking'),
                         metro=int(f.get('city_tier') == 'metropolis'), usa=int(f['country'] == 'USA'),
                         winter=int(meta.get('season_dress') == 'winter_heavy'), **t))
df = pd.DataFrame(rows)
df.to_csv(HERE + 'analysis/people.csv', index=False)
print(len(df), 'people in', df.film_id.nunique(), 'films;', df.scene.isna().sum(), 'with no frame match')
print(df.group.value_counts(dropna=False).to_dict())
print(df.sex_age.value_counts().to_dict()); print(df.social.value_counts().to_dict()); print(df.motion.value_counts().to_dict()); print(df.headwear.value_counts().to_dict())
