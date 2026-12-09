#!/usr/bin/env python3
"""Build data/occupations.json and media/work/ crops for the Street Work page.

Reads the occupation pass in the pipeline folder (occupation/): the Haiku screen of every boxed
person (coded/haiku_s*.json), the Sonnet occupation codes (coded/sonnet_c*.json), the Haiku second
opinion (coded/haiku2_c*.json) and the hand check (review/answers_user.json). Frame codes are
mapped back to frame ids with the recode key, which stays in the pipeline folder.

Rates are per 1,000 boxed people. Confidence intervals come from resampling films within a period
(2,000 draws); the before/after-1960 test permutes the period label across films (10,000 draws).
Run with the pipeline's .venv_cv python (numpy, PIL):
  .venv_cv/bin/python /Users/benbreen/Code/street-and-lens/scripts/build_occupations.py
"""
import collections
import json
from pathlib import Path

import numpy as np
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
PIPE = Path("/Users/benbreen/Code/Historical Mysteries/early-av-wide-net-2026-11-24/street_and_lens_pipeline")
OCC = PIPE / "occupation"
RC = PIPE / "recode"
OUT_MEDIA = SITE / "media/work"
rng = np.random.default_rng(1960)

KEY = {}
for f in ("key.json", "key_w14.json", "key_w14d.json", "key_w15.json", "key_w15d.json"):
    KEY.update(json.loads((RC / "private" / f).read_text()))
films = {f["film_id"]: f for f in json.loads((SITE / "data/dataset.json").read_text())["films"]}
frame_num = {fr["frame_id"]: fr["frame_num"] for f in films.values() for fr in f.get("frames", [])}
corpus = json.loads((SITE / "data/boxes_corpus.json").read_text())["frames"]
corpus = list(corpus.values()) if isinstance(corpus, dict) else corpus
CF = {f["frame_id"]: f for f in corpus}
BOX = {(f["frame_id"], b["id"]): b for f in corpus for b in f["boxes"]}

TRADE = {
    "porter_carrier": "carrying", "vehicle_puller": "carrying", "delivery": "carrying",
    "driver_carter": "driving", "transport_crew": "driving",
    "street_vendor": "selling", "newspaper_seller": "selling", "shop_or_stall_staff": "selling", "food_service": "selling",
    "police_traffic": "order", "guard_doorman": "order", "military_on_duty": "order",
    "street_cleaner": "trades", "shoeshine": "trades", "postal_messenger": "trades", "construction_road": "trades",
    "performer_busker": "performing", "photographer_filmmaker": "performing",
    "other_work": "other", "unclear_work": "other",
}
GROUPS = [
    ("carrying", "Carrying and hauling", "Porters, carriers, rickshaw and handcart pullers, delivery men"),
    ("driving", "Driving and crewing", "Carters, cab and tram drivers, conductors"),
    ("selling", "Selling and serving", "Hawkers, newsboys, stallholders, waiters"),
    ("order", "Keeping order", "Police, traffic officers, guards, soldiers on duty"),
    ("trades", "Street trades", "Sweepers, shoeshiners, postmen, road crews"),
    ("performing", "Performing and filming", "Musicians, entertainers, photographers"),
    ("other", "Other or unclear work", "Working, but the job is not one of the above or cannot be told"),
]
LABEL = {
    "street_vendor": "Street vendor", "newspaper_seller": "Newspaper seller", "shop_or_stall_staff": "Shop or stall staff",
    "porter_carrier": "Porter or carrier", "vehicle_puller": "Rickshaw or cart puller", "driver_carter": "Driver or carter",
    "delivery": "Delivery", "construction_road": "Road or building work", "street_cleaner": "Street cleaner",
    "police_traffic": "Police or traffic officer", "guard_doorman": "Guard or doorman", "military_on_duty": "Soldier on duty",
    "transport_crew": "Tram or bus crew", "postal_messenger": "Postman or messenger", "food_service": "Food service",
    "shoeshine": "Shoeshine", "performer_busker": "Performer or busker", "photographer_filmmaker": "Photographer or filmmaker",
    "other_work": "Other work", "unclear_work": "Work, job unclear",
}
ERAS = [(1888, 1911), (1912, 1932), (1933, 1959), (1960, 1989), (1990, 2024)]
EVENTS = {"parade_or_procession", "celebration_or_festival", "ceremony_or_official_visit", "protest_or_strike"}


