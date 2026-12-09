#!/usr/bin/env python3
"""Check the hand-typed statistics on the site and in the README against the data.

The site's prose and README are written by hand, while data/dataset.json is
rebuilt by the pipeline. This script keeps the two in step: each claim below
pairs a passage of text with the value it should report. Run it after every
data rebuild (and the pre-commit hook runs it for you):

    python3 scripts/check_numbers.py

It exits with status 1 if any claim no longer matches the data, or if a
passage it looks for has been rewritten and can no longer be found. When you
change a sentence that carries a number, update or add its claim here.

Numbers that app.js fills in at runtime (elements with an id, such as
id="hat-rho") are always current and need no claim.
"""

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "data" / "dataset.json").read_text())
W = json.loads((ROOT / "data" / "wardrobe_catalog.json").read_text())
S = D["summary"]
BG = S["box_grounded"]
CAS = S["casualization"]
T = D["totals"]


# ---------- helpers for reading the data ----------

def series(path):
    node = S
    for key in path.split("."):
        node = node[key]
    return node


def era(path, name):
    """An era's rate, as a percentage."""
    for e in series(path)["eras"]:
        if e["era"] == name:
            return e["rate"] * 100
    raise KeyError(f"{path}: no era {name}")


def eras_between(path, start, end):
    return [e for e in series(path)["eras"] if e["start"] >= start and e["end"] <= end and e["rate"] is not None]


def era_range(path, start, end):
    rates = [e["rate"] * 100 for e in eras_between(path, start, end)]
    return min(rates), max(rates)


def pooled(path, start, end):
    es = eras_between(path, start, end)
    return 100 * sum(e["total_num"] for e in es) / sum(e["total_den"] for e in es)


def coef(reg, term):
    return next(c for c in reg["coefficients"] if c["term"] == term)


def usable_frames():
    for film in D["films"]:
        for fr in film["frames"]:
            if fr.get("usable_outdoor_street"):
                yield film, fr


def child_unacc_everyday(start, end):
    """Children with no adult, everyday (non-parade) films only: as in app.js."""
    num = den = 0
    for film, fr in usable_frames():
        if film["dominant_scene"] == "parade_or_event" or not start <= film["year"] <= end:
            continue
        u = fr.get("children_unaccompanied") or 0
        num += u
        den += u + (fr.get("children_accompanied") or 0)
    return num, den


def child_share_tier(tier, start, end):
    num = den = 0
    for film, fr in usable_frames():
        if film["city_tier"] != tier or not start <= film["year"] <= end:
            continue
        num += fr.get("box_children") or 0
        den += sum(fr.get(k) or 0 for k in ("box_men", "box_women", "box_children"))
    return 100 * num / den


def era_den_total(path):
    return sum(e["total_den"] or 0 for e in series(path)["eras"])


# ---------- the claims ----------
# Each claim: (file, regex, expected). The regex must match the text (HTML tags
# and Markdown markup are stripped first). Expected is either
#   - a list with one value per capture group, compared after parsing the
#     captured number (tolerance: half a unit of the last digit shown, plus a
#     small allowance for rounding), or
#   - a function returning True/False, for worded claims ("two in three").

IDX = "index.html"
RD = "README.md"

