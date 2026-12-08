#!/usr/bin/env python3
"""Add the roadway summary (summary.roadway) to data/dataset.json.

Reads data/roadway_labels.json (where each boxed pedestrian stands, coded by
Claude Haiku 5.5 in two passes; see pilot/roadway/README.md) and
data/roadway_audit.json (a blind human check). Rerun after every rebuild of
dataset.json. Needs pandas and statsmodels for the regression.

    python3 scripts/roadway_summary.py
"""
import json, random
from collections import defaultdict
from pathlib import Path
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "data/dataset.json").read_text())
rows = json.loads((ROOT / "data/roadway_labels.json").read_text())
audit = json.loads((ROOT / "data/roadway_audit.json").read_text())
films = {f["film_id"]: f for f in D["films"]}
frames = {fr["frame_id"]: fr for f in D["films"] for fr in f["frames"] + (f.get("dense_frames") or [])}
ROAD = {"roadway", "crossing"}
ERAS = [(1888, 1911), (1912, 1932), (1933, 1954), (1955, 1975)]

# Everyday streets only, people placed in the roadway or on the sidewalk, and on
# foot: left out are people at fixed work in the street (road crews, police on
# point duty, men unloading a van) and people pulling or pushing a vehicle
# (rickshaws, handcarts), when both passes say so.
NOT_FOOT = {"fixed_work", "moving_vehicle", "work_or_vehicle"}
placed = [r for r in rows if r["scene"] == "everyday_street" and r["location"] in ROAD | {"sidewalk"}]
use = [r for r in placed if r.get("role") not in NOT_FOOT]
n_workers = sum(1 for r in placed if r.get("role") in ("fixed_work", "work_or_vehicle"))
n_vehicle = sum(1 for r in placed if r.get("role") == "moving_vehicle")

def per_film(sel):
    out = defaultdict(lambda: [0, 0])
    for r in use:
        if sel(r):
            out[r["film_id"]][0] += r["location"] in ROAD
            out[r["film_id"]][1] += 1
    return out

def era_series(sel):
    random.seed(1)
    pf = per_film(sel)
    eras = []
    for lo, hi in ERAS:
        v = [c for f, c in pf.items() if lo <= films[f]["year"] <= hi]
        num, den = sum(a for a, _ in v), sum(b for _, b in v)
        boots = []
        for _ in range(4000):
            s = [random.choice(v) for _ in v]
            d = sum(b for _, b in s)
            if d: boots.append(sum(a for a, _ in s) / d)
        boots.sort()
        eras.append({"era": f"{lo}–{hi}", "start": lo, "end": hi, "n_films": len(v), "total_num": num, "total_den": den,
                     "rate": round(num / den, 4) if den else None,
                     "ci_lo": round(boots[int(0.025 * len(boots))], 4) if boots else None,
                     "ci_hi": round(boots[int(0.975 * len(boots)) - 1], 4) if boots else None})
    return {"eras": eras}

EUROPE = {"UK", "United Kingdom", "France", "Germany", "Netherlands", "Spain", "Italy", "Belgium", "Austria", "Hungary",
          "Sweden", "Norway", "Denmark", "Russia", "USSR", "Greece", "Serbia", "Slovenia", "Estonia", "Czech Republic"}
everyday = lambda r: True
us = lambda r: r["country"] == "USA"
non_us = lambda r: r["country"] != "USA"
europe = lambda r: r["country"] in EUROPE
elsewhere = lambda r: r["country"] != "USA" and r["country"] not in EUROPE

# Film-clustered logistic regression, 1888–1932: roadway vs sidewalk.
df = pd.DataFrame([r for r in use if r["year"] <= 1932])
df["road"] = df.location.isin(ROAD).astype(int)
df["post1911"] = (df.year >= 1912).astype(int)
df["tier"] = df.film_id.map(lambda f: films[f].get("city_tier"))
df["camera"] = df.frame_id.map(lambda f: frames[f].get("camera_setup"))
df["us"] = (df.country == "USA").astype(int)
df["europe"] = df.country.isin(EUROPE).astype(int)

