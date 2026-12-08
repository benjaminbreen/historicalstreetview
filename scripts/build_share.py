#!/usr/bin/env python3
"""Build share cards, link-preview pages and app icons.

Social sites, WhatsApp and iMessage read Open Graph tags from the HTML they
fetch and never run JavaScript or see the part of a URL after "#". The site's
deep links are hash routes (#film/..., #findings/...), so every shared link
would unfurl with the same generic card. This script writes a small static
page per film and per finding, each with its own title, description and
image, which then forwards the visitor to the hash route.

Outputs (all regenerated on every run):
  media/share/site.jpg              main card for the home page
  media/share/finding/<id>.jpg      one card per finding
  media/share/film/<film_id>.jpg    one card per film
  film/<film_id>.html               preview page -> /#film/<film_id>
  findings/<id>.html                preview page -> /#findings/<id>
  apple-touch-icon.png, favicon-32.png, favicon.ico,
  media/icons/icon-192.png, icon-512.png, icon-maskable-512.png

Run from the repo root:  python3 scripts/build_share.py
"""
import hashlib
import html
import json
import math
import re
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.sidewalkarchive.com"
SITE = "Sidewalk Archive"
W, H = 1200, 630

BG = (250, 249, 246)
INK = (24, 23, 20)
MUTED = (104, 99, 91)
RULE = (221, 216, 205)
ACCENT = (232, 72, 146)       # logo pink
DARK = (18, 17, 15)
TEAL = (22, 92, 84)

FONT_SERIF = "/System/Library/Fonts/Supplemental/Georgia.ttf"
FONT_SANS = "/System/Library/Fonts/HelveticaNeue.ttc"
FONT_MONO = "/System/Library/Fonts/Menlo.ttc"


def font(path, size, index=0):
    return ImageFont.truetype(path, size, index=index)


# ---------------------------------------------------------------- data

DATA = json.loads((ROOT / "data/dataset.json").read_text())
BOXES = json.loads((ROOT / "data/boxes_corpus.json").read_text())
ROADWAY = json.loads((ROOT / "data/roadway_labels.json").read_text())
FILMS = DATA["films"]
TOTALS = DATA["totals"]

BOX_BY_FRAME = {f["frame_id"]: f for f in BOXES["frames"]}
ROAD_BY_BOX = {(r["frame_id"], r["box_id"]): r for r in ROADWAY}
FRAME_ROWS = []  # (film, frame)
for film in FILMS:
    for fr in film["frames"]:
        if (ROOT / fr["rel_path"]).exists():
            FRAME_ROWS.append((film, fr))


def valid_boxes(frame_id):
    bf = BOX_BY_FRAME.get(frame_id)
    return [b for b in bf["boxes"] if b.get("valid_person")] if bf else []


def place(film):
    city = film.get("city") or ""
    country = film.get("country") or ""
    return city if not country or country in city else f"{city}, {country}"


# ---------------------------------------------------------------- drawing helpers

def cover(img, w, h, focus_y=0.45):
    """Scale and crop to fill w x h."""
    return ImageOps.fit(img.convert("RGB"), (w, h), Image.LANCZOS, centering=(0.5, focus_y))


def draw_boxes(img, frame, crop_box, highlight=None, scale=1.0):
    """Draw box-verified figures on an image already cropped by ImageOps.fit.

    crop_box is (left, top, width, height) of the crop in the original frame's
    normalised coordinates; boxes outside it are clipped.
    """
    boxes = valid_boxes(frame["frame_id"])
    if not boxes:
        return img
    d = ImageDraw.Draw(img, "RGBA")
    W_, H_ = img.size
    cl, ct, cw, ch = crop_box
    for b in boxes:
        x1, y1, x2, y2 = b["box"]
        X1, Y1 = (x1 - cl) / cw * W_, (y1 - ct) / ch * H_
        X2, Y2 = (x2 - cl) / cw * W_, (y2 - ct) / ch * H_
        if X2 < 0 or Y2 < 0 or X1 > W_ or Y1 > H_:
            continue
        hot = highlight is None or b["id"] in highlight
        if hot:
            d.rectangle([X1, Y1, X2, Y2], outline=ACCENT + (255,), width=max(2, round(3 * scale)))
        else:
            d.rectangle([X1, Y1, X2, Y2], outline=(255, 255, 255, 120), width=max(1, round(1.5 * scale)))
    return img