CLAIMS = [
    # --- page-wide totals ---
    (IDX, r"in ([\d,]+) usable street frames \((\d+) films; ([\d,]+) verified figures\)", [T["box_frames"], T["box_films"], T["box_valid_figures"]]),

    # --- social life ---
    (IDX, r"about half of the people whose company could be judged were walking alone before 1933",
     lambda: 45 <= pooled("box_grounded.solo_everyday", 1888, 1932) <= 55),
    (IDX, r"The share was (\d+)% in 1933–1954 and about (\d+)% in 1955–1999, then rose to (\d+)%–(\d+)% after 2000",
     [era("box_grounded.solo_everyday", "1933–1954"), pooled("box_grounded.solo_everyday", 1955, 1999), *era_range("box_grounded.solo_everyday", 2000, 2024)]),
    (IDX, r"the dip is too small to rule out chance",
     lambda: coef(BG["regressions"]["solo_1933_1975_trough"], "midcentury_peak")["p_value"] > 0.05),
    (IDX, r"from (\d+)%–(\d+)% of people before 1933 to (\d+)%–(\d+)% in 1933–1999, then fell to (\d+)% in the 2010s",
     [*era_range("box_grounded.lingering_everyday", 1888, 1932), *era_range("box_grounded.lingering_everyday", 1933, 1999), era("box_grounded.lingering_everyday", "2010–2024")]),

    # --- children ---
    (IDX, r"made before 1933, about seven in ten children seen had no adult",
     lambda: 0.65 <= (lambda n, d: n / d)(*child_unacc_everyday(1888, 1932)) <= 0.75),
    (IDX, r"The share fell to (\d+)% in 1933–1954 and to about (\d+)% in 1955–1999",
     [100 * (lambda n, d: n / d)(*child_unacc_everyday(1933, 1954)), 100 * (lambda n, d: n / d)(*child_unacc_everyday(1955, 1999))]),
    (IDX, r"Of the (\d+) children seen in films made after 2000, (\d+) were alone", list(child_unacc_everyday(2000, 2024))[::-1]),
    (IDX, r"They made up (\d+)% of individually boxed pedestrians in 1888–1911, (\d+)%–(\d+)% from 1912 to 1975 and about (\d+)% after 2000",
     [era("box_grounded.children_share", "1888–1911"), *era_range("box_grounded.children_share", 1912, 1975), pooled("box_grounded.children_share", 2000, 2024)]),
    (IDX, r"their share fell from (\d+\.\d)% before 1976 to (\d+\.\d)% afterwards",
     [child_share_tier("metropolis", 1888, 1975), child_share_tier("metropolis", 1976, 2024)]),

    # --- roadway ---
    (IDX, r"before 1912, about four in five people on an ordinary street were walking or standing in the roadway",
     lambda: 75 <= era("roadway.all", "1888–1911") <= 85),
    (IDX, r"In films from 1912 to 1932, a little over half were, and the share stayed near that level through the middle of the century",
     lambda: 50 <= era("roadway.all", "1912–1932") <= 62 and all(40 <= e["rate"] * 100 <= 65 for e in eras_between("roadway.all", 1933, 1975))),
    (IDX, r"tested against (\d+) hand-labelled people in (\d+) frames", [258, 50]),
    (IDX, r"The model put somewhat more people in the roadway than he did in both periods, by a similar margin",
     lambda: all(0 < v["model_share"] - v["human_share"] < 0.25 for v in S["roadway"]["audit"]["eras"].values())
     and abs((lambda a: a["1888–1911"]["model_share"] - a["1888–1911"]["human_share"] - a["1912–1932"]["model_share"] + a["1912–1932"]["human_share"])(S["roadway"]["audit"]["eras"])) < 0.08),
    (IDX, r"The films show the change most sharply in American cities. European films move the same way, less steeply. Films from Asia, the Middle East and Latin America are few before 1933; they point the same way, and the drop is clearest after 1932",
     lambda: (lambda g: g["us_only"]["odds_ratio"] < g["europe_only"]["odds_ratio"] < 1 and g["elsewhere_only"]["odds_ratio"] < 1
              and g["elsewhere_after_1932"]["p_value"] < 0.05 < g["elsewhere_only"]["p_value"])(S["roadway"]["regression_1888_1932"])),

    # --- hats ---
    (IDX, r"about nine in ten men wore hats through 1932", lambda: era_range("hat_all", 1888, 1932)[0] > 85),
    (IDX, r"by 1955–1960 about three in five were bareheaded", lambda: 55 <= 100 - era("hat_all", "1955–1960") <= 65),
    (IDX, r"in 1955–1960, (\d+)% in 2000–2009 and (\d+)% in 2010–2024", [era("hat_all", "2000–2009"), era("hat_all", "2010–2024")]),
    (IDX, r"strictly inside ([\d,]+) individually boxed adult men yields the same curve \((\d+\.\d)% in 1955–1960", [BG["totals"]["men_hat_resolved"], era("box_grounded.hat_all", "1955–1960")]),

    # --- clothing ---
    (IDX, r"about two in five pedestrians still wore suits", lambda: 35 <= era("casualization.formal_all", "1955–1960") <= 45),
    (IDX, r"and about a quarter wore casual clothes", lambda: 20 <= era("casualization.casual_all", "1955–1960") <= 30),
    (IDX, r"did formal dress fall to (\d+)% \(1961–1975\) and then about (\d+)%", [era("casualization.formal_all", "1961–1975"), era("casualization.formal_all", "1976–1999")]),
    (IDX, r"casual clothing rose to about three-quarters", lambda: all(70 <= e["rate"] * 100 <= 85 for e in eras_between("casualization.casual_all", 1976, 2024))),
    (IDX, r"a second blind coding of (\d+) frames agreed on headwear for (\d+)% of people", [116, 89]),
    (IDX, r"across ([\d,]+) frames \(([\d,]+) figures; ([\d,]+) with resolved clothing formality, ([\d,]+) distant or occluded",
     [T["box_frames"], T["box_valid_figures"], W["n_resolved_formality"], T["box_valid_figures"] - W["n_resolved_formality"]]),
    (IDX, r"producing ([\d,]+) visual tags across (\d+) cataloged item types", [W["total_item_tags"], len(W["items"])]),

    # --- camera gaze ---
    (IDX, r"more than a third of foreground passersby looked straight into the lens", lambda: 33.3 < era("gaze_all", "1888–1903") < 50),
    (IDX, r"one in ten waved or tipped their hats", lambda: 8 <= era("ack_all", "1888–1903") <= 12),
    (IDX, r"By the 1930s, urban pedestrians had learned to ignore the camera, settling near one in ten",
     lambda: era("gaze_all", "1920–1932") > 15 and all(e["rate"] * 100 <= 12.5 for e in eras_between("gaze_all", 1933, 2024))),
    (IDX, r"stayed between (\d+)% and (\d+)% from 1933 through 2024", list(era_range("gaze_all", 1933, 2024))),
    (IDX, r"Overt waves and hat-tips dropped from (\d+\.\d)% to near zero after 1932", [era("ack_all", "1888–1903")]),

    # --- vehicles ---
    (IDX, r"nearly eight in ten road vehicles were", lambda: 75 <= era("transit_horse", "1888–1903") < 80),
    (IDX, r"horse-drawn traffic fell from (\d+\.\d)% \(1888–1903\) to (\d+\.\d)% \(1946–1954\)", [era("transit_horse", "1888–1903"), era("transit_horse", "1946–1954")]),
    (IDX, r"Automobile share crossed 50% of road vehicles in (\d+)", [round(S["motor_crossover_year"])]),

    # --- women ---
    (IDX, r"Before 1933, women made up about one in five", lambda: all(17 <= e["rate"] * 100 <= 23 for e in eras_between("box_grounded.female_share", 1888, 1932))),
    (IDX, r"Their share stayed near that level until the mid-1950s, then rose to between a quarter and a third",
     lambda: all(17 <= e["rate"] * 100 <= 23 for e in eras_between("box_grounded.female_share", 1933, 1954))
     and all(22 <= e["rate"] * 100 <= 34 for e in eras_between("box_grounded.female_share", 1955, 1999))),

    # ================= README =================
    (RD, r"back to 1888 across ([\d,]+) box-verified pedestrians", [T["box_valid_figures"]]),
    (RD, r"Solo walking was (\d+\.\d)%–(\d+\.\d)% in 1888–1932, (\d+\.\d)%–(\d+\.\d)% in 1933–1975, (\d+\.\d)% in 1976–1999, (\d+\.\d)% in 2000–2009, and (\d+\.\d)% in 2010–2024",
     [*era_range("box_grounded.solo_all", 1888, 1932), *era_range("box_grounded.solo_all", 1933, 1975),
      era("box_grounded.solo_all", "1976–1999"), era("box_grounded.solo_all", "2000–2009"), era("box_grounded.solo_all", "2010–2024")]),
    (RD, r"1933–1975 OR = (\d\.\d+), p = (0\.\d+); strict 1888–2009 archival-only OR = (\d\.\d+), p = (0\.\d+)",
     [coef(BG["regressions"]["solo_1933_1975_trough"], "midcentury_peak")["odds_ratio"], coef(BG["regressions"]["solo_1933_1975_trough"], "midcentury_peak")["p_value"],
      coef(S["robustness"]["archival_pre2010"]["box_solo_trough"], "midcentury_peak")["odds_ratio"], coef(S["robustness"]["archival_pre2010"]["box_solo_trough"], "midcentury_peak")["p_value"]]),
    (RD, r"Lingering \(\+1\.0s pairs, people on foot\) was (\d+\.\d)%–(\d+\.\d)% in 1933–1975, compared with (\d+\.\d)%–(\d+\.\d)% in 1888–1932, (\d+\.\d)% in 1976–1999, (\d+\.\d)% in 2000–2009 \(plaza/event-heavy\), and (\d+\.\d)% in 2010–2024",
     [*era_range("box_grounded.lingering_all", 1933, 1975), *era_range("box_grounded.lingering_all", 1888, 1932),
      era("box_grounded.lingering_all", "1976–1999"), era("box_grounded.lingering_all", "2000–2009"), era("box_grounded.lingering_all", "2010–2024")]),
    (RD, r"The controlled estimate points the same way and falls below the 5% line: OR = (\d\.\d+), p = (0\.\d+) \(archival-only OR = (\d\.\d+), p = (0\.\d+)\)",
     [coef(BG["regressions"]["lingering_1933_1975_peak"], "midcentury_peak")["odds_ratio"], coef(BG["regressions"]["lingering_1933_1975_peak"], "midcentury_peak")["p_value"],
      coef(S["robustness"]["archival_pre2010"]["box_lingering_peak"], "midcentury_peak")["odds_ratio"], coef(S["robustness"]["archival_pre2010"]["box_lingering_peak"], "midcentury_peak")["p_value"]]),
    (RD, r"\((\d+)% in 1888–1911, (\d+)% in 1912–1932\)\. The share fell to (\d+)% in 1933–1954 and about (\d+)% in 1955–1999, and (\d+) of the (\d+) children",
     [100 * (lambda n, d: n / d)(*child_unacc_everyday(1888, 1911)), 100 * (lambda n, d: n / d)(*child_unacc_everyday(1912, 1932)),
      100 * (lambda n, d: n / d)(*child_unacc_everyday(1933, 1954)), 100 * (lambda n, d: n / d)(*child_unacc_everyday(1955, 1999)),
      *child_unacc_everyday(2000, 2024)]),
    (RD, r"frame-level counts of (\d+) children", [child_unacc_everyday(1888, 2024)[1]]),
    (RD, r"(\d+)% of boxed pedestrians in 1888–1911, (\d+)%–(\d+)% in 1912–1975, (\d+)% in 1976–1999 and about (\d+)% after 2000",
     [era("box_grounded.children_share", "1888–1911"), *era_range("box_grounded.children_share", 1912, 1975),
      era("box_grounded.children_share", "1976–1999"), pooled("box_grounded.children_share", 2000, 2024)]),
    (RD, r"share fell from (\d+\.\d)% before 1976 to (\d+\.\d)% after; once city size is controlled for, the post-1975 drop is not statistically significant \(OR = (\d\.\d+), p = (0\.\d+); strict 1888–2009 archival-only OR = (\d\.\d+), p = (0\.\d+)\)",
     [child_share_tier("metropolis", 1888, 1975), child_share_tier("metropolis", 1976, 2024),
      coef(BG["regressions"]["children_post1975"], "post1975")["odds_ratio"], coef(BG["regressions"]["children_post1975"], "post1975")["p_value"],
      coef(S["robustness"]["archival_pre2010"]["box_children_post1975"], "post1975")["odds_ratio"], coef(S["robustness"]["archival_pre2010"]["box_children_post1975"], "post1975")["p_value"]]),
    (RD, r"headwear stayed near (\d+)%–(\d+)% through 1932", list(era_range("hat_all", 1888, 1932))),
    (RD, r"in 1955–1960 only (\d+\.\d)% of all coded men wore hats \(([\d,]+) men coded across (\d+) films; Spearman ρ = (-0\.\d+)",
     [era("hat_all", "1955–1960"), T["men_hat_coded"], S["hat_all"]["trend"]["n_films"], S["hat_all"]["trend"]["spearman_rho"]]),
    (RD, r"logistic crossover ~(\d{4}\.\d), strict 1888–2009 archival-only ~(\d{4}\.\d)", [S["hat_crossover_year"], S["robustness"]["archival_pre2010"]["hat_crossover_year"]]),
    (RD, r"Counting only ([\d,]+) individually boxed men gives (\d+\.\d)% in 1955–1960 \(post-1954 controlled OR = (\d\.\d+)\)",
     [BG["totals"]["men_hat_resolved"], era("box_grounded.hat_all", "1955–1960"), coef(BG["regressions"]["hat_post1954"], "post1954")["odds_ratio"]]),
    (RD, r"Coding ([\d,]+) verified pedestrians \(([\d,]+) with resolved dress formality across (\d+) films; ([\d,]+) garment, headwear, and accessory tags across (\d+) cataloged",
     [T["box_valid_figures"], CAS["regressions"]["formal_post1975"]["total_obs"], CAS["regressions"]["formal_post1975"]["n_films"], W["total_item_tags"], len(W["items"])]),
    (RD, r"\((\d+\.\d)% suits, coats, and formal dresses vs\. (\d+\.\d)% casual wear\)", [era("casualization.formal_all", "1955–1960"), era("casualization.casual_all", "1955–1960")]),
    (RD, r"collapse to (\d+\.\d)% \(1976–1999\), (\d+\.\d)% \(2000–2009\), and (\d+\.\d)% \(2010–2024; controlled post-1975 OR = (\d\.\d+)",
     [era("casualization.formal_all", "1976–1999"), era("casualization.formal_all", "2000–2009"), era("casualization.formal_all", "2010–2024"),
      coef(CAS["regressions"]["formal_post1975"], "post1975")["odds_ratio"]]),
    (RD, r"to (\d+\.\d)% \(1976–1999\), (\d+\.\d)% \(2000–2009\), and (\d+\.\d)% \(2010–2024; controlled OR = (\d+\.\d)",
     [era("casualization.casual_all", "1976–1999"), era("casualization.casual_all", "2000–2009"), era("casualization.casual_all", "2010–2024"),
      coef(CAS["regressions"]["casual_post1975"], "post1975")["odds_ratio"]]),
    (RD, r"Across ([\d,]+) foreground faces, direct camera gaze dropped from (\d+\.\d)% in 1888–1903 to (\d+\.\d)% in 1920–1932 and (\d+)%–(\d+)% from 1933 onward \(Spearman ρ = (-0\.\d+)",
     [T["visible_faces"], era("gaze_all", "1888–1903"), era("gaze_all", "1920–1932"), *era_range("gaze_all", 1933, 2024), S["gaze_all"]["trend"]["spearman_rho"]]),
    (RD, r"hat-tipping toward the operator fell from (\d+\.\d)%", [era("ack_all", "1888–1903")]),
    (RD, r"Across ([\d,]+) road and rail vehicles, horse-drawn traffic fell from (\d+\.\d)% \(1888–1903\) to (\d+\.\d)% \(1946–1954\)",
     [T["automobiles"] + T["horse_vehicles"] + T["streetcars"], era("transit_horse", "1888–1903"), era("transit_horse", "1946–1954")]),
    (RD, r"crossover ~(\d{4}\.\d) in both full", [S["motor_crossover_year"]]),
    (RD, r"went from ~(\d+)% \(1888–1932\) to ~(\d+)%–(\d+)% \(1933–1999\), (\d+)% \(2000–2009\) and (\d+)% \(2010–2024\)",
     [pooled("box_grounded.female_share", 1888, 1932), *era_range("box_grounded.female_share", 1933, 1999),
      era("box_grounded.female_share", "2000–2009"), era("box_grounded.female_share", "2010–2024")]),
    (RD, r"\((\d[\d,]*) frames total\)", [T["frames_sampled"]]),
    (RD, r"\(([\d,]+) usable street frames across (\d+) reels\)", [T["frames_usable"], T["films_with_usable_street"]]),
    (RD, r"\*?([\d,]+) figure-bearing frames \((\d+) films\)\*? yielded ([\d,]+) person proposals", [T["box_frames"], T["box_films"], BG["n_proposals"]]),
    (RD, r"reject (\d+) non-person false positives", [T["box_rejected_fp"]]),
    (RD, r"yielding ([\d,]+) verified individual pedestrians", [T["box_valid_figures"]]),
    (RD, r"\((\d+\.\d)% usable-frame agreement; hat rate r = (0\.\d+)\)", [100 * D["audit"]["usable_frame_agreement"], D["audit"]["hat_rate"]["pearson_r"]]),
    (RD, r"(\d+) of these frames were usable", [T["hat_frames_targeted"]]),
    (RD, r"1955–1960 hat wearing is (\d+\.\d)% without and (\d+\.\d)% with them, and the crossover year is (\d{4}\.\d) without and (\d{4}\.\d) with",
     [era("robustness.hat_without_targeted.hat_all", "1955–1960"), era("hat_all", "1955–1960"),
      S["robustness"]["hat_without_targeted"]["hat_crossover_year"], S["hat_crossover_year"]]),
    (RD, r"archival-only\*? filtering \((\d+) usable films", [sum(1 for f in D["films"] if f["year"] < 2010 and any(fr["usable_outdoor_street"] for fr in f["frames"]))]),
    (RD, r"spanning (\d+) countries and (\d+) cities", [T["countries"], T["cities"]]),
    (RD, r"built from (\d+) unscripted archival street films across (\d+) cities", [len(D["films"]), T["cities"]]),
]


