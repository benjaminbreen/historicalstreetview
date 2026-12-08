"""Fetch each usable film's catalogue record from its archive and cache it in meta/<film_id>.json.

Internet Archive: the item metadata API. Wikimedia Commons: the file page's extmetadata.
Library of Congress: the item JSON. Records are cached; re-running only fetches missing ones.
"""
import json, os, re, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = '/Users/benbreen/Code/street-and-lens/'
OUT = ROOT + 'pilot/production/meta/'
UA = {'User-Agent': 'street-film-research/0.1 (research script)'}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode('utf-8', 'replace'))

def strip_html(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s or '')).strip()

def fetch(f):
    path = OUT + f['film_id'] + '.json'
    if os.path.exists(path):
        return f['film_id'], 'cached'
    url = f['source_url']
    rec = {'film_id': f['film_id'], 'source_url': url}
    try:
        if 'archive.org/details/' in url:
            ident = url.split('/details/')[1].split('/')[0].split('?')[0]
            m = get('https://archive.org/metadata/' + ident).get('metadata', {})
            keep = ['title', 'description', 'creator', 'date', 'year', 'collection', 'subject',
                    'sound', 'color', 'runtime', 'contributor', 'publisher', 'notes', 'source', 'licenseurl']
            rec['archive'] = 'ia'
            rec['meta'] = {k: m[k] for k in keep if k in m}
            if isinstance(rec['meta'].get('description'), str):
                rec['meta']['description'] = strip_html(rec['meta']['description'])[:4000]
        elif 'commons.wikimedia.org' in url:
            title = urllib.parse.unquote(url.split('/wiki/')[1])
            q = ('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo|categories'
                 '&iiprop=extmetadata&cllimit=50&titles=' + urllib.parse.quote(title))
            pages = get(q)['query']['pages']
            p = next(iter(pages.values()))
            em = (p.get('imageinfo') or [{}])[0].get('extmetadata', {})
            rec['archive'] = 'commons'
            rec['meta'] = {k: strip_html(em[k]['value'])[:3000] for k in
                           ['ImageDescription', 'Artist', 'DateTimeOriginal', 'Credit', 'LicenseShortName', 'Categories']
                           if k in em}
            rec['meta']['categories'] = [c['title'] for c in p.get('categories', [])]
        elif 'loc.gov' in url:
            j = get(url.rstrip('/') + '/?fo=json').get('item', {})
            rec['archive'] = 'loc'
            rec['meta'] = {k: j.get(k) for k in ['title', 'summary', 'contributor_names', 'date', 'genre',
                                                 'notes', 'subject_headings', 'medium'] if j.get(k)}
        else:
            rec['archive'] = 'other'; rec['meta'] = {}
    except Exception as e:
        rec['error'] = repr(e)[:300]
    json.dump(rec, open(path, 'w'), ensure_ascii=False, indent=1)
    return f['film_id'], rec.get('error', 'ok')

if __name__ == '__main__':
    films = [f for f in json.load(open(ROOT + 'data/dataset.json'))['films'] if f['usable_frames'] > 0]
    with ThreadPoolExecutor(6) as ex:
        res = list(ex.map(fetch, films))
    errs = [r for r in res if r[1] not in ('ok', 'cached')]
    print(len(res), 'films;', len(errs), 'errors')
    for e in errs: print(' ', e)