def fit_frame(frame, w, h, highlight=None, focus_y=0.45):
    src = Image.open(ROOT / frame["rel_path"]).convert("RGB")
    sw, sh = src.size
    # Work out the normalised crop that ImageOps.fit will take.
    target = w / h
    if sw / sh > target:
        cw = target * sh / sw
        crop = ((1 - cw) / 2, 0.0, cw, 1.0)
    else:
        ch = sw / target / sh
        crop = (0.0, (1 - ch) * focus_y, 1.0, ch)
    img = cover(src, w, h, focus_y)
    return draw_boxes(img, frame, crop, highlight, scale=w / 600)


def wrap(draw, text, fnt, max_w, max_lines=None):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    if max_lines and len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while draw.textlength(last + "…", font=fnt) > max_w and " " in last:
            last = last.rsplit(" ", 1)[0]
        lines[-1] = last.rstrip(",;:") + "…"
    return lines


def logo(size):
    """Raster the favicon geometry (64-unit viewBox) at the given size."""
    s = 4  # supersample
    S = size * s
    k = S / 64
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    def circ(cx, cy, r, fill=None, outline=None, width=0):
        d.ellipse([(cx - r) * k, (cy - r) * k, (cx + r) * k, (cy + r) * k],
                  fill=fill, outline=outline, width=round(width * k))

    circ(32, 32, 31, fill=(38, 36, 31), outline=(74, 70, 62), width=1.5)
    # Dashed sprocket ring: dash 1.7, gap 2.3 on r=26.6
    ring = (130, 124, 112)
    r = 26.6
    n = round(2 * math.pi * r / 4.0)
    for i in range(n):
        a0 = i * 360 / n
        a1 = a0 + 360 / n * (1.7 / 4.0)
        d.arc([(32 - r - 1.6) * k, (32 - r - 1.6) * k, (32 + r + 1.6) * k, (32 + r + 1.6) * k],
              a0, a1, fill=ring, width=round(3.2 * k))
    circ(32, 32, 22, fill=(47, 44, 39), outline=(77, 72, 63), width=1.2)
    for cx, cy in [(32, 19.5), (43.89, 28.14), (39.35, 42.11), (24.65, 42.11), (20.11, 28.14)]:
        circ(cx, cy, 5.3, fill=(249, 248, 244))
    circ(32, 32, 3.6, fill=ACCENT)
    circ(32, 32, 1.3, fill=(38, 36, 31))
    return im.resize((size, size), Image.LANCZOS)


def save_jpg(img, path, quality=82):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(path, "JPEG", quality=quality, optimize=True, progressive=True)


def version(path):
    return hashlib.md5(path.read_bytes()).hexdigest()[:8]


def caption(img, text, fnt, pad=10):
    d = ImageDraw.Draw(img, "RGBA")
    tw = d.textlength(text, font=fnt)
    h = fnt.size + pad * 2 - 2
    d.rectangle([0, img.height - h, tw + pad * 2 + 4, img.height], fill=(18, 17, 15, 210))
    d.text((pad + 2, img.height - h + pad - 2), text, font=fnt, fill=(245, 243, 238))


def brand_line(d, x, y, text, size=19):
    d.text((x, y), text, font=font(FONT_MONO, size), fill=TEAL)


# ---------------------------------------------------------------- frame picking

def best_frame(lo, hi, score, used_films):
    """Highest-scoring usable frame from a film year in [lo, hi].

    score(film, frame) returns (value, highlight_ids or None).
    """
    best = None
    for film, fr in FRAME_ROWS:
        if not (lo <= film["year"] <= hi) or not fr.get("usable_outdoor_street"):
            continue
        if film["film_id"] in used_films:
            continue
        if re.search(r"cities|various|unknown|multiple", film.get("city") or "", re.I):
            continue
        occasion = BOX_BY_FRAME.get(fr["frame_id"], {}).get("occasion")
        if occasion and occasion != "ordinary":
            continue
        val, hl = score(film, fr)
        if val <= 0:
            continue
        # Prefer frames with box-verified figures to draw, then the score.
        key = (val, len(valid_boxes(fr["frame_id"])))
        if best is None or key > best[0]:
            best = (key, film, fr, hl)
    if best is None:
        raise SystemExit(f"No frame found for {lo}-{hi}")
    used_films.add(best[1]["film_id"])
    return best[1], best[2], best[3]


def field(name):
    return lambda film, fr: (fr.get(name) or 0, None)


def box_rule(pred):
    def score(film, fr):
        ids = {b["id"] for b in valid_boxes(fr["frame_id"]) if pred(fr, b)}
        return len(ids), ids
    return score


def frame_ratio(num, den, min_den=4):
    def score(film, fr):
        n, dn = fr.get(num) or 0, sum(fr.get(x) or 0 for x in den)
        return ((n / dn) * min(dn, 12) if dn >= min_den else 0), None
    return score


