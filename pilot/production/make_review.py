"""Build review.html: one card per usable film with rule tags, model tags (if any) and editable dropdowns.

Choices are saved in the browser as you go. "Download answers" writes human_tags.json; put it in this folder.
Run after tag_rules.py and, when available, run_model.py. Serve the repo root (see .claude/launch.json) and open
/pilot/production/review.html.
"""
import glob, json, os

ROOT = '/Users/benbreen/Code/street-and-lens/'
HERE = ROOT + 'pilot/production/'
TAGS = {
    'production_type': ['camera_test', 'early_actuality', 'travelogue', 'newsreel', 'sponsored_educational', 'art_documentary', 'feature_documentary', 'home_movie',
                        'stock_or_plate', 'activist_community', 'documentation_project', 'research_survey', 'online_video', 'unclear'],
    'filmer': ['professional', 'amateur_visitor', 'amateur_local', 'activist_community', 'researcher', 'unclear'],
    'subject': ['street_life', 'event', 'sightseeing', 'own_group', 'transport', 'other', 'unclear'],
    'own_group_in_street': ['yes', 'no', 'unclear'],
    'format': ['35mm', '16mm', '8mm', 'analog_video', 'digital_video', 'unclear'],
    'date_certainty': ['exact', 'year', 'circa', 'unclear'],
}


def as_text(x):
    return '; '.join(map(str, x)) if isinstance(x, list) else (x or '')


films = [f for f in json.load(open(ROOT + 'data/dataset.json'))['films'] if f['usable_frames'] > 0]
rules = json.load(open(HERE + 'rules.json'))
rulings = json.load(open(HERE + 'rulings.json')) if os.path.exists(HERE + 'rulings.json') else {}
models = {os.path.basename(p)[6:-5]: json.load(open(p)) for p in glob.glob(HERE + 'model_*.json')}

rows = []
for f in films:
    mp = HERE + 'meta/' + f['film_id'] + '.json'
    m = json.load(open(mp)).get('meta', {}) if os.path.exists(mp) else {}
    fr = next((x for x in f['frames'] if x.get('usable_outdoor_street')), f['frames'][0])
    rows.append({
        'id': f['film_id'], 'title': f['title'], 'year': f['year'], 'era': f['era'], 'city': f['city'], 'country': f['country'],
        'url': f['source_url'], 'img': '../../' + fr['rel_path'],
        'desc': as_text(m.get('description') or m.get('ImageDescription') or m.get('summary'))[:900],
        'coll': as_text(m.get('collection')), 'adate': as_text(m.get('date') or m.get('DateTimeOriginal') or m.get('year')),
        'creator': as_text(m.get('creator') or m.get('Artist') or m.get('contributor_names'))[:200],
        'rules': {k: v.get('value') for k, v in rules.get(f['film_id'], {}).items() if v.get('value')},
        'rule_notes': {k: v.get('rule') for k, v in rules.get(f['film_id'], {}).items()},
        'ruling': rulings.get(f['film_id'], {}),
        'models': {name: {k: v.get(k) for k in list(TAGS) + ['confidence', 'evidence', 'archive_date', 'date_conflict']}
                   for name, d in models.items() if (v := d.get(f['film_id'])) and 'error' not in v},
    })

