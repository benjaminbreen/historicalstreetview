#!/usr/bin/env python3
"""Build data/colors.json and media/color/ before-and-after frames for the Color page.

Reads the colour pass in the pipeline folder (colour/): the clothing pixels of every measurable person in
the colour films (pixels/*.npz, cut with pose keypoints), the per-person measures (measures.json) and the
film-stock correction (c3_correct_measure.correction, set from each film's background only).

Main measure: a person counts as wearing clearly coloured clothing when the median chroma of their upper
body, after the film's correction, is at least T times the 75th percentile of the film's background
chroma (T from relative.json, calibrated on unfaded digital films). Being relative to the film's own
background, this cancels the saturation that faded stock loses. Shares come with 95% intervals from
resampling films within an era (2,000 draws); the early/late test permutes the period label across films.

Run with the pipeline's .venv_cv python (numpy, cv2, PIL):
  .venv_cv/bin/python /Users/benbreen/Code/street-and-lens/scripts/build_colors.py
"""
import collections
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
PIPE = Path("/Users/benbreen/Code/Historical Mysteries/early-av-wide-net-2026-11-24/street_and_lens_pipeline")
COL = PIPE / "colour"
sys.path.insert(0, str(COL))
from c3_correct_measure import to_lin, to_srgb, lab, correction, PIX  # noqa: E402

OUT_MEDIA = SITE / "media/color"
rng = np.random.default_rng(1935)

ERAS = [(1935, 1949), (1950, 1959), (1960, 1969), (1970, 1979), (1980, 1989), (1990, 1999), (2000, 2009), (2010, 2024)]
EVENTS = {"parade_or_procession", "celebration_or_festival", "ceremony_or_official_visit", "protest_or_strike"}
NAME_RGB = {"black": "#1c1c1c", "grey": "#8a8a8a", "white": "#ececec", "red": "#c0392b", "pink": "#e59bb5",
            "orange": "#e08a2c", "brown": "#7a5a3a", "yellow": "#e3c440", "green": "#3f8f4f", "blue": "#3567b0",
            "purple": "#7b4f9d"}


def era_of(y):
    return next((f"{a}–{b}" for a, b in ERAS if a <= y <= b), None)


films = {f["film_id"]: f for f in json.loads((SITE / "data/dataset.json").read_text())["films"]}
frame_num = {fr["frame_id"]: fr["frame_num"] for f in films.values() for fr in f.get("frames", [])}
corpus = json.loads((SITE / "data/boxes_corpus.json").read_text())["frames"]
corpus = list(corpus.values()) if isinstance(corpus, dict) else corpus
CF = {f["frame_id"]: f for f in corpus}
BOX = {(f["frame_id"], b["id"]): b for f in corpus for b in f["boxes"]}
T = json.loads((COL / "relative.json").read_text())["T"]
fade = json.loads((COL / "relative.json").read_text())["fade_test"]
fade_names = json.loads((COL / "fade_test.json").read_text())
frames_col = json.loads((COL / "frames_colour.json").read_text())
meas = [m for m in json.loads((COL / "measures.json").read_text()) if "upper" in m]


def medC(lin):
    L = lab(lin)
    return float(np.median(np.hypot(L[:, 1], L[:, 2])))


def bgC(lin):
    keep = (lin.max(1) < 0.9) & (lin.max(1) > 0.01)
    L = lab(lin[keep] if keep.sum() > 500 else lin)
    return float(np.percentile(np.hypot(L[:, 1], L[:, 2]), 75))


def cast(lin):
    """Mean a*, b* of a film's background: how far its stock leans from neutral."""
    keep = (lin.max(1) < 0.9) & (lin.max(1) > 0.01)
    L = lab(lin[keep] if keep.sum() > 500 else lin)
    return float(np.mean(L[:, 1])), float(np.mean(L[:, 2]))


# ---- per film: correction, background chroma, cast before and after ----
film_info = {}
for film in sorted({m["film_id"] for m in meas}):
    allf = [f for f, r in frames_col.items() if r["film_id"] == film and (PIX / f"{f}.npz").exists()]
    bg = to_lin(np.concatenate([np.load(PIX / f"{f}.npz")["bg"] for f in allf]))
    apply, _ = correction(bg)
    bal = apply(bg, exposure=False)
    film_info[film] = {"apply": apply, "bgC": bgC(bal), "cast_raw": cast(bg), "cast_bal": cast(bal)}