def child_rule(name):
    """Frame-level child count, but only where the children are boxed, so the
    card can highlight them."""
    def score(film, fr):
        ids = {b["id"] for b in valid_boxes(fr["frame_id"]) if b.get("sex_age") == "child"}
        return (min(fr.get(name) or 0, len(ids)) * 10 + len(ids) if ids else 0), ids
    return score


def on_road(fr, b):
    r = ROAD_BY_BOX.get((fr["frame_id"], b["id"]))
    return bool(r and r["location"] == "roadway" and r["role"] == "on_foot")


def on_walk(fr, b):
    r = ROAD_BY_BOX.get((fr["frame_id"], b["id"]))
    return bool(r and r["location"] == "sidewalk" and r["role"] == "on_foot")


FINDING_PICKS = {
    # id: [(years, score, label), (years, score, label)]
    "vehicles": [((1896, 1910), field("horse_vehicles"), "horses"),
                 ((1928, 1955), field("automobiles"), "cars")],
    "roadway": [((1896, 1912), box_rule(on_road), "walking in the road"),
                ((1930, 1960), box_rule(on_walk), "on the sidewalk")],
    "gaze": [((1896, 1915), box_rule(lambda fr, b: b.get("gaze") == "direct"), "looking at the camera"),
             ((1950, 1985), box_rule(lambda fr, b: b.get("gaze") == "away"), "looking elsewhere")],
    "finding-social": [((1955, 1965), box_rule(lambda fr, b: b.get("social") == "solo"), "alone"),
                       ((1990, 2005), box_rule(lambda fr, b: b.get("social") == "group"), "together")],
    "hats": [((1900, 1935), box_rule(lambda fr, b: b.get("sex_age") == "man" and b.get("headwear") == "hatted"), "hats"),
             ((1966, 1995), box_rule(lambda fr, b: b.get("sex_age") == "man" and b.get("headwear") == "bareheaded"), "bareheaded")],
    "children": [((1900, 1950), child_rule("children_unaccompanied"), "on their own"),
                 ((1975, 2015), child_rule("children_accompanied"), "with adults")],
    "casualization": [((1950, 1966), box_rule(lambda fr, b: b.get("formality") == "formal"), "suits and dresses"),
                      ((1985, 2015), box_rule(lambda fr, b: b.get("formality") == "casual"), "casual")],
    "women": [((1896, 1915), frame_ratio("men_visible", ["men_visible", "women_visible"]), "mostly men"),
              ((1990, 2020), box_rule(lambda fr, b: b.get("sex_age") == "woman"), "women")],
}


# ---------------------------------------------------------------- cards

def site_card():
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 7], fill=TEAL)
    img.paste(lg := logo(84), (56, 36), lg)
    years = f"{DATA['span'][0]}–{DATA['span'][1]}"
    brand_line(d, 160, 40, f"STREET LIFE ON FILM  ·  {years}", 18)
    d.text((158, 62), SITE, font=font(FONT_SERIF, 58), fill=INK)
    t = TOTALS
    sub = (f"Everyday city life in {t['films_examined']} street films from {t['cities']} cities, "
           f"with every chart linked to its frames.")
    d.text((56, 140), sub, font=font(FONT_SANS, 25), fill=MUTED)
    d.line([56, 186, W - 56, 186], fill=RULE, width=1)

    used = set()
    picks = []
    for lo, hi in [(1895, 1905), (1925, 1945), (1955, 1975), (1990, 2020)]:
        picks.append(best_frame(lo, hi, lambda f, fr: (len(valid_boxes(fr["frame_id"])), None), used))
    tw, th, gap = 260, 262, 16
    x = 56
    cap = font(FONT_MONO, 16)
    for film, fr, _ in picks:
        tile = fit_frame(fr, tw, th)
        img.paste(tile, (x, 204))
        d.rectangle([x, 204, x + tw - 1, 204 + th - 1], outline=RULE)
        d.text((x, 474), f"{film['city']}, {film['year']}", font=cap, fill=INK)
        x += tw + gap
    d.line([56, 512, W - 56, 512], fill=RULE, width=1)

    stats = [(f"{t['films_examined']:,}", "STREET FILMS"),
             (f"{t['cities']}", f"CITIES · {t['countries']} COUNTRIES"),
             (f"{t['box_valid_figures']:,}", "PEDESTRIANS BOXED"),
             (years, "OPEN DATASET")]
    x = 56
    for i, (num, lab) in enumerate(stats):
        d.text((x, 526), num, font=font(FONT_SERIF, 40), fill=ACCENT if i == 2 else INK)
        d.text((x, 578), lab, font=font(FONT_MONO, 15), fill=MUTED)
        x += tw + gap
    out = ROOT / "media/share/site.jpg"
    save_jpg(img, out, 86)
    return out


