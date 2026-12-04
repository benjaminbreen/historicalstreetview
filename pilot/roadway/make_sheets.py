"""Pick a stratified test set of frames and draw numbered pedestrian boxes on them."""
import json, collections, random
from PIL import Image, ImageDraw, ImageFont

import sys
OUT = sys.argv[1] if len(sys.argv) > 1 else 'pilot/roadway'
PER = int(sys.argv[2]) if len(sys.argv) > 2 else 3
SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 7
PREFIX = sys.argv[4] if len(sys.argv) > 4 else 'T'
random.seed(SEED)
import os
USED = set()
if os.path.exists('pilot/roadway/manifest.json') and OUT != 'pilot/roadway':
    USED = {m['film_id'] for m in json.load(open('pilot/roadway/manifest.json'))}
ROOT = '.'
b = json.load(open('data/boxes_corpus.json'))['frames']
d = json.load(open('data/dataset.json'))
fr, film = {}, {}
for f in d['films']:
    film[f['film_id']] = f
    for x in f['frames']:
        fr[x['frame_id']] = x
EU = {'UK','United Kingdom','France','Germany','Netherlands','Spain','Italy','Belgium','Austria','Hungary',
      'Sweden','Russia','USSR','Denmark','Switzerland','Portugal','Czechoslovakia','Poland','Ireland','Norway'}
SCENES = {'everyday_street','transit_or_bridge','market_or_waterfront','plaza_or_park','market_or_plaza',
          'plaza_or_market','transit_stop'}
def era(y):
    return ('1888-1912' if y < 1913 else '1913-1932' if y < 1933 else '1933-1955' if y < 1956
            else '1956-1975' if y < 1976 else '1976-2009' if y < 2010 else None)
pool = collections.defaultdict(list)
for x in b:
    m = fr.get(x['frame_id'], {}); f = film[x['film_id']]
    valid = [bb for bb in x['boxes'] if bb['valid_person']]
    reg = 'US' if f['country'] == 'USA' else 'EU' if f['country'] in EU else None
    if m.get('scene_type') in SCENES and 3 <= len(valid) <= 9 and era(x['year']) and reg:
        pool[(era(x['year']), reg)].append(x)
chosen = []
for k in sorted(pool):
    items = pool[k][:]; random.shuffle(items); seen = set()
    for x in items:
        if x['film_id'] in seen or x['film_id'] in USED: continue
        seen.add(x['film_id']); chosen.append((k, x))
        if len(seen) == PER: break
try:
    font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22)
except Exception:
    font = ImageFont.load_default()
manifest = []
for i, ((er, reg), x) in enumerate(chosen, 1):
    tid = f'{PREFIX}{i:02d}'
    m = fr[x['frame_id']]
    img = Image.open(m['rel_path']).convert('RGB'); W, H = img.size
    dr = ImageDraw.Draw(img)
    boxes = []
    for bb in x['boxes']:
        if not bb['valid_person']: continue
        x1, y1, x2, y2 = bb['box']
        r = [x1*W, y1*H, x2*W, y2*H]
        dr.rectangle(r, outline=(255, 0, 200), width=3)
        lab = str(bb['id']); tw, th = dr.textbbox((0, 0), lab, font=font)[2:]
        lx, ly = r[0], max(0, r[1]-th-6)
        dr.rectangle([lx, ly, lx+tw+8, ly+th+6], fill=(255, 0, 200))
        dr.text((lx+4, ly+2), lab, fill='white', font=font)
        boxes.append(bb['id'])
    os.makedirs(f'{OUT}/sheets', exist_ok=True)
    path = f'{OUT}/sheets/{tid}.jpg'
    img.save(path, quality=88)
    f = film[x['film_id']]
    manifest.append(dict(test_id=tid, frame_id=x['frame_id'], film_id=x['film_id'], year=x['year'], city=f['city'],
                         country=f['country'], era=er, region=reg, camera=m.get('camera_setup'),
                         scene=m.get('scene_type'), boxes=boxes, sheet=path))
json.dump(manifest, open(f'{OUT}/manifest.json', 'w'), indent=1)
print(len(manifest), 'frames', sum(len(m['boxes']) for m in manifest), 'boxes')
for m in manifest: print(m['test_id'], m['year'], m['city'], m['camera'], m['scene'], m['boxes'])