# ---- people ----
people = []
for m in meas:
    if era_of(m["year"]) is None:
        continue
    fi = film_info[m["film_id"]]
    c = medC(fi["apply"](to_lin(np.load(PIX / f"{m['frame_id']}.npz")[f"u{m['box_id']}"]), exposure=False))
    rel = c / max(fi["bgC"], 1e-3)
    b = BOX.get((m["frame_id"], m["box_id"]), {})
    fr = CF.get(m["frame_id"], {})
    film = films[m["film_id"]]
    u = m["upper"]["balanced"]
    people.append({
        "film": m["film_id"], "fid": m["frame_id"], "bid": m["box_id"], "fn": frame_num.get(m["frame_id"]),
        "year": m["year"], "era": era_of(m["year"]), "city": film["city"], "country": film["country"],
        "occasion": fr.get("occasion") or "unclear", "sex": b.get("sex_age") or "unclear",
        "rgb": "#%02x%02x%02x" % tuple(u["rgb"]), "raw": "#%02x%02x%02x" % tuple(m["upper"]["raw"]["rgb"]),
        "L": u["L"], "C": u["C"], "h": u["hue"], "name": u["name"],
        "rel": round(rel, 2), "colourful": bool(rel >= T), "raw_colourful": bool(m["upper"]["raw"]["C"] >= 20),
        "crop": b.get("body_crop"), "note": b.get("note") or "",
    })
print(len(people), "people in", len({p["film"] for p in people}), "films")


# ---- shares with film-level uncertainty ----
def share_ci(rows, pred, draws=2000):
    byf = collections.defaultdict(lambda: [0, 0])
    for r in rows:
        byf[r["film"]][0] += pred(r)
        byf[r["film"]][1] += 1
    t = np.array(list(byf.values()), dtype=float).reshape(-1, 2)
    if not len(t):
        return None
    est = t[:, 0].sum() / t[:, 1].sum()
    idx = rng.integers(0, len(t), (draws, len(t)))
    boots = t[idx, 0].sum(1) / t[idx, 1].sum(1)
    lo, hi = np.percentile(boots, [2.5, 97.5])
    fw = float(np.mean(t[:, 0] / t[:, 1]))
    return {"share": round(est, 3), "lo": round(lo, 3), "hi": round(hi, 3), "fw": round(fw, 3),
            "n": int(t[:, 1].sum()), "k": int(t[:, 0].sum()), "films": len(t)}


def early_late(rows, pred, early=(1935, 1959), late=(1980, 2024), draws=10000):
    byf = collections.defaultdict(lambda: [0, 0, None])
    for r in rows:
        if early[0] <= r["year"] <= early[1]:
            g = 0
        elif late[0] <= r["year"] <= late[1]:
            g = 1
        else:
            continue
        byf[r["film"]][0] += pred(r)
        byf[r["film"]][1] += 1
        byf[r["film"]][2] = g
    t = np.array(list(byf.values()), dtype=float)
    m = t[:, 2] == 1
    sh = lambda k, n, mm: (k[~mm].sum() / n[~mm].sum(), k[mm].sum() / n[mm].sum())
    a, b = sh(t[:, 0], t[:, 1], m)
    e, l = np.where(~m)[0], np.where(m)[0]
    ratios = []
    for _ in range(2000):
        ie, il = rng.choice(e, len(e)), rng.choice(l, len(l))
        ratios.append((t[il, 0].sum() / t[il, 1].sum()) / max(t[ie, 0].sum() / t[ie, 1].sum(), 1e-9))
    lo, hi = np.percentile(ratios, [2.5, 97.5])
    obs = b - a
    hits = 0
    for _ in range(draws):
        mm = rng.permutation(m)
        x, y = sh(t[:, 0], t[:, 1], mm)
        hits += abs(y - x) >= abs(obs) - 1e-12
    return {"early": round(a, 3), "late": round(b, 3), "ratio": round(b / a, 2), "lo": round(lo, 2), "hi": round(hi, 2),
            "p": round((hits + 1) / (draws + 1), 4), "early_films": int((~m).sum()), "late_films": int(m.sum())}


col = lambda r: r["colourful"]
ordinary = [p for p in people if p["occasion"] == "ordinary"]
women = [p for p in people if p["sex"] in ("woman", "girl")]
men = [p for p in people if p["sex"] in ("man", "boy")]
eras = []
for a, b in ERAS:
    e = f"{a}–{b}"
    rows = [p for p in people if p["era"] == e]
    names = collections.Counter(p["name"] for p in rows)
    eras.append({
        "era": e, "start": a, "end": b, "mid": (a + b) / 2,
        "all": share_ci(rows, col), "ordinary": share_ci([p for p in rows if p["occasion"] == "ordinary"], col),
        "raw": share_ci(rows, lambda r: r["raw_colourful"]),
        "women": share_ci([p for p in rows if p in women], col) if len([p for p in rows if p in women]) >= 15 else None,
        "men": share_ci([p for p in rows if p in men], col) if len([p for p in rows if p in men]) >= 15 else None,
        "names": {k: round(v / len(rows), 3) for k, v in names.most_common()},
        "bgC": round(float(np.median([film_info[f]["bgC"] for f in {p["film"] for p in rows}])), 1),
    })
    s = eras[-1]
    print(e, s["all"], "| ord", s["ordinary"] and s["ordinary"]["share"], "| raw", s["raw"]["share"],
          "| w", s["women"] and s["women"]["share"], "m", s["men"] and s["men"]["share"])