USED_IN_FINDINGS = set()


def finding_card(fid, title, num):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 7], fill=TEAL)
    img.paste(lg := logo(44), (56, 34), lg)
    brand_line(d, 112, 46, f"SIDEWALK ARCHIVE  ·  FINDING {num:02d}", 19)
    hfont = font(FONT_SERIF, 52)
    lines = wrap(d, title, hfont, W - 112, 2)
    y = 98
    for ln in lines:
        d.text((56, y), ln, font=hfont, fill=INK)
        y += 62
    top = y + 22
    used = USED_IN_FINDINGS
    picks = [best_frame(lo, hi, sc, used) + (lab,) for (lo, hi), sc, lab in FINDING_PICKS[fid]]
    gap = 20
    tw = (W - 112 - gap) // 2
    th = H - 44 - top
    cap = font(FONT_MONO, 18)
    x = 56
    for film, fr, hl, lab in picks:
        tile = fit_frame(fr, tw, th, hl)
        caption(tile, f"{film['city']}, {film['year']}", cap)
        img.paste(tile, (x, top))
        x += tw + gap
    d.text((56, H - 32), "sidewalkarchive.com", font=font(FONT_MONO, 16), fill=MUTED)
    note = "Pink boxes: figures counted for this finding"
    if any(p[2] is not None for p in picks):
        d.text((W - 56 - d.textlength(note, font=font(FONT_MONO, 16)), H - 32), note,
               font=font(FONT_MONO, 16), fill=MUTED)
    out = ROOT / f"media/share/finding/{fid}.jpg"
    save_jpg(img, out)
    return out, picks


def film_card(film):
    usable = [fr for fr in film["frames"] if (ROOT / fr["rel_path"]).exists()]
    if not usable:
        return None
    fr = max(usable, key=lambda f: (bool(f.get("usable_outdoor_street")), len(valid_boxes(f["frame_id"]))))
    img = Image.new("RGB", (W, H), DARK)
    fw = 840
    img.paste(fit_frame(fr, fw, H), (0, 0))
    d = ImageDraw.Draw(img)
    x, pw = fw + 36, W - fw - 64
    img.paste(lg := logo(40), (x, 36), lg)
    d.text((x + 52, 46), "SIDEWALK ARCHIVE", font=font(FONT_MONO, 15), fill=(160, 152, 140))
    d.text((x - 3, 104), str(film["year"]), font=font(FONT_SERIF, 96), fill=(250, 249, 246))
    pl = wrap(d, place(film), font(FONT_SANS, 30), pw, 2)
    y = 222
    for ln in pl:
        d.text((x, y), ln, font=font(FONT_SANS, 30), fill=ACCENT)
        y += 38
    y += 18
    title = re.sub(r"\s*\([^)]*\)\s*$", "", film["title"]) or film["title"]
    tf = font(FONT_SERIF, 25)
    for ln in wrap(d, title, tf, pw, 5):
        d.text((x, y), ln, font=tf, fill=(225, 221, 212))
        y += 34
    n = sum(len(valid_boxes(f["frame_id"])) for f in film["frames"])
    foot = f"{n} figures box-verified" if n else "Archival street footage"
    mf = font(FONT_MONO, 15)
    d.text((x, H - 78), foot, font=mf, fill=(160, 152, 140))
    d.text((x, H - 54), "sidewalkarchive.com", font=mf, fill=(160, 152, 140))
    out = ROOT / f"media/share/film/{film['film_id']}.jpg"
    save_jpg(img, out, 80)
    return out


# ---------------------------------------------------------------- preview pages

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<link rel="canonical" href="{url}" />
<meta property="og:type" content="{og_type}" />
<meta property="og:site_name" content="{site}" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:image" content="{image}" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="{alt}" />
<meta property="og:locale" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{desc}" />
<meta name="twitter:image" content="{image}" />
<meta name="twitter:image:alt" content="{alt}" />
<meta name="theme-color" content="#12110f" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<script>
  (function () {{
    var q = new URLSearchParams(location.search), h = {hash};
    {extra}
    location.replace("/" + h);
  }})();
