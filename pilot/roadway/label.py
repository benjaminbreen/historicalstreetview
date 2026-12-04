"""Label pedestrian locations with Claude Haiku 5.5. Resumable: appends one JSON line per frame.
Usage: python label.py MANIFEST PROMPT OUT.jsonl [workers]"""
import base64, json, os, sys, time
import keys  # noqa: F401  loads .env.local
from concurrent.futures import ThreadPoolExecutor, as_completed
import threading
import anthropic
import importlib
SCHEMA = importlib.import_module(os.environ.get("SCHEMA_MOD", "run_schema_v3")).SCHEMA

ROOT = '/Users/benbreen/Code/street-and-lens/'
MAN, PROMPT, OUT = sys.argv[1:4]
WORKERS = int(sys.argv[4]) if len(sys.argv) > 4 else 8
client = anthropic.Anthropic(max_retries=6)
prompt = open(PROMPT).read()
man = json.load(open(MAN))
done = set()
if os.path.exists(OUT):
    done = {json.loads(l)['test_id'] for l in open(OUT) if l.strip()}
todo = [m for m in man if m['test_id'] not in done]
lock = threading.Lock()

def run(m):
    b64 = base64.standard_b64encode(open(ROOT + m['sheet'], 'rb').read()).decode()
    t0 = time.time()
    with client.messages.stream(
        model='claude-haiku-5-5', max_tokens=32000, system=prompt,
        output_config={'effort': 'high', 'format': {'type': 'json_schema', 'schema': SCHEMA}},
        messages=[{'role': 'user', 'content': [
            {'type': 'image', 'source': {'type': 'base64', 'media_type': 'image/jpeg', 'data': b64}},
            {'type': 'text', 'text': f"Label boxes {m['boxes']}."}]}]) as st:
        r = st.get_final_message()
    texts = [b.text for b in r.content if b.type == 'text']
    rec = {'test_id': m['test_id'], 'stop_reason': r.stop_reason, 'seconds': round(time.time() - t0, 1),
           'input_tokens': r.usage.input_tokens, 'output_tokens': r.usage.output_tokens,
           'boxes': json.loads(texts[0])['boxes'] if texts and r.stop_reason == 'end_turn' else []}
    return rec

errors = 0
with ThreadPoolExecutor(WORKERS) as ex, open(OUT, 'a') as f:
    futs = {ex.submit(run, m): m for m in todo}
    for i, fu in enumerate(as_completed(futs), 1):
        try:
            rec = fu.result()
        except Exception as e:  # leave it out; a rerun picks it up
            errors += 1; print('error', futs[fu]['test_id'], type(e).__name__, str(e)[:120], flush=True); continue
        with lock:
            f.write(json.dumps(rec) + '\n'); f.flush()
        if i % 100 == 0: print(i, 'of', len(todo), flush=True)
recs = [json.loads(l) for l in open(OUT)]
ti = sum(r['input_tokens'] for r in recs); to = sum(r['output_tokens'] for r in recs)
print(f'{len(recs)} frames saved, {errors} errors this pass, in {ti} out {to}, cost ${ti/1e6*0.10 + to/1e6*0.50:.3f}')