html = """<!DOCTYPE html><html><head><meta charset="utf-8"><title>Production tags: review</title><style>
body{font:14px/1.4 -apple-system,sans-serif;max-width:1300px;margin:0 auto;padding:0 16px}
#bar{position:sticky;top:0;background:#fff;padding:10px 0;border-bottom:2px solid #333;z-index:2;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.card{display:grid;grid-template-columns:320px 1fr 330px;gap:16px;border-top:1px solid #ddd;padding:14px 0}
.card.done{background:#f3f8f3}.card img{width:320px}h2{margin:0 0 4px;font-size:16px}.c{color:#777;font-size:13px}
.desc{font-size:13px;max-height:140px;overflow:auto;background:#fafafa;padding:6px;margin-top:6px}
.tag{display:grid;grid-template-columns:150px 1fr;align-items:center;margin:3px 0}.tag select{font-size:13px}
.hint{font-size:12px;color:#555;margin:0 0 4px 150px}.dis{color:#b00;font-weight:600}
@media(max-width:1100px){.card{grid-template-columns:1fr}.card img{width:100%}}</style></head><body>
<div id="bar"><b>Production tags</b><span id="count"></span>
<label>Show <select id="show"><option value="todo">not yet checked</option><option value="dis">rules and model disagree</option><option value="low">model unsure (low confidence or unclear)</option><option value="all">all</option></select></label>
<label>Era <select id="era"><option value="">all</option></select></label>
<button id="dl">Download answers</button><span class="c">Saved in this browser as you go. Codebook: codebook.md</span></div>
<div id="list"></div>
<script>
const TAGS=__TAGS__, ROWS=__ROWS__, KEY='production_review_v1';
const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(saved));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function suggested(r,t){if(r.ruling[t])return r.ruling[t];for(const m of Object.values(r.models)){if(m[t])return m[t]}return r.rules[t]||''}
function disagree(r,t){const v=new Set([r.rules[t],...Object.values(r.models).map(m=>m[t])].filter(Boolean));return v.size>1}
[...new Set(ROWS.map(r=>r.era))].forEach(e=>era.insertAdjacentHTML('beforeend',`<option>${e}</option>`));
function render(){
  const s=show.value,e=era.value;let n=0;list.innerHTML='';
  for(const r of ROWS){
    const a=saved[r.id];const dis=Object.keys(TAGS).some(t=>disagree(r,t));
    if(e&&r.era!==e)continue; if(s==='todo'&&a&&a.checked)continue; if(s==='dis'&&!dis)continue; if(s==='low'&&!Object.values(r.models).some(m=>m.confidence==='low'||m.production_type==='unclear'))continue; n++;
    const tags=Object.entries(TAGS).map(([t,opts])=>{
      const cur=(a&&a[t])||suggested(r,t);
      const src=[r.ruling[t]?`ruling: ${r.ruling[t]} (${r.ruling.why})`:'',r.rules[t]?`rule: ${r.rules[t]}`:'',...Object.entries(r.models).map(([k,m])=>m[t]?`${k.replace('claude-','')}: ${m[t]}`:'')].filter(Boolean).join(' · ');
      return `<div class="tag"><span>${t}</span><select data-id="${r.id}" data-t="${t}"><option value=""></option>${opts.map(o=>`<option${o===cur?' selected':''}>${o}</option>`).join('')}</select></div>`
        +(src?`<div class="hint${disagree(r,t)?' dis':''}">${esc(src)}</div>`:'');}).join('');
    const ev=Object.entries(r.models).map(([k,m])=>`<div class="c"><b>${k.replace('claude-','')}</b> (${m.confidence}): ${esc(m.evidence)}${m.date_conflict==='yes'?' <span class="dis">date conflict</span>':''}</div>`).join('');
    list.insertAdjacentHTML('beforeend',`<div class="card${a&&a.checked?' done':''}" id="c_${r.id}">
      <a href="${esc(r.url)}" target="_blank"><img loading="lazy" src="${esc(r.img)}"></a>
      <div><h2>${r.year} · ${esc(r.city)}, ${esc(r.country)}</h2><div>${esc(r.title)}</div>
        <div class="c">${esc(r.id)} · <a href="${esc(r.url)}" target="_blank">archive record</a></div>
        <div class="c">Archive date: ${esc(r.adate)||'none'} · Creator: ${esc(r.creator)||'none'}</div>
        <div class="c">Collections: ${esc(r.coll)||'none'}</div><div class="desc">${esc(r.desc)||'<i>No catalogue description fetched.</i>'}</div>${ev}</div>
      <div>${tags}<div class="tag"><span>notes</span><input data-id="${r.id}" data-t="notes" value="${esc(a&&a.notes)}"></div>
        <label><input type="checkbox" data-id="${r.id}" data-t="checked"${a&&a.checked?' checked':''}> <b>Checked</b></label></div></div>`);
  }
  const d=ROWS.filter(r=>saved[r.id]&&saved[r.id].checked).length;
  count.textContent=`${d} of ${ROWS.length} checked · ${n} shown`;
}
list.addEventListener('change',ev=>{
  const el=ev.target,id=el.dataset.id,t=el.dataset.t;if(!id)return;
  const r=ROWS.find(x=>x.id===id);
  saved[id]=saved[id]||Object.fromEntries(Object.keys(TAGS).map(k=>[k,suggested(r,k)]));
  saved[id][t]=el.type==='checkbox'?el.checked:el.value;save();
  if(t==='checked'){document.getElementById('c_'+id).classList.toggle('done',el.checked);
    count.textContent=`${ROWS.filter(r=>saved[r.id]&&saved[r.id].checked).length} of ${ROWS.length} checked`;}
});
show.onchange=era.onchange=render;
dl.onclick=()=>{const b=new Blob([JSON.stringify(saved,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='human_tags.json';a.click();};
render();
</script></body></html>"""
html = html.replace('__TAGS__', json.dumps(TAGS)).replace('__ROWS__', json.dumps(rows, ensure_ascii=False).replace('</', '<\\/'))
open(HERE + 'review.html', 'w').write(html)
print(len(rows), 'films;', 'models:', list(models) or 'none yet')
