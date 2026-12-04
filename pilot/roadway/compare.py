"""Score model results against the gold labels. Usage: python3 compare.py gold.json results_a.json results_b.json ..."""
import json, sys, collections
gold = json.load(open(sys.argv[1]))
ROAD = {'roadway', 'crossing'}
def kappa(pairs):
    n = len(pairs); po = sum(a == b for a, b in pairs) / n
    ca = collections.Counter(a for a, _ in pairs); cb = collections.Counter(b for _, b in pairs)
    pe = sum(ca[k] * cb[k] for k in ca) / n / n
    return (po - pe) / (1 - pe) if pe < 1 else 1.0
for path in sys.argv[2:]:
    res = json.load(open(path))
    pairs, conf_pairs, road_pairs, missing, unclear = [], [], [], 0, 0
    confusion = collections.Counter()
    for t, boxes in gold.items():
        pred = {int(b['id']): b['location'] for b in res.get(t, {}).get('boxes', [])}
        for bid, g in boxes.items():
            p = pred.get(int(bid))
            if p is None: missing += 1; continue
            pairs.append((g['location'], p))
            if g['confidence'] in ('h', 'm'): conf_pairs.append((g['location'], p))
            if p == 'unclear': unclear += 1
            if g['location'] != 'unclear' and p != 'unclear':
                road_pairs.append((g['location'] in ROAD, p in ROAD))
            if g['location'] != p: confusion[(g['location'], p)] += 1
    acc = lambda ps: sum(a == b for a, b in ps) / len(ps)
    print(f'\n== {path}')
    print(f'boxes scored {len(pairs)}, missing {missing}, model said unclear {unclear}')
    print(f'exact 8-way agreement: {acc(pairs):.1%}  (kappa {kappa(pairs):.2f})')
    print(f'  on gold boxes I marked high/medium confidence ({len(conf_pairs)}): {acc(conf_pairs):.1%}')
    tp = sum(a and b for a, b in road_pairs); fp = sum((not a) and b for a, b in road_pairs); fn = sum(a and not b for a, b in road_pairs)
    print(f'in-roadway yes/no, both sides decided ({len(road_pairs)}): {acc(road_pairs):.1%}; roadway recall {tp}/{tp+fn}, false roadway {fp}')
    print('top disagreements (gold -> model):', confusion.most_common(8))
    for k in ('seconds', 'input_tokens', 'output_tokens'):
        vals = [v.get(k) for v in res.values() if isinstance(v, dict) and v.get(k) is not None]
        if vals: print(f'{k}: total {sum(vals)}')