def era_of(y):
    return next(f"{a}–{b}" for a, b in ERAS if a <= y <= b)


# ---- people: everyone the screen saw, with the Sonnet code where there is one ----
sonnet = {}
for p in sorted((OCC / "coded").glob("sonnet_c*.json")):
    for r in json.loads(p.read_text()):
        sonnet[(r["frame_id"], r["id"])] = r
haiku2 = {}
for p in (OCC / "coded").glob("haiku2_c*.json"):
    for r in json.loads(p.read_text()):
        haiku2[(r["frame_id"], r["id"])] = r["occupation"]

people = []
for p in sorted((OCC / "coded").glob("haiku_s*.json")):
    for fr in json.loads(p.read_text()):
        fid = KEY[fr["frame_id"]]
        c = CF[fid]
        film = films[c["film_id"]]
        for b in fr["boxes"]:
            s = sonnet.get((fr["frame_id"], b["id"]))
            occ = s["occupation"] if s else "not_working"
            people.append({
                "code": fr["frame_id"], "bid": b["id"], "frame_id": fid, "film_id": film["film_id"],
                "year": film["year"], "city": film["city"], "country": film["country"], "us": film["country"] == "USA",
                "occasion": c.get("occasion") or "unclear", "occ": occ, "trade": TRADE.get(occ), "s": s,
            })
print(len(people), "people;", sum(p["trade"] is not None for p in people), "at work")


# ---- rates with film-level uncertainty ----
def film_table(rows, pred):
    byf = collections.defaultdict(lambda: [0, 0])
    for r in rows:
        byf[r["film_id"]][0] += pred(r)
        byf[r["film_id"]][1] += 1
    return np.array(list(byf.values()), dtype=float).reshape(-1, 2)


def rate_ci(rows, pred, draws=2000):
    t = film_table(rows, pred)
    if not len(t):
        return None
    est = t[:, 0].sum() / t[:, 1].sum()
    idx = rng.integers(0, len(t), (draws, len(t)))
    boots = t[idx, 0].sum(1) / t[idx, 1].sum(1)
    lo, hi = np.percentile(boots, [2.5, 97.5])
    return {"rate": round(1000 * est, 1), "lo": round(1000 * lo, 1), "hi": round(1000 * hi, 1),
            "n": int(t[:, 1].sum()), "k": int(t[:, 0].sum()), "films": len(t)}


def before_after(rows, pred, cut=1960, draws=10000):
    """Ratio of pooled rates after/before `cut`, film-bootstrap CI and film-permutation p (two-sided)."""
    byf = collections.defaultdict(lambda: [0, 0, 0])
    for r in rows:
        byf[r["film_id"]][0] += pred(r)
        byf[r["film_id"]][1] += 1
        byf[r["film_id"]][2] = r["year"] >= cut
    t = np.array(list(byf.values()), dtype=float)
    late = t[:, 2] == 1

    def ratio(k, n, m):
        a, b = k[~m].sum() / n[~m].sum(), k[m].sum() / n[m].sum()
        return b / a if a else np.nan
    obs = ratio(t[:, 0], t[:, 1], late)
    e, l = np.where(~late)[0], np.where(late)[0]
    boots = []
    for _ in range(2000):
        ie, il = rng.choice(e, len(e)), rng.choice(l, len(l))
        a = t[ie, 0].sum() / t[ie, 1].sum()
        b = t[il, 0].sum() / t[il, 1].sum()
        boots.append(b / a if a else np.nan)
    lo, hi = np.nanpercentile(boots, [2.5, 97.5])
    diff_obs = t[late, 0].sum() / t[late, 1].sum() - t[~late, 0].sum() / t[~late, 1].sum()
    hits = 0
    for _ in range(draws):
        m = rng.permutation(late)
        d = t[m, 0].sum() / t[m, 1].sum() - t[~m, 0].sum() / t[~m, 1].sum()
        hits += abs(d) >= abs(diff_obs) - 1e-12
    return {"ratio": round(float(obs), 2), "lo": round(float(lo), 2), "hi": round(float(hi), 2),
            "p": round((hits + 1) / (draws + 1), 4),
            "before": round(1000 * t[~late, 0].sum() / t[~late, 1].sum(), 1),
            "after": round(1000 * t[late, 0].sum() / t[late, 1].sum(), 1),
            "films_before": int((~late).sum()), "films_after": int(late.sum())}


