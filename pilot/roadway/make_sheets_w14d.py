"""Wave 14 dense frames (a copy of make_sheets_w14.py): draw numbered magenta pedestrian boxes on the new frames, as make_sheets.py did for the full run,
and split them into batches for Claude Code subagents. Also picks a check sample of 30 frames from 1888-1954
already labelled by Haiku, to be relabelled by the same subagents so any coder difference can be measured.
Boxes come from the dense-frame blind coding, recode/merged_w14d.json (valid people only). No check sample."""
import glob, json, os, random
from PIL import Image, ImageDraw, ImageFont
PIPE = '/Users/benbreen/Code/Historical Mysteries/early-av-wide-net-2026-11-24/street_and_lens_pipeline/'
ROOT = '/Users/benbreen/Code/street-and-lens/'
OUT = 'full/w14d'
os.makedirs(OUT + '/sheets', exist_ok=True); os.makedirs(OUT + '/batches', exist_ok=True); os.makedirs(OUT + '/coded', exist_ok=True)
font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22)
man14 = {m['film_id']: m for m in json.load(open(PIPE + 'wave14_manifest.json'))}
scene = {}
slug2fid = {m['slug']: m['film_id'] for m in man14.values()}
for slug, f in json.load(open(PIPE + 'coded_w14d/pass1_w14d.json')).items():
    for fr in f['frames']:
        scene['%s_d%02d' % (slug2fid[slug], fr['frame_num'] - 100)] = fr.get('scene_type')
props = {p['frame_id']: p for p in json.load(open(PIPE + 'wave14d_proposals.json'))}
valid = {fid: {b['id'] for b in r['boxes'] if b['valid_person']} for fid, r in json.load(open(PIPE + 'recode/merged_w14d.json')).items()}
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
    m = man14[p['film_id']]
    manifest.append(dict(test_id=fid, frame_id=fid, film_id=p['film_id'], year=p['year'], city=m['city'], country=m['country'],
                         region_group='USA' if m['country'] == 'USA' else 'International', camera=None, scene=scene.get(fid),
                         boxes=sorted(ids), sheet='pilot/roadway/' + path))
json.dump(manifest, open(OUT + '/manifest.json', 'w'), indent=1)
def batch(items, n, name):
    for i in range(n):
        b = [dict(test_id=m['test_id'], year=m['year'], city=m['city'], sheet=ROOT + m['sheet'], boxes=m['boxes']) for m in items[i::n]]
        json.dump(b, open('%s/batches/%s_%02d.json' % (OUT, name, i + 1), 'w'), indent=1)
batch(manifest, max(1, (len(manifest) + 24) // 25), 'new')
print(len(manifest), 'new frames,', sum(len(m['boxes']) for m in manifest), 'people')
