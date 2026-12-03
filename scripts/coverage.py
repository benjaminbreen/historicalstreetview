#!/usr/bin/env python3
"""Show where the corpus is thin, to guide what footage to add next.

    python3 scripts/coverage.py

Prints usable films and hat-coded men by era and world region, then lists the
era series on the site whose 95% intervals are too wide or rest on too few
films. See docs/sourcing-plan.md for the targets and where to look.
"""

import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "data" / "dataset.json").read_text())

# Targets for each era series on the site (see docs/sourcing-plan.md)
MIN_FILMS = 15
MAX_INTERVAL = 25  # percentage points, upper minus lower bound

REGIONS = {
    "Europe": ["Netherlands", "France", "UK", "United Kingdom", "Spain", "Germany", "Russia", "USSR", "Italy", "Hungary",
               "Denmark", "Austria", "Sweden", "Belgium", "Czech Republic", "Slovenia", "Estonia", "Greece", "Norway",
               "Serbia", "Croatia", "Turkey", "Ireland", "Portugal", "Poland", "Finland", "Switzerland"],
    "Asia & Middle East": ["Japan", "India", "China", "Indonesia", "South Korea", "Palestine", "Iraq", "Iran", "Thailand",
                           "Vietnam", "Syria", "Singapore", "Hong Kong", "Lebanon", "Israel", "Philippines"],
    "Latin America & Caribbean": ["Brazil", "Mexico", "Cuba", "Peru", "Aruba", "Chile", "Argentina", "Panama", "Jamaica",
                                  "Haiti", "Colombia"],
    "Africa": ["Algeria", "Morocco", "South Africa", "DR Congo", "Ethiopia", "Egypt"],
    "Canada & Oceania": ["Canada", "Australia", "New Zealand"],
}
COUNTRY_REGION = {c: r for r, cs in REGIONS.items() for c in cs}
REGION_ORDER = ["U.S.", "Europe", "Asia & Middle East", "Latin America & Caribbean", "Africa", "Canada & Oceania", "Unmapped"]
ERAS = [(e["start"], e["end"]) for e in D["summary"]["hat_all"]["eras"]]


def region(film):
    if film["region_group"] == "USA":
        return "U.S."
    return COUNTRY_REGION.get(film["country"], "Unmapped")


def table(title, value):
    print(f"\n{title}")
    print("era".ljust(11) + "".join(r[:12].rjust(13) for r in REGION_ORDER))
    for start, end in ERAS:
        cells = value(start, end)
        print(f"{start}–{end}".ljust(11) + "".join(str(cells.get(r, 0)).rjust(13) for r in REGION_ORDER))


def main():
    films = [f for f in D["films"] if f["usable_frames"] > 0]
    unmapped = sorted({f["country"] for f in films if region(f) == "Unmapped"})

    table("Usable films", lambda a, b: Counter(region(f) for f in films if a <= f["year"] <= b))

    def men(a, b):
        c = defaultdict(int)
        for f in films:
            if not a <= f["year"] <= b:
                continue
            for fr in f["frames"]:
                if fr.get("usable_outdoor_street"):
                    c[region(f)] += (fr.get("men_hatted") or 0) + (fr.get("men_bareheaded") or 0)
        return c

    table("Men coded for hats", men)

    print(f"\nEra series below target (fewer than {MIN_FILMS} films, or a 95% interval wider than {MAX_INTERVAL} points):")
    s = D["summary"]
    series = {
        "Hats, U.S.": s["hat_usa"], "Hats, international": s["hat_intl"], "Hats, all": s["hat_all"],
        "Hats, boxed": s["box_grounded"]["hat_all"], "Walking alone": s["box_grounded"]["solo_all"],
        "Lingering": s["box_grounded"]["lingering_all"], "Camera gaze": s["gaze_all"],
        "Formal dress": s["casualization"]["formal_all"], "Children without an adult": s["children_unacc"],
        "Women's share": s["box_grounded"]["female_share"],
    }
    flagged = 0
    for name, ser in series.items():
        for e in ser["eras"]:
            if e.get("rate") is None:
                continue
            lo, hi = e.get("ci_lo"), e.get("ci_hi")
            width = (hi - lo) * 100 if lo is not None and hi is not None else None
            if e["n_films"] < MIN_FILMS or (width is not None and width > MAX_INTERVAL):
                flagged += 1
                w = f"{lo * 100:.0f}–{hi * 100:.0f}%" if width is not None else "no interval"
                print(f"  {name}, {e['era']}: {e['rate'] * 100:.0f}% [{w}], {e['total_den']} counted in {e['n_films']} films")
    print(f"  ({flagged} era values flagged)")
    if unmapped:
        print(f"\nCountries not yet assigned a region in scripts/coverage.py: {', '.join(unmapped)}")


if __name__ == "__main__":
    main()