tests = {
    "all": early_late(people, col),
    "ordinary": early_late(ordinary, col),
    "women": early_late(women, col),
    "men": early_late(men, col),
    "raw": early_late(people, lambda r: r["raw_colourful"]),
}
for k, v in tests.items():
    print(k, v)

# ---- before-and-after frames, chosen by hand from the films whose correction removed the most cast ----
OUT_MEDIA.mkdir(parents=True, exist_ok=True)
PAIR_FILMS = ["1954_baghdad_iraq", "1957_moscow_this_is_russia_r1", "1957_tokyo_votek", "1964_mexico_pueblito_hm",
              "1984_berlin_hubbard", "1987_paris_super8"]
pairs = []
for film in PAIR_FILMS:
    fids = [p["fid"] for p in people if p["film"] == film and (SITE / "media/frames" / f"{p['fid']}.webp").exists()]
    fid = collections.Counter(fids).most_common(1)[0][0]
    dst = OUT_MEDIA / f"{fid}_corrected.webp"
    if not dst.exists():
        im = np.asarray(Image.open(SITE / "media/frames" / f"{fid}.webp").convert("RGB"))
        lin = to_lin(im.reshape(-1, 3))
        cor = film_info[film]["apply"](lin, exposure=False)
        # leave letterbox bars and near-black edges as they were (display only; measures never use them)
        w = np.clip((lin.max(1, keepdims=True) - 0.004) / 0.03, 0, 1)
        out = (to_srgb(lin * (1 - w) + cor * w) * 255).round().astype(np.uint8).reshape(im.shape)
        Image.fromarray(out).save(dst, "WEBP", quality=82, method=6)
    fi = film_info[film]
    pairs.append({"film": film, "fid": fid, "fn": frame_num.get(fid), "year": films[film]["year"],
                  "city": films[film]["city"], "title": films[film]["title"],
                  "raw": f"media/frames/{fid}.webp", "corrected": f"media/color/{fid}_corrected.webp",
                  "cast_raw": round(float(np.hypot(*fi["cast_raw"])), 1), "cast_bal": round(float(np.hypot(*fi["cast_bal"])), 1)})

casts = {"raw": float(np.median([np.hypot(*v["cast_raw"]) for v in film_info.values()])),
         "bal": float(np.median([np.hypot(*v["cast_bal"]) for v in film_info.values()]))}

people.sort(key=lambda p: (p["year"], p["film"], p["fn"] or 0, p["bid"]))
out = {
    "generated_by": "scripts/build_colors.py",
    "people": len(people), "films": len({p["film"] for p in people}),
    "colour_films": sum(1 for f in json.loads((COL / "films_colour.json").read_text()).values() if f["colour"]),
    "T": round(T, 2), "eras": eras, "tests": tests, "pairs": pairs,
    "cast_median": {k: round(v, 1) for k, v in casts.items()},
    "fade": [{"name": k, "original": v["share_original"], "abs": v["share_corrected_abs"], "rel": v["share_corrected_rel"],
              "agree": v["agreement_rel"], "name_faded": fade_names[k]["faded"]["name"],
              "name_corrected": fade_names[k]["corrected"]["name"]} for k, v in fade.items()],
    "name_rgb": NAME_RGB,
    "film_meta": {f: [films[f]["year"], films[f]["city"], films[f]["country"]] for f in sorted({p["film"] for p in people})},
    "fields": ["film", "fid", "bid", "rgb", "raw", "name", "colourful", "occasion", "sex", "L"],
    "list": [[p["film"], p["fid"], p["bid"], p["rgb"][1:], p["raw"][1:], p["name"], int(p["colourful"]),
              "o" if p["occasion"] == "ordinary" else ("e" if p["occasion"] in EVENTS else "u"),
              {"man": "m", "boy": "m", "woman": "w", "girl": "w"}.get(p["sex"], "u"), round(p["L"])] for p in people],
}
(SITE / "data/colors.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
print(json.dumps({k: out[k] for k in ("people", "films", "colour_films", "T", "cast_median")}))
