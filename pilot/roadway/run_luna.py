"""Label the roadway test set with GPT-6 Luna (OpenAI Responses API).
Needs OPENAI_API_KEY in the environment. Usage: python run_luna.py [effort]"""
import base64, json, sys, time
import keys  # noqa: F401  loads .env.local
from concurrent.futures import ThreadPoolExecutor
from openai import OpenAI

ROOT = '/Users/benbreen/Code/street-and-lens/'
EFFORT = sys.argv[1] if len(sys.argv) > 1 else 'medium'
from run_luna_schema import SCHEMA
client = OpenAI()
prompt = open('prompt.md').read()
man = json.load(open('manifest.json'))

def run(m):
    b64 = base64.b64encode(open(ROOT + m['sheet'], 'rb').read()).decode()
    t0 = time.time()
    r = client.responses.create(
        model='gpt-6-luna', instructions=prompt, reasoning={'effort': EFFORT},
        input=[{'role': 'user', 'content': [
            {'type': 'input_text', 'text': f"Label boxes {m['boxes']}."},
            {'type': 'input_image', 'image_url': f'data:image/jpeg;base64,{b64}', 'detail': 'high'}]}],
        text={'format': {'type': 'json_schema', 'name': 'locations', 'schema': SCHEMA, 'strict': True}})
    u = r.usage
    return m['test_id'], {'boxes': json.loads(r.output_text)['boxes'], 'seconds': round(time.time()-t0, 1),
                          'input_tokens': u.input_tokens, 'output_tokens': u.output_tokens}

t0 = time.time()
with ThreadPoolExecutor(6) as ex:
    out = dict(ex.map(run, man))
out = {k: out[k] for k in sorted(out)}
json.dump(out, open(f'results_luna_{EFFORT}.json', 'w'), indent=1)
ti = sum(v['input_tokens'] for v in out.values()); to = sum(v['output_tokens'] for v in out.values())
print(f'{len(out)} frames, wall {time.time()-t0:.0f}s, in {ti} out {to} tokens, cost ${ti/1e6*0.10 + to/1e6*0.50:.4f}')
