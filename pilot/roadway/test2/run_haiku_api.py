"""Label the roadway test set with Claude Haiku 5.5 (Messages API). Usage: python run_haiku_api.py [effort]"""
import base64, json, sys, time
import sys; sys.path.insert(0, '..')
import keys  # noqa: F401  loads .env.local
from concurrent.futures import ThreadPoolExecutor
import anthropic
from run_luna_schema import SCHEMA

ROOT = '/Users/benbreen/Code/street-and-lens/'
EFFORT = sys.argv[1] if len(sys.argv) > 1 else 'medium'
PROMPT = sys.argv[2] if len(sys.argv) > 2 else 'prompt.md'
client = anthropic.Anthropic()
prompt = open(PROMPT).read()
man = json.load(open('manifest.json'))

def run(m):
    b64 = base64.standard_b64encode(open(ROOT + m['sheet'], 'rb').read()).decode()
    t0 = time.time()
    with client.messages.stream(
        model='claude-haiku-5-5', max_tokens=64000, system=prompt,
        output_config={'effort': EFFORT, 'format': {'type': 'json_schema', 'schema': SCHEMA}},
        messages=[{'role': 'user', 'content': [
            {'type': 'image', 'source': {'type': 'base64', 'media_type': 'image/jpeg', 'data': b64}},
            {'type': 'text', 'text': f"Label boxes {m['boxes']}."}]}]) as st:
        r = st.get_final_message()
    if r.stop_reason == 'refusal':
        return m['test_id'], {'boxes': [], 'error': 'refusal'}
    texts = [b.text for b in r.content if b.type == 'text']
    if not texts:
        return m['test_id'], {'boxes': [], 'error': r.stop_reason, 'input_tokens': r.usage.input_tokens, 'output_tokens': r.usage.output_tokens}
    text = texts[0]
    return m['test_id'], {'boxes': json.loads(text)['boxes'], 'seconds': round(time.time()-t0, 1),
                          'input_tokens': r.usage.input_tokens, 'output_tokens': r.usage.output_tokens}

t0 = time.time()
with ThreadPoolExecutor(6) as ex:
    out = dict(ex.map(run, man))
out = {k: out[k] for k in sorted(out)}
json.dump(out, open(f'results_haiku_api_{EFFORT}_{PROMPT[:-3]}.json', 'w'), indent=1)
ti = sum(v.get('input_tokens', 0) for v in out.values()); to = sum(v.get('output_tokens', 0) for v in out.values())
print(f'{len(out)} frames, wall {time.time()-t0:.0f}s, in {ti} out {to} tokens, cost ${ti/1e6*0.10 + to/1e6*0.50:.4f}')
