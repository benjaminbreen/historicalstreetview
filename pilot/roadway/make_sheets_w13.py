"""Wave 13: draw numbered magenta pedestrian boxes on the new frames, as make_sheets.py did for the full run,
and split them into batches for Claude Code subagents. Also picks a check sample of 30 frames from 1888-1954
already labelled by Haiku, to be relabelled by the same subagents so any coder difference can be measured.
Boxes come from the wave 13 pass 2 checks (valid people only)."""
import glob, json, os, random
from PIL import Image, ImageDraw, ImageFont
PIPE = '/Users/benbreen/Code/Historical Mysteries/early-av-wide-net-2026-11-24/street_and_lens_pipeline/'
ROOT = '/Users/benbreen/Code/street-and-lens/'
OUT = 'full/w13'
os.makedirs(OUT + '/sheets', exist_ok=True); os.makedirs(OUT + '/batches', exist_ok=True); os.makedirs(OUT + '/coded', exist_ok=True)
font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22)
man13 = {m['film_id']: m for m in json.load(open(PIPE + 'wave13_manifest.json'))}
scene = {}
for p in glob.glob(PIPE + 'coded_w13_site/w13_batch_*.json'):
    for f in json.load(open(p)):
        for fr in f['frames']:
            scene['%s_f%d' % (f['film_id'], fr['frame_num'])] = fr.get('scene_type')
props = {p['frame_id']: p for p in json.load(open(PIPE + 'wave13_proposals.json'))}
valid = {}
for p in glob.glob(PIPE + 'coded_som_w13/w13_som_*.json'):
    for fr in json.load(open(p)):
        valid[fr['frame_id']] = {b['id'] for b in fr['boxes'] if b['valid_person']}
manifest = []
for fid, p in sorted(props.items(), key=lambda kv: (kv[1]['year'], kv[0])):
    ids = valid.get(fid, set())
    if not ids:
        continue
    img = Image.open(ROOT + 'media/frames/%s.webp' % fid).convert('RGB'); W, H = img.size
    dr = ImageDraw.Draw(img)
    for b in p['boxes']:
        if b['id'] not in ids: continue
        x1, y1, x2, y2 = b['box']; r = [x1 * W, y1 * H, x2 * W, y2 * H]
        dr.rectangle(r, outline=(255, 0, 200), width=3)
        lab = str(b['id']); tw, th = dr.textbbox((0, 0), lab, font=font)[2:]
        lx, ly = r[0], max(0, r[1] - th - 6)
        dr.rectangle([lx, ly, lx + tw + 8, ly + th + 6], fill=(255, 0, 200)); dr.text((lx + 4, ly + 2), lab, fill='white', font=font)
    path = '%s/sheets/%s.jpg' % (OUT, fid)
    img.save(path, quality=88)
    m = man13[p['film_id']]
    manifest.append(dict(test_id=fid, frame_id=fid, film_id=p['film_id'], year=p['year'], city=m['city'], country=m['country'],
                         region_group='USA' if m['country'] == 'USA' else 'International', camera=None, scene=scene.get(fid),
                         boxes=sorted(ids), sheet='pilot/roadway/' + path))
json.dump(manifest, open(OUT + '/manifest.json', 'w'), indent=1)
# check sample: 30 frames 1888-1954 from the Haiku run, one per film
random.seed(13)
old = [m for m in json.load(open('full/manifest.json')) if m['year'] <= 1954]
random.shuffle(old); seen, sample = set(), []
for m in old:
    if m['film_id'] in seen: continue
    seen.add(m['film_id']); sample.append(m)
    if len(sample) == 30: break
json.dump(sample, open(OUT + '/check_sample.json', 'w'), indent=1)
def batch(items, n, name):
    for i in range(n):
        b = [dict(test_id=m['test_id'], year=m['year'], city=m['city'], sheet=ROOT + m['sheet'], boxes=m['boxes']) for m in items[i::n]]
        json.dump(b, open('%s/batches/%s_%02d.json' % (OUT, name, i + 1), 'w'), indent=1)
batch(manifest, 3, 'new'); batch(sample, 1, 'check')
print(len(manifest), 'new frames,', sum(len(m['boxes']) for m in manifest), 'people;', len(sample), 'check frames,', sum(len(m['boxes']) for m in sample), 'people')