def fit(d, formula):
    d = d.copy(); d["g"] = d.film_id.astype("category").cat.codes
    m = smf.logit(formula, d).fit(disp=0, cov_type="cluster", cov_kwds={"groups": d.g})
    lo, hi = m.conf_int().loc["post1911"]
    return {"n_people": int(len(d)), "n_films": int(d.film_id.nunique()), "odds_ratio": round(float(np.exp(m.params["post1911"])), 3),
            "or_ci_lo": round(float(np.exp(lo)), 3), "or_ci_hi": round(float(np.exp(hi)), 3), "p_value": round(float(m.pvalues["post1911"]), 4)}

reg = {"controlled": fit(df, "road ~ post1911 + C(tier) + C(camera) + us"),
       "us_only": fit(df[df.us == 1], "road ~ post1911"),
       "outside_us": fit(df[df.us == 0], "road ~ post1911"),
       "europe_only": fit(df[df.europe == 1], "road ~ post1911"),
       "elsewhere_only": fit(df[(df.us == 0) & (df.europe == 0)], "road ~ post1911")}

# Outside the US and Europe the change came later: compare 1888–1932 with 1933–1975.
dl = pd.DataFrame([r for r in use if r["year"] <= 1975 and elsewhere(r)])
dl["road"] = dl.location.isin(ROAD).astype(int)
dl["post1911"] = (dl.year >= 1933).astype(int)  # named post1911 so fit() can read it; here it marks 1933–1975
reg["elsewhere_after_1932"] = fit(dl, "road ~ post1911")

# Blind human check.
lab = {(r["frame_id"], r["box_id"]): r["location"] for r in rows}
yr = {r["frame_id"]: r["year"] for r in rows}
aud = {}
for name, lo, hi in [("1888–1911", 1888, 1911), ("1912–1932", 1912, 1932)]:
    dec = agree = 0; share = {"model": [0, 0], "human": [0, 0]}
    for f, b, h in audit["labels"]:
        if not lo <= yr[f] <= hi: continue
        m = lab[(f, b)]
        if h != "unclear" and m != "unclear":
            dec += 1; agree += (h in ROAD) == (m in ROAD)
        for who, v in (("model", m), ("human", h)):
            if v in ROAD | {"sidewalk"}:
                share[who][0] += v in ROAD; share[who][1] += 1
    aud[name] = {"people_compared": dec, "agreement": round(agree / dec, 4),
                 "model_share": round(share["model"][0] / share["model"][1], 4),
                 "human_share": round(share["human"][0] / share["human"][1], 4)}

# The frame each film dot should open: the one with the most people counted.
per_frame = defaultdict(int)
for r in use:
    per_frame[r["frame_id"]] += 1
frame_idx = {fr["frame_id"]: i for f in D["films"] for i, fr in enumerate(f["frames"])}
def best_frame(f):
    cands = [(n, fid) for fid, n in per_frame.items() if fid.rsplit("_f", 1)[0] == f and fid in frame_idx]
    return frame_idx[max(cands)[1]] if cands else 0

region_of = lambda f: "usa" if films[f]["country"] == "USA" else "europe" if films[f]["country"] in EUROPE else "elsewhere"
film_points = [{"film_id": f, "year": films[f]["year"], "road": a, "total": b, "region": region_of(f),
                "frame_idx": best_frame(f)}
               for f, (a, b) in per_film(everyday).items() if films[f]["year"] <= 1975]
D["summary"]["roadway"] = {
    "n_people_coded": len(rows), "n_workers_excluded": n_workers, "n_vehicle_excluded": n_vehicle, "n_frames_coded": len({r["frame_id"] for r in rows}),
    "n_films_everyday": len({r["film_id"] for r in use if r["year"] <= 1975}),
    "all": era_series(everyday), "usa": era_series(us), "outside_usa": era_series(non_us),
    "europe": era_series(europe), "elsewhere": era_series(elsewhere),
    "regression_1888_1932": reg, "audit": {"frames": len({a[0] for a in audit["labels"]}), "people": len(audit["labels"]), "eras": aud},
    "film_points": sorted(film_points, key=lambda p: p["year"]),
}
(ROOT / "data/dataset.json").write_text(json.dumps(D, separators=(",", ":")))
print(json.dumps({k: v for k, v in D["summary"]["roadway"].items() if k != "film_points"}, ensure_ascii=False, indent=1))