ordinary = [p for p in people if p["occasion"] == "ordinary"]
working = lambda r: r["trade"] is not None
eras_out = []
for a, b in ERAS:
    e_all = [p for p in people if a <= p["year"] <= b]
    e_ord = [p for p in ordinary if a <= p["year"] <= b]
    row = {"era": f"{a}–{b}", "start": a, "end": b, "mid": (a + b) / 2,
           "all": {"work": rate_ci(e_all, working)}, "ordinary": {"work": rate_ci(e_ord, working)}}
    for g, _, _ in GROUPS:
        row["all"][g] = rate_ci(e_all, lambda r, g=g: r["trade"] == g)
        row["ordinary"][g] = rate_ci(e_ord, lambda r, g=g: r["trade"] == g)
    for lab, sub in (("us", True), ("intl", False)):
        rows = [p for p in e_ord if p["us"] == sub]
        row[f"carrying_{lab}"] = rate_ci(rows, lambda r: r["trade"] == "carrying")
        row[f"work_{lab}"] = rate_ci(rows, working)
    # who the workers were (all occasions)
    w = [p for p in e_all if working(p)]
    sx = collections.Counter(p["s"]["sex_age_check"] for p in w)
    row["workers"] = len(w)
    row["composition"] = {g: sum(p["trade"] == g for p in w) for g, _, _ in GROUPS}
    row["who"] = {k: sx.get(k, 0) for k in ("man", "woman", "child", "unclear")}
    eras_out.append(row)

tests = {
    **{f"group_{g}": before_after(ordinary, lambda r, g=g: r["trade"] == g) for g, _, _ in GROUPS},
    "carrying": before_after(ordinary, lambda r: r["trade"] == "carrying"),
    "carrying_driving": before_after(ordinary, lambda r: r["trade"] in ("carrying", "driving")),
    "selling": before_after(ordinary, lambda r: r["trade"] == "selling"),
    "work": before_after(ordinary, working),
    "carrying_us": before_after([p for p in ordinary if p["us"]], lambda r: r["trade"] == "carrying"),
    "carrying_intl": before_after([p for p in ordinary if not p["us"]], lambda r: r["trade"] == "carrying"),
}
# within cities filmed on ordinary streets both before and after 1960
city_periods = collections.defaultdict(set)
for p in ordinary:
    city_periods[p["city"]].add(p["year"] >= 1960)
both = sorted(c for c, s in city_periods.items() if len(s) == 2)
tests["carrying_same_cities"] = before_after([p for p in ordinary if p["city"] in both], lambda r: r["trade"] == "carrying")
tests["carrying_same_cities"]["cities"] = both

# police and order: ordinary streets vs events
order = {}
for lab, pred in (("ordinary", lambda p: p["occasion"] == "ordinary"), ("events", lambda p: p["occasion"] in EVENTS)):
    rows = [p for p in people if pred(p)]
    order[lab] = rate_ci(rows, lambda r: r["occ"] == "police_traffic")
    order[lab + "_order"] = rate_ci(rows, lambda r: r["trade"] == "order")

