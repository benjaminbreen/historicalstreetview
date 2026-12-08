"""Apply Ben Breen's rulings of 4 December 2026 on four boundary cases to the Opus tags.

Output: rulings.json, {film_id: {tag: value, "why": ...}}. make_review.py shows these as the suggested tag.
The rulings themselves are recorded in codebook.md.
"""
import json

HERE = '/Users/benbreen/Code/street-and-lens/pilot/production/'
films = {f['film_id']: f for f in json.load(open(HERE + '../../data/dataset.json'))['films']}
opus = json.load(open(HERE + 'model_claude-opus-5-5.json'))
out = {}


def rule(fid, why, **tags):
    out.setdefault(fid, {'why': []})
    out[fid].update(tags)
    out[fid]['why'].append(why)


# 1. Inventors' camera tests, 1888–1890.
for fid in ['1888_leeds_bridge_le_prince', '1889_london_hyde_park_fg', '1890_london_kings_road_fg',
            '1890_london_trafalgar_donisthorpe']:
    rule(fid, "camera test by an inventor, made before films were shown to audiences", production_type='camera_test')

# 2. Feature-length and television documentaries (chosen by reading each record).
for fid in ['1969_london_savile_row', '1975_santiago_chile', '1981_us_city_spaces', '1985_buenos_aires_plaza',
            '1997_belgrade_women_in_black', '2010_nyc_cunningham']:
    rule(fid, "feature-length or television documentary", production_type='feature_documentary', filmer='professional')

# 3. Early actuality ends in 1911; topical event footage from 1912 on with no named producer is newsreel.
for fid, v in opus.items():
    y = films[fid]['year']
    if 1912 <= y <= 1920 and v['production_type'] in ('early_actuality', 'unclear') and v['subject'] == 'event':
        rule(fid, "event footage from 1912 on counts as newsreel", production_type='newsreel', filmer='professional')
    elif y >= 1912 and v['production_type'] == 'early_actuality':
        rule(fid, "early actuality ends in 1911; a professional city view from 1912 on counts as travelogue",
             production_type='travelogue')

# 4. A private person filming a political march or demonstration is activist_community, not home_movie.
for fid in ['1967_sf_antiwar_march_hm', '1968_atlanta_mlk_march', '1979_seville_4d_crowd', '1980_seville_may_day',
            '1981_madrid_may_day']:
    rule(fid, "private person filming a political march", production_type='activist_community', filmer='activist_community')

for v in out.values():
    v['why'] = '; '.join(v['why'])
json.dump(out, open(HERE + 'rulings.json', 'w'), indent=1, ensure_ascii=False)
for fid, v in sorted(out.items()):
    print(fid, '->', {k: x for k, x in v.items() if k != 'why'}, '| was', opus[fid]['production_type'])
