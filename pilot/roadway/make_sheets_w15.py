"""Wave 15 (a copy of make_sheets_w13.py): draw numbered magenta pedestrian boxes on the new frames, as make_sheets.py did for the full run,
and split them into batches for Claude Code subagents. Also picks a check sample of 30 frames from 1888-1954
already labelled by Haiku, to be relabelled by the same subagents so any coder difference can be measured.
Boxes come from the wave 15 blind coding, recode/merged_w15.json (valid people only). No check sample this time."""
import glob, json, os, random
from PIL import Image, ImageDraw, ImageFont
PIPE = '/Users/benbreen/Code/Historical Mysteries/early-av-wide-net-2026-11-24/street_and_lens_pipeline/'
ROOT = '/Users/benbreen/Code/street-and-lens/'
OUT = 'full/w15'
os.makedirs(OUT + '/sheets', exist_ok=True); os.makedirs(OUT + '/batches', exist_ok=True); os.makedirs(OUT + '/coded', exist_ok=True)
font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22)
man15 = {m['film_id']: m for m in json.load(open(PIPE + 'wave15_manifest.json'))}
scene = {}
for p in glob.glob(PIPE + 'coded_w15_site/w15_batch_*.json'):
    for f in json.load(open(p)):
        for fr in f['frames']:
            scene['%s_f%d' % (f['film_id'], fr['frame_num'])] = fr.get('scene_type')
props = {p['frame_id']: p for p in json.load(open(PIPE + 'wave15_proposals.json'))}
valid = {fid: {b['id'] for b in r['boxes'] if b['valid_person']} for fid, r in json.load(open(PIPE + 'recode/merged_w15.json')).items()}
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
    m = man15[p['film_id']]
    manifest.append(dict(test_id=fid, frame_id=fid, film_id=p['film_id'], year=p['year'], city=m['city'], country=m['country'],
                         region_group='USA' if m['country'] == 'USA' else 'International', camera=None, scene=scene.get(fid),
                         boxes=sorted(ids), sheet='pilot/roadway/' + path))
json.dump(manifest, open(OUT + '/manifest.json', 'w'), indent=1)
def batch(items, n, name):
    for i in range(n):
        b = [dict(test_id=m['test_id'], year=m['year'], city=m['city'], sheet=ROOT + m['sheet'], boxes=m['boxes']) for m in items[i::n]]
        json.dump(b, open('%s/batches/%s_%02d.json' % (OUT, name, i + 1), 'w'), indent=1)
batch(manifest, 3, 'new')
print(len(manifest), 'new frames,', sum(len(m['boxes']) for m in manifest), 'people')