# ---- agreement and the hand check ----
both_coded = [(r["occupation"], haiku2[k]) for k, r in sonnet.items() if k in haiku2]
nw = lambda x: x == "not_working"
agree = {
    "n": len(both_coded),
    "working": round(sum(nw(a) == nw(b) for a, b in both_coded) / len(both_coded), 3),
    "exact": round(sum(a == b for a, b in both_coded) / len(both_coded), 3),
}
ans = json.loads((OCC / "review/answers_user.json").read_text())
items = json.loads((OCC / "review/items.json").read_text())
chk = [(it, ans[f"{it['frame_id']}_{it['id']}"]) for it in items if ans.get(f"{it['frame_id']}_{it['id']}") not in (None, "not_a_person")]
coded = [(it["model"], a) for it, a in chk if it["kind"] == "coded"]
screen_no = [a for it, a in chk if it["kind"] != "coded"]
said_work = [(m, a) for m, a in coded if not nw(m)]
grp = lambda x: TRADE.get(x, x)
check = {
    "n": len(coded),
    "exact": sum(m == a for m, a in coded),
    "group": sum(grp(m) == grp(a) for m, a in coded),
    "working": sum(nw(m) == nw(a) for m, a in coded),
    "model_working": len(said_work),
    "model_working_confirmed": sum(not nw(a) for m, a in said_work),
    "screen_no": len(screen_no),
    "screen_no_confirmed": sum(nw(a) for a in screen_no),
}

# ---- the workers, with crops ----
OUT_MEDIA.mkdir(parents=True, exist_ok=True)
workers = []
for p in people:
    if not working(p):
        continue
    s = p["s"]
    b = BOX[(p["frame_id"], p["bid"])]
    name = f"{p['frame_id']}_b{p['bid']}.webp"
    dst = OUT_MEDIA / name
    if not dst.exists():
        im = Image.open(SITE / "media/frames" / f"{p['frame_id']}.webp").convert("RGB")
        W, H = im.size
        x1, y1, x2, y2 = b["box"]
        cx, cy = (x1 + x2) / 2 * W, (y1 + y2) / 2 * H
        bw, bh = (x2 - x1) * W, (y2 - y1) * H
        h = min(H, max(bh * 1.35, 48))
        w = min(W, max(h * 0.75, bw * 1.5))
        h = min(H, max(h, w / 0.75))
        left = min(max(0, cx - w / 2), W - w)
        top = min(max(0, cy - h / 2), H - h)
        crop = im.crop((int(left), int(top), int(left + w), int(top + h)))
        crop = crop.resize((240, 320), Image.LANCZOS)
        crop.save(dst, "WEBP", quality=78, method=6)
    workers.append({
        "img": f"media/work/{name}", "film": p["film_id"], "fid": p["frame_id"], "bid": p["bid"], "fn": frame_num.get(p["frame_id"]),
        "year": p["year"], "city": p["city"], "country": p["country"], "occasion": p["occasion"],
        "occ": p["occ"], "trade": p["trade"], "evidence": s["evidence"], "conf": s["confidence"],
        "who": s["sex_age_check"],
    })
workers.sort(key=lambda w: (w["year"], w["film"], w["fn"] or 0))

out = {
    "generated_by": "scripts/build_occupations.py",
    "people": len(people), "ordinary_people": len(ordinary), "coded": len(sonnet),
    "working": len(workers), "films": len({p["film_id"] for p in people}),
    "groups": [{"key": g, "label": l, "desc": d} for g, l, d in GROUPS],
    "labels": LABEL, "eras": eras_out, "tests": tests, "order": order,
    "agreement": agree, "check": check, "workers": workers,
}
(SITE / "data/occupations.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
print(json.dumps({k: out[k] for k in ("people", "ordinary_people", "coded", "working", "films")}))
print(json.dumps(tests, indent=1))
print("order", json.dumps(order))
print("agreement", agree, "check", check)
for r in eras_out:
    o = r["ordinary"]
    print(r["era"], "work", o["work"]["rate"], "carry", o["carrying"]["rate"], (o["carrying"]["lo"], o["carrying"]["hi"]),
          "drive", o["driving"]["rate"], "sell", o["selling"]["rate"], "order", o["order"]["rate"],
          "| US carry", r["carrying_us"] and r["carrying_us"]["rate"], "intl", r["carrying_intl"] and r["carrying_intl"]["rate"],
          "| who", r["who"])