</script>
<style>body{{background:#12110f;color:#e9e5dc;font:17px/1.5 Georgia,serif;display:grid;place-items:center;min-height:100vh;margin:0}}a{{color:#f472b6}}</style>
</head>
<body>
<p><a href="/{plain_hash}">{link_text}</a></p>
</body>
</html>
"""

FILM_EXTRA = """var f = parseInt(q.get("f"), 10), ov = q.get("ov");
    if (f > 0) h += "/" + f;
    if (f > 0 && /^(figures|hats|social|motion|signs)$/.test(ov || "")) h += "/" + ov;"""


def esc(s):
    return html.escape(s, quote=True)


def clip(s, n=200):
    s = re.sub(r"\s+", " ", s or "").strip()
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0].rstrip(",;:") + "…"


def write_page(path, *, title, desc, url, image, alt, hash_, link_text, og_type="article", extra=""):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(PAGE.format(
        title=esc(title), desc=esc(desc), url=esc(url), image=esc(image), alt=esc(alt),
        site=SITE, og_type=og_type, hash=json.dumps(hash_), plain_hash=esc(hash_),
        extra=extra, link_text=esc(link_text)))


def findings_from_index():
    src = (ROOT / "index.html").read_text()
    out = []
    for m in re.finditer(r'<article class="finding-block" id="([^"]+)">(.*?)</article>', src, re.S):
        fid, body = m.group(1), m.group(2)
        h2 = re.search(r"<h2>(.*?)</h2>", body, re.S)
        cp = re.search(r'<p class="finding-copy">(.*?)</p>', body, re.S)
        text = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
        out.append((fid, text(h2.group(1)), clip(text(cp.group(1)) if cp else "", 220)))
    return out


# ---------------------------------------------------------------- icons

def icons():
    def on_square(size, bg, frac):
        sq = Image.new("RGBA", (size, size), bg)
        lg = logo(round(size * frac))
        o = (size - lg.width) // 2
        sq.paste(lg, (o, o), lg)
        return sq

    on_square(180, (27, 26, 23, 255), 0.86).convert("RGB").save(ROOT / "apple-touch-icon.png", optimize=True)
    (ROOT / "media/icons").mkdir(parents=True, exist_ok=True)
    logo(192).save(ROOT / "media/icons/icon-192.png", optimize=True)
    logo(512).save(ROOT / "media/icons/icon-512.png", optimize=True)
    on_square(512, (27, 26, 23, 255), 0.72).save(ROOT / "media/icons/icon-maskable-512.png", optimize=True)
    logo(32).save(ROOT / "favicon-32.png", optimize=True)
    logo(64).save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])


# ---------------------------------------------------------------- main

def main():
    for d in ["media/share", "film", "findings"]:
        shutil.rmtree(ROOT / d, ignore_errors=True)
    icons()

    site = site_card()
    print("site card", site.relative_to(ROOT), f"{site.stat().st_size // 1024} KB")

    for i, (fid, title, desc) in enumerate(findings_from_index(), 1):
        if fid not in FINDING_PICKS:
            print("  no frame rule for finding", fid, "- skipped")
            continue
        out, picks = finding_card(fid, title, i)
        (f1, _, _, _), (f2, _, _, _) = picks
        alt = f"Two archival street frames: {place(f1)}, {f1['year']}, and {place(f2)}, {f2['year']}."
        write_page(ROOT / f"findings/{fid}.html",
                   title=f"{title} · {SITE}", desc=desc, url=f"{BASE}/findings/{fid}",
                   image=f"{BASE}/{out.relative_to(ROOT)}?v={version(out)}", alt=alt,
                   hash_=f"#findings/{fid}", link_text=f"Read: {title}")
        print(f"finding {i:02d} {fid}: {f1['city']} {f1['year']} / {f2['city']} {f2['year']}")

    n = 0
    for film in FILMS:
        out = film_card(film)
        if not out:
            continue
        fid = film["film_id"]
        name = re.sub(r"\s*\([^)]*\)\s*$", "", film["title"]) or film["title"]
        title = f"{name} ({place(film)}, {film['year']})"
        desc = clip(film.get("film_note") or f"Street footage from {place(film)}, {film['year']}.")
        write_page(ROOT / f"film/{fid}.html",
                   title=f"{title} · {SITE}", desc=desc, url=f"{BASE}/film/{fid}",
                   image=f"{BASE}/{out.relative_to(ROOT)}?v={version(out)}",
                   alt=f"Frame from {name}, {place(film)}, {film['year']}.",
                   hash_=f"#film/{fid}", link_text=f"Watch {title}", og_type="video.other",
                   extra=FILM_EXTRA)
        n += 1
    size = sum(p.stat().st_size for p in (ROOT / "media/share/film").glob("*.jpg"))
    print(f"{n} film cards, {size / 1e6:.1f} MB")
    print(f"site card version: {version(site)}")


if __name__ == "__main__":
    main()
