# The Street and the Lens (1896–2024)

**A 129-year visual history of everyday public life, built from 260 unscripted archival street films across 88 cities and 38 countries.**

*The Street and the Lens* is a zero-build static web application and open dataset that tracks how urban sidewalks changed between the invention of cinema in 1896 and 2024. Every chart, count, and regression links directly back to the underlying archival film frames—and for all 471 figure-bearing frames (`1,981` individually verified pedestrians), readers can toggle clickable bounding boxes and blink-compare a second still taken `+1.0s` later to audit every judgment themselves.

---

## Key Findings

1. **Mid-century streets (1933–1975) were a forty-year social anomaly.**
   A July 2025 MIT *PNAS* study (Salazar-Miranda et al.) compared William H. Whyte's 1980 New York street films to 2010 footage and found that lingering halved and group encounters fell while solo walking held near two-thirds. Extending those same measures back to 1896 across `1,981` box-verified pedestrians (`+1.0s` temporal pairs, with dense queues and crowds separated as `queue_or_ambiguous`) shows that 1980 sat on the trailing edge of a mid-century peak:
   - **Solo walking** dipped to **43%–64%** in `1933–1975` (`51%–65%` on everyday non-parade streets), compared with **67%–90%** in `1896–1932`, **67.8%** in `1978–1999` (matching Whyte's 1980 baseline), and **77%–80%** in `2000–2024` (controlled film-clustered logistic regression `1933–1975` OR = 0.32, `p = 0.0024`; `1950–1975` OR = 0.28, `p = 0.0011`).
   - **Lingering (`+1.0s` pairs)** rose **2.2×** in the exact same `1933–1975` window (**57%–62%**, controlled OR = 2.24, `p = 0.0052`, unconfounded by parades `p = 0.91`, handheld cameras `p = 0.89`, or region `p = 0.29`) compared with **37%–39%** in `1896–1932`, remained elevated on `1978–1999` sidewalks (**53.8%** across 19 camcorder and 16mm reels), and then fell steeply in the 21st century (**41.7%** in `2000–2011`, **27.7%** in `2012–2024`).
   - **Children on city streets** fell from **14.9%** of boxed pedestrians (`1896–1911`) and **9.2%–10.0%** (`1912–1975`) to **1.3%** in `1978–1999` and **0.0%–1.7%** in `2000–2024` (and fell more than fivefold inside large metropolises alone, from `6.8%` to `1.2%`).

2. **Men took off their hats before 1961 on four continents.**
   Contrary to popular lore blaming John F. Kennedy's bareheaded January 1961 inauguration, outdoor male headwear stayed above **90%** through 1932 before collapsing in the 1950s: in `1955–1960` only **26.6%** of adult men in the full corpus (**23.7%** among `1,064` individually boxed adult men) wore hats (Spearman ρ = -0.791 full / -0.757 boxed, `p < 0.0001`; post-1954 controlled OR = 0.055, with no significant U.S. vs. international gap, `p = 0.84`).

3. **Pedestrians learned to ignore the camera by the 1920s.**
   Across `1,793` foreground faces, direct camera gaze dropped from **39.5%** in `1896–1903` to **18.8%** in `1920–1932` and stayed between 9% and 14% through 2024 (Spearman ρ = -0.25, `p = 0.023`). Overt waving and hat-tipping toward the operator fell from **14.0%** to near zero after 1932.

4. **Automobiles overtook horses around 1918.**
   Across `1,242` road and rail vehicles, horse-drawn traffic fell from **69.2%** (`1896–1903`) to **0.5%** (`1946–1954`) and **0%** after 1960 (the latest working horse cart in the corpus appears in 1957 Beijing), tracking historical U.S. Federal Highway Administration motor-vehicle registrations (Table MV-200).

5. **Women on camera rose toward parity as 20th-century editing sped up.**
   Women's share of boxed adults on camera rose from **17%–19%** (`1896–1932`) to **27%–29%** (`1933–1999`) and **48%–49%** (`2000–2024`). Over the same period, automated scene-cut detection shows median shot length tightening from **25–50 seconds** in single-take early views to **9–14 seconds** across `1933–1975` before rising again in unedited handheld and walking-tour reels after 1978.

---

## Corpus & Verification Method

### Archival Sources & Scope
Dated public-domain actuality, newsreel, travelogue, home-movie, and public-access camcorder reels were drawn from:
- Library of Congress (Paper Print & Early Motion Picture collections)
- Internet Archive (Prelinger Archives, Open Beelden / Polygoon, amateur Super 8 & VHS collections)
- UK National Archives & BFI / Mitchell & Kenyon public-domain views
- Wikimedia Commons

The corpus spans **38 countries and 88 cities** (`50.5%` United States, `49.5%` international across Europe, East & South Asia, Latin America, the Middle East, North & Southern Africa, Canada, and Australia). Fiction films, animations, and modern colorizations were excluded, and new collection has been intentionally limited to 20th-century archival reels (`1896–1999`) rather than expanding scrutiny of contemporary living passersby. Three misdated compilations (`1948_moscow_leningrad`, `1959_nyc_august`, `2018_nyc_streets`) remain visible in the Archive with `0` usable frames for transparency.

### Frame Sampling & Pixel-Grounded `+1.0s` Pipeline
1. **Sampling:** Five evenly spaced 800px WebP frames were extracted per reel (`1,300` frames total), skipping black leader and intertitles. Each frame was screened for genuine unscripted outdoor street or public-crowd footage (`668` usable street frames across `196` reels).
2. **Local Detection:** All `668` usable street frames were processed locally with `YOLO11m-pose` (foreground persons + head keypoints) and head-constrained `Grounding DINO-tiny` (hat candidates). `197` empty or distant frames with no resolved foreground figures were skipped; the remaining **`471` figure-bearing frames (`165` films)** yielded `2,027` person proposals.
3. **Temporal `+1.0s` Pair Sheets:** For every figure-bearing frame, a companion frame was extracted exactly `1.0` second later from the source video so lingering vs. moving and paired vs. solo walking are judged from actual movement rather than a single still photograph.
4. **Set-of-Mark Verification:** Numbered 2-panel sheets (`t` and `t+1.0s`) were verified in mixed-era batches to reject `46` non-person false positives (horses, mannequins, shadows, reflections, duplicate splits), yielding **`1,981` verified individual pedestrians**. Dense queues, parades, and streams where companionship cannot be verified are separated as `queue_or_ambiguous`.

### Model Benchmark & Blind Reliability Audits
Before scaling across all `471` frames, four verification architectures were benchmarked against `82` gold boxes across `15` stratified frames:

| Verifier (`82` gold boxes) | Valid Person | Headwear (>1940) | `1s` Motion | Social 3-Way |
| :--- | :---: | :---: | :---: | :---: |
| Local `SigLIP-base` + tracker | — | 24% | 77% | — |
| Local `Qwen2.5-VL-7B-4bit` (MLX) | 96% | 66% | 76% | 30% |
| `Flash Lite` (2-frame SoM) | 100% | 69% | 76% | 35% |
| **`Flash` (2-frame SoM, deployed)** | **100%** | **100%** | **89%** | **79%** |

Independent blind re-verification across **29 frames (`155` boxes, `1896–2023`)** achieved:
- **Valid person:** `100.0%` (`155/155`)
- **Box headwear:** `98.3%` (`n = 118` resolved)
- **Sex / age group:** `97.4%` (`n = 116` resolved)
- **`+1.0s` motion (lingering vs. moving):** `95.1%` (`n = 142` resolved)
- **Social 3-way (`solo` / `group` / `queue_or_ambiguous`):** `89.5%` (`n = 153`)

A separate **40-film (`200`-frame)** film-level blind audit covers the frame-wide series (`96.5%` usable-frame agreement; hat rate `r = 0.96`).

---

## Repository Structure

```text
.
├── index.html             # Single-page static app (Findings, Archive, Compare, Method & Data)
├── style.css              # Editorial paper/darkroom theme, Tufte marginalia, responsive layout
├── app.js                 # Zero-dependency vanilla JS charts, box overlays, blink comparator, citations
├── vercel.json            # Clean URLs and cache headers for Vercel
├── data/
│   ├── boxes.csv          # Flat table of all 2,027 proposals / 1,981 verified pedestrian boxes
│   ├── boxes_corpus.json  # Pixel-exact normalized coordinates + +1.0s labels for 471 frames
│   ├── dataset.csv        # Flat frame-level CSV (1,300 rows across 260 films)
│   └── dataset.json       # Complete corpus, era CIs, regressions, audits, and map aggregates
└── media/
    ├── frames/            # 1,300 sampled WebP stills (800px wide)
    ├── frames_t1/         # 471 companion +1.0s WebP stills for the blink comparator
    ├── clips/             # 107 looping muted H.264 archival preview clips
    └── signs/             # Magnified WebP crops of historical background signage
```

### Keyboard Shortcuts in the Web App
- `/` — Jump to Archive search
- `1`–`4` — Switch top-level views (`Findings`, `Archive`, `Compare`, `Method & Data`)
- `←` / `→` or `1`–`5` — Step between frames inside the Film Inspector
- `[` / `]` — Step to previous / next film in the current filter
- `B` — Toggle purple figure boxes and pink hat boxes
- `T` — Blink between frame `t` and `t+1.0s` (with ghost boxes marking original `t` positions)
- `Z` — Toggle 2× zoom loupe
- `Space` — Toggle video preview clip

---

## Local Preview & Deployment

No build step, bundler, or backend is required.

### Run Locally
```bash
python3 -m http.server 8081 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8081/`.

### Deploy to Vercel
Import this repository in Vercel with:
- **Framework Preset:** `Other`
- **Build Command:** *(none)*
- **Output Directory:** `.`

---

## Selected References

- Salazar-Miranda, A., Fan, Z., Baick, M., Hampton, K. N., Duarte, F., Loo, B. P. Y., Glaeser, E., & Ratti, C. (2025). "Exploring the social life of urban spaces through AI." *PNAS* 122(30), e2424662122. https://doi.org/10.1073/pnas.2424662122
- Whyte, W. H. (1980). *The Social Life of Small Urban Spaces*. Washington, D.C.: Conservation Foundation.
- Crane, D. (2000). *Fashion and Its Social Agendas: Class, Gender, and Identity in Clothing*. Chicago: University of Chicago Press.
- Steinberg, N. (2004). *Hatless Jack: The President, the Fedora, and the Death of the Hat*. New York: Plume.
- Gunning, T. (1986). "The Cinema of Attraction: Early Film, Its Spectator and the Avant-Garde." *Wide Angle* 8(3–4), 63–70.
- Toulmin, V. (2006). *Electric Edwardians: The Films of Mitchell and Kenyon*. London: British Film Institute.
- McShane, C., & Tarr, J. A. (2007). *The Horse in the City: Living Machines in the Nineteenth Century*. Baltimore: Johns Hopkins University Press.
- U.S. Federal Highway Administration. *Highway Statistics Summary to 1995*, Table MV-200: State Motor-Vehicle Registrations, 1900–1995.
- Cutting, J. E., Brunick, K. L., DeLong, J. E., Iricinschi, C., & Candan, A. (2011). "Quicker, faster, darker: Changes in Hollywood film over 75 years." *i-Perception* 2(6), 569–576. https://doi.org/10.1068/i0441aap