# ---------- checking ----------

def load_text(name):
    raw = (ROOT / name).read_text()
    if name.endswith(".html"):
        # Keep <meta content="..."> text (descriptions shown in link previews)
        meta = " ".join(re.findall(r'<meta[^>]*content="([^"]*)"', raw))
        raw = re.sub(r"<[^>]+>", " ", raw) + " " + meta
        raw = html.unescape(raw)
    else:
        raw = raw.replace("**", "").replace("`", "").replace("*", "")
    return re.sub(r"\s+", " ", raw)


def to_number(text):
    return float(text.replace(",", ""))


def close_enough(shown_text, actual):
    shown = to_number(shown_text)
    decimals = len(shown_text.split(".")[1]) if "." in shown_text else 0
    tolerance = 0.5 * 10 ** -decimals + 1e-9
    # p-values shown to 2–4 places: allow the usual rounding; counts must match exactly
    return abs(shown - actual) <= tolerance


def main():
    texts = {}
    failures = []
    for name, pattern, expected in CLAIMS:
        text = texts.setdefault(name, load_text(name))
        matches = list(re.finditer(pattern, text))
        if not matches:
            failures.append(f"{name}: passage not found (rewritten?): /{pattern[:90]}/")
            continue
        for m in matches:
            if callable(expected):
                if not expected():
                    failures.append(f"{name}: worded claim no longer fits the data: \"{m.group(0)[:110]}\"")
                continue
            if len(expected) != len(m.groups()):
                failures.append(f"{name}: claim has {len(m.groups())} numbers but {len(expected)} expected values: /{pattern[:70]}/")
                continue
            for shown, actual in zip(m.groups(), expected):
                if not close_enough(shown, actual):
                    shown_val = to_number(shown)
                    hint = f"{actual:,.0f}" if float(actual).is_integer() and "." not in shown else f"{actual:.4g}"
                    failures.append(f"{name}: says {shown} but the data gives {hint}  (in \"{m.group(0)[:100]}\")")
    if failures:
        print(f"{len(failures)} statistic(s) out of step with data/dataset.json:\n")
        for f in failures:
            print("  - " + f)
        print("\nUpdate the text (or the claim in scripts/check_numbers.py if the wording changed).")
        return 1
    print(f"All {len(CLAIMS)} checked statistics match data/dataset.json.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
