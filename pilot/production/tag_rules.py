"""Rule-based production tags. Only fires on unambiguous signals; everything else is left as None.

Output: rules.json, {film_id: {tag: {"value": ..., "rule": ...}}}. Used as an independent check on the
model pass, not as input to it.
"""
import json, os, re

ROOT = '/Users/benbreen/Code/street-and-lens/'
HERE = ROOT + 'pilot/production/'


def load_meta(fid):
    p = HERE + 'meta/' + fid + '.json'
    return json.load(open(p)).get('meta', {}) if os.path.exists(p) else {}


def as_list(x):
    return [x] if isinstance(x, str) else (x or [])


def text_of(f, m):
    parts = [f['title'], f.get('source', ''), f['source_url']]
    for k in ('title', 'description', 'creator', 'subject', 'collection', 'ImageDescription', 'Artist', 'Credit', 'categories'):
        v = m.get(k)
        parts += as_list(v) if not isinstance(v, str) else [v]
    return ' '.join(str(p) for p in parts).lower()


PRODUCTION = [
    # (value, rule name, test(f, m, cols, text))
    ('stock_or_plate', 'process plate / stock collection',
     lambda f, m, c, t: 'process plate' in t or {'35mmstockfootage', 'stock_footage'} & c),
    ('home_movie', 'home-movie collection',
     lambda f, m, c, t: {'prelingerhomemovies', 'home_movies', 'centerforhomemovies', 'al-larvick-fund'} & c
     or re.search(r'\bhome (movie|video)s?\b', t)),
    ('documentation_project', 'Kahn / museum / Global Lives',
     lambda f, m, c, t: re.search(r'albert kahn|archives de la plan|\bai\d{4,}', t)
     or {'UPMAA_films', 'globallives'} & c),
    ('newsreel', 'newsreel producer or collection',
     lambda f, m, c, t: {'universal_newsreels'} & c
     or re.search(r'polygoon|kinograms|universal newsreel|fox movietone|pathé journal|wochenschau', t)),
    ('activist_community', 'activist / community collection',
     lambda f, m, c, t: {'glbthistoricalsociety', 'community_media', 'somervillecommunityaccesstelevision'} & c
     or re.search(r'jim hubbard|paper tiger|reclaim the streets', t)),
    ('early_actuality', 'early commercial producer, before 1913',
     lambda f, m, c, t: f['year'] < 1913 and re.search(
         r'lumi[eè]re|edison|biograph|r\. ?w\. paul|robert w\. paul|mitchell (&|and) kenyon|elfelt|'
         r'friese-greene|le ?prince|donisthorpe|gaumont|path[ée]|bitzer|armat|american mutoscope', t)),
    ('online_video', 'online walking-tour video',
     lambda f, m, c, t: f['year'] >= 2008 and ('street-scenes-collection' in c
                                               or re.search(r'\bthe streets of\b|\bwalk(ing)? (in|tour)\b', f['title'].lower()))),
    ('research_survey', 'street survey',
     lambda f, m, c, t: re.search(r'street survey|street life project|whyte', t)),
]

FORMAT = [
    ('35mm', 'made before 1912', lambda f, t: f['year'] < 1912),
    ('8mm', 'gauge named as 8mm or Super 8', lambda f, t: re.search(r'super ?8|\b8 ?mm\b|9\.5 ?mm', t)),
    ('16mm', 'gauge named as 16mm', lambda f, t: re.search(r'\b16 ?mm\b', t)),
    ('analog_video', 'named as VHS / Hi8 / camcorder', lambda f, t: re.search(r'\bvhs\b|\bhi8\b|\bu-matic\b|\bbetacam\b|camcorder', t) and f['year'] < 2003),
    ('digital_video', 'made 2008 or later', lambda f, t: f['year'] >= 2008),
]


def tag(f):
    m = load_meta(f['film_id'])
    cols = set(as_list(m.get('collection')))
    t = text_of(f, m)
    out = {}
    hits = [(v, r) for v, r, test in PRODUCTION if test(f, m, cols, t)]
    if len({v for v, _ in hits}) == 1:
        out['production_type'] = {'value': hits[0][0], 'rule': hits[0][1]}
    elif hits:
        out['production_type'] = {'value': None, 'rule': 'conflict: ' + ', '.join(sorted({v for v, _ in hits}))}
    fh = [(v, r) for v, r, test in FORMAT if test(f, t)]
    if len({v for v, _ in fh}) == 1:
        out['format'] = {'value': fh[0][0], 'rule': fh[0][1]}
    pt = out.get('production_type', {}).get('value')
    if pt in ('newsreel', 'early_actuality', 'stock_or_plate', 'sponsored_educational', 'travelogue'):
        out['filmer'] = {'value': 'professional', 'rule': 'follows from production type'}
    elif pt == 'documentation_project':
        out['filmer'] = {'value': 'researcher', 'rule': 'follows from production type'}
    return out


if __name__ == '__main__':
    films = [f for f in json.load(open(ROOT + 'data/dataset.json'))['films'] if f['usable_frames'] > 0]
    res = {f['film_id']: tag(f) for f in films}
    json.dump(res, open(HERE + 'rules.json', 'w'), indent=1, ensure_ascii=False)
    from collections import Counter
    for k in ('production_type', 'format', 'filmer'):
        c = Counter((v.get(k) or {}).get('value') or ('conflict' if 'conflict' in (v.get(k) or {}).get('rule', '') else None) for v in res.values())
        print(k, dict(c.most_common()))
