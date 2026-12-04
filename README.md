# Sidewalk Archive: Street Life on Film (1888–2024)

**A 137-year visual history of everyday public life, built from 620 unscripted archival street films across 170 cities and 58 countries.**

*Sidewalk Archive* is a zero-build static web application and open dataset that tracks how urban sidewalks changed between Louis Le Prince's October 1888 *Traffic Crossing Leeds Bridge* and 2024. Every chart, count, and regression links directly back to the underlying archival film frames—and for all 1,054 figure-bearing frames (`4,629` individually verified pedestrians, plus `424` dense-crowd foreground heads and `609` pixel-grounded street signs), readers can toggle clickable bounding boxes and blink-compare a second still taken `~1.0s` later to audit every judgment themselves.

---

## Key Findings

1. **Automobiles overtook horses around 1917.**
   Across `2,188` road and rail vehicles, horse-drawn traffic fell from **78.1%** (`1888–1903`) to **0.9%** (`1946–1954`) and **0%** after 1960 (crossover **~1916.8** in both full and `1888–2009` archival-only samples; the latest working horse cart in the corpus appears in 1957 Beijing), tracking historical U.S. Federal Highway Administration motor-vehicle registrations (Table MV-200).

2. **Pedestrians left the roadway in the 1910s and 1920s.**
   Claude Haiku 5.5 placed each boxed pedestrian in the roadway, on the sidewalk or elsewhere, in two independent passes. On everyday streets, about four in five people placed in the roadway or on the sidewalk were in the roadway before 1912, and about half in 1912–1932 (film-clustered logistic regression controlling for city size, camera position and U.S. vs. elsewhere: OR = 0.24, `p = 0.009`). A second two-pass question gave each person a role; people at fixed work in the street (road crews, police on point duty, men unloading a van) and people pulling or pushing a vehicle (rickshaws, handcarts) are left out. The drop is sharpest in American films (OR = 0.10, `p = 0.052`) and smaller in European films (OR = 0.34, `p = 0.097`); neither region alone reaches `p < 0.05`. Films from the rest of the world show little change before 1932 and a sharp drop afterwards (1933–1975 against 1888–1932: OR = 0.11, `p = 0.004`). Peter Norton places the American change in the 1920s. A blind check of 20 frames agreed with the model 76% of the time before 1912 and 90% after, with the model placing somewhat more people in the roadway in both periods. Method and model tests: `pilot/roadway/README.md`.

3. **Pedestrians learned to ignore the camera by the 1930s.**
   Across `3,500` foreground faces, direct camera gaze dropped from **37.3%** in `1888–1903` to **19.2%** in `1920–1932` and **4%–12%** from 1933 onward (`Spearman ρ = -0.368, p < 0.0001`; strict `1888–2009` archival-only `ρ = -0.407, p < 0.0001`). Overt waving and hat-tipping toward the operator fell from **10.0%** to near zero after 1932.

4. **Mid-century streets (1933–1975) were unusually social.**
   A July 2025 MIT *PNAS* study (Salazar-Miranda et al.) compared William H. Whyte's 1980 New York street films to 2010 footage and found that lingering halved and group encounters fell while solo walking held near two-thirds. Extending those same measures back to 1888 across `4,751` box-verified pedestrians (`+1.0s` temporal pairs, with dense queues and crowds separated as `queue_or_ambiguous`) shows that 1980 sat on the trailing edge of a mid-century peak:
   - **Solo walking** dipped to **51.3%–63.5%** in `1933–1975`, compared with **74.8%–80.0%** in `1888–1932`, **53.2%** in `1976–1999`, **59.3%** in `2000–2009`, and **76.7%** in `2010–2024` (controlled film-clustered logistic regression `1933–1975` OR = 0.56, `p = 0.009`; strict `1888–2009` archival-only OR = 0.58, `p = 0.012`).
   - **Lingering (`+1.0s` pairs)** rose in the same `1933–1975` window (**50.7%–57.8%**, compared with **34.4%–37.7%** in `1888–1932`), remained elevated in `1976–1999` (**51.1%**) and `2000–2009` (**74.4%**, plaza/event-heavy), and fell steeply in `2010–2024` (**27.9%**). The controlled estimate is modest but significant: OR = 1.53, `p = 0.023` (archival-only OR = 1.52, `p = 0.028`).

5. **Men took off their hats before 1961 on four continents.**
   Contrary to popular lore blaming John F. Kennedy's bareheaded January 1961 inauguration, outdoor male headwear stayed near **91%–99%** through 1932 before collapsing in the 1950s: in `1955–1960` only **40.6%** of all coded men wore hats (`6,969` men coded across `310` films; Spearman ρ = -0.782, `p < 0.0001`; logistic crossover **~1957.3**, strict `1888–2009` archival-only **~1957.1**). Counting only `2,436` individually boxed men gives **28.7%** in `1955–1960` (post-1954 controlled OR = 0.055).

6. **Fewer children went out alone after the 1950s.**
   On everyday streets (parade and event films left out), about seven in ten children seen in films made before 1933 had no adult with them (**71%** in `1888–1911`, **73%** in `1912–1932`). The share fell to **61%** in `1933–1954` and about **32%** in `1955–1999`, and none of the 10 children seen in films after 2000 was alone (frame-level counts of `397` children; Spearman ρ = -0.37, permutation `p = 0.03` across `34` films). Parades are left out because organised school processions dominate them, and a blind hand check of 37 frames found the coding least reliable there (27 of 34 frames agreed; 6 of the 7 disagreements were children the coding placed with an adult). Samples after 1955 are small. Children also became rarer overall: **16%** of boxed pedestrians in `1888–1911`, **8%–11%** in `1912–1975`, **7%** in `1976–1999` and about **2%** after 2000. Within large cities alone the share fell from **6.6%** before 1976 to **2.2%** after; once city size is controlled for, the post-1975 drop is not statistically significant (OR = 0.60, `p = 0.13`).

7. **The Great Casualization lagged twenty years behind the hat collapse.**
   Coding `4,751` verified pedestrians (`4,066` with resolved dress formality across `378` films; `9,280` garment, headwear, and accessory tags across **42 cataloged item types**) shows a two-stage break: in `1955–1960`, pedestrians still wore formal street dress (**`54.3%`** suits, coats, and formal dresses vs. **`7.3%`** casual wear). Only after the late 1960s and 1970s did formal street attire collapse to **`11.7%`** (`1976–1999`), **`2.8%`** (`2000–2009`), and **`1.3%`** (`2010–2024`; controlled post-1975 `OR = 0.061, p < 0.0001`; strict `1888–2009` archival-only `OR = 0.069`), while casual wear (T-shirts, blue jeans, shorts, hoodies) rose from `0%` (`1888–1919`) to **`65.6%`** (`1976–1999`), **`65.4%`** (`2000–2009`), and **`67.4%`** (`2010–2024`; controlled `OR = 27.1, p < 0.0001`; strict archival-only `OR = 29.1`). Every item—from **110 Bowler Hats** and **25 Top Hats** to **425 T-Shirts** and **154 Blue Jeans**—is browsable in the site's interactive **Wardrobe Catalog**.

8. **Women on camera rose toward parity as 20th-century editing sped up.**
   Women's share of boxed adults on camera rose from **~19%–20%** (`1888–1932`) to **~26%–30%** (`1933–1999`), **38%** (`2000–2009`) and **46%** (`2010–2024`). Over the same period, automated scene-cut detection shows median shot length tightening from **21–33 seconds** in early single-take views to **10–14 seconds** across `1933–1975` before rising again in unedited handheld and walking-tour reels after 1976.

---

## Corpus & Verification Method

### Archival Sources, Coverage & Sensitivity Checks
Dated public-domain pioneer motion pictures, actuality views, newsreels, travelogues, Albert Kahn *Archives de la Planète* films, regional film archives (California Revealed, Chicago Film Archives, City of Vancouver Archives, BAVC, Al Larvick Conservation Fund, EYE Filmmuseum, Global Lives Project), home movies, and camcorder reels were drawn from:
- Wikimedia Commons (including Louis Le Prince 1888, William Friese-Greene 1889–1890, Wordsworth Donisthorpe 1890, Lumière 1895–1897, Robert W. Paul 1896, Peter Elfelt 1897, Mitchell & Kenyon, Albert Kahn *Archives de la Planète* 1919–1927, and Dutch Open Beelden / Polygoon 1930s–1980s)
- Library of Congress (Paper Print & Early Motion Picture collections)
- Internet Archive (Prelinger Archives, Ford Educational Weekly, EYE Filmmuseum, Global Lives Project, California Revealed, BAVC, Al Larvick Conservation Fund, City of Vancouver Archives, and international 8mm/Super 8/VHS/MiniDV reels)
- UK National Archives & BFI public-domain views

The corpus is **majority-international**, spanning **58 countries and 170 cities** (`44.3%` United States, `55.7%` international across Europe, East & South Asia, Latin America, the Middle East, North & Southern Africa, Canada, and Australia). Every 5-year archival window from `1895` through `2009` contains **8–28 usable street reels** (plus `4` pioneer reels in `1888–1894`). Collection has been intentionally paused on new smartphone-era footage (`2010–2024`) out of respect for contemporary living passersby; accordingly, all timeline charts draw a continuous solid archival spline across `1888–2009`, shade `2010–2019` as a sparse privacy pause, and connect `2010–2024` via a dashed reference bridge. Every headline finding is verified inside **Method & Data** under both **strict `1888–2009` archival-only** filtering (`434` usable films, zero `>= 2010` reels) and **equal-weight-per-film** averaging. Fiction films, animations, AI-colorized re-uploads, and staged single-subject vlogs (`2017_shenzhen_alley_walk`) are excluded (remaining visible in the Archive with `0` usable frames for transparency).

### Frame Sampling & Pixel-Grounded `+1.0s` Pipeline
1. **Sampling:** Up to five evenly spaced 800px WebP frames were extracted per reel (`3,081` frames total), skipping black leader and intertitles. Each frame was screened for genuine unscripted outdoor street or public-crowd footage (`1,423` usable street frames across `447` reels).
   - **Targeted hat frames (December 2026 additions):** Evenly spaced frames often miss the moments when people pass close to the camera. For 42 of the 46 films added in December 2026 (mostly 1946–1975), a person detector scanned each film and picked up to five extra moments with large figures in shot, at least 30 seconds apart. `72` of these frames were usable. They are stored separately (`hat_frames` in `dataset.json`) and count toward the hat series only. `summary.robustness.hat_without_targeted` gives the hat series without them: 1955–1960 hat wearing is `36.0%` without and `40.6%` with them, and the crossover year is `1957.5` without and `1957.3` with. In a test on 12 older films coded both ways by the same coder, targeted frames did not push hat rates in a consistent direction (`33%` of 57 men hatted in evenly spaced frames, `38%` of 92 men in targeted frames).
2. **Local Detection:** All `1,423` usable street frames were processed locally with `YOLO11m-pose` (foreground persons + head keypoints) and head-constrained `Grounding DINO-tiny` (hat candidates). `342` empty or distant frames with no resolved foreground figures were skipped; the remaining **`1,081` figure-bearing frames (`391` films)** yielded `4,907` person proposals.
3. **Temporal `+1.0s` Pair Sheets:** For every figure-bearing frame, a companion frame was extracted `~1.0` second later from the source video so lingering vs. moving and paired vs. solo walking are judged from actual movement rather than a single still photograph.
4. **Set-of-Mark Verification:** Numbered 2-panel sheets (`t` and `t+1.0s`) were verified in mixed-era batches to reject `156` non-person false positives (horses, carriages, statues, billboards, mannequins, shadows, reflections, duplicate splits), yielding **`4,751` verified individual pedestrians** (plus `424` dense-crowd foreground heads across `34` torso-occluded crowd scenes and `609` pixel-grounded street signs across `355` frames). Dense queues, parades, and streams where companionship cannot be verified are separated as `queue_or_ambiguous`.

### Model Benchmark & Blind Reliability Audits
Before scaling across all `1,054` frames, four verification architectures were benchmarked against `82` gold boxes across `15` stratified frames:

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

A separate **40-film (`200`-frame)** film-level blind audit covers the frame-wide series (`97.0%` usable-frame agreement; hat rate `r = 0.99`).

---

## Repository Structure

```text
.
├── index.html             # Single-page static app (Findings, Archive, Wardrobe, Compare, Method & Data)
├── style.css              # Editorial paper/darkroom theme, Tufte marginalia, responsive layout
├── app.js                 # Zero-dependency vanilla JS charts, box overlays, blink comparator, citations
├── vercel.json            # Clean URLs and cache headers for Vercel
├── data/
│   ├── boxes.csv             # Flat table of all 4,778 proposals / 4,629 verified pedestrian boxes
│   ├── boxes_corpus.json     # Pixel-exact normalized coordinates + +1.0s, dress & crowd-head labels for 1,054 frames
│   ├── dataset.csv           # Flat frame-level CSV (3,081 rows across 620 films)
│   ├── dataset.json          # Complete corpus, era CIs, robustness checks, regressions, audits
│   ├── signs_boxes.json      # 609 pixel-grounded verified street sign bounding boxes & transcriptions
│   ├── wardrobe_catalog.json # Ranked 42-item clothing & accessory index (9,143 tags, 1-per-film deduplicated)
│   ├── roadway_labels.json   # Where each boxed pedestrian stands (roadway, sidewalk, etc.) their role (on foot, at work, moving a vehicle) and what they carry, two model passes each
│   └── roadway_audit.json    # Blind human labels for 74 pedestrians in 20 frames, 1888–1932
└── media/
    ├── frames/               # 2,856 sampled WebP stills (800px wide)
    ├── frames_t1/            # 1,054 companion +1.0s WebP stills for the blink comparator
    ├── clips/                # 272 looping muted H.264 archival preview clips
    ├── signs_v2/             # 609 cropped WebP street sign stills
    ├── wardrobe/             # 6,134 cropped body & head WebP specimen grabs for the Wardrobe Catalog
    └── og-card.png           # 1200×630 Open Graph / social preview card
```

### Keyboard Shortcuts in the Web App
- `/` — Jump to Archive search
- `1`–`5` — Switch top-level views (`Findings`, `Archive`, `Wardrobe`, `Compare`, `Method & Data`)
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

### Keeping the Statistics in Step with the Data
The findings prose and this README are written by hand, while `data/dataset.json` is rebuilt by the pipeline. After every rebuild, run:
```bash
python3 scripts/check_numbers.py
```
If the rebuild replaced `summary.roadway`, first restore it with `python3 scripts/roadway_summary.py` (needs pandas and statsmodels). `check_numbers.py` compares each hand-typed statistic with the data and lists any that no longer match, or any sentence it can no longer find because it was rewritten. When you add or change a sentence that carries a number, add or update its claim in `scripts/check_numbers.py`. Numbers that `app.js` fills in at runtime are always current and need no claim. To run the check automatically before each commit that touches the data, page or README:
```bash
git config core.hooksPath .githooks
```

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
- Norton, P. D. (2008). *Fighting Traffic: The Dawn of the Motor Age in the American City*. Cambridge, MA: MIT Press.
- McShane, C., & Tarr, J. A. (2007). *The Horse in the City: Living Machines in the Nineteenth Century*. Baltimore: Johns Hopkins University Press.
- U.S. Federal Highway Administration. *Highway Statistics Summary to 1995*, Table MV-200: State Motor-Vehicle Registrations, 1900–1995.
- Cutting, J. E., Brunick, K. L., DeLong, J. E., Iricinschi, C., & Candan, A. (2011). "Quicker, faster, darker: Changes in Hollywood film over 75 years." *i-Perception* 2(6), 569–576. https://doi.org/10.1068/i0441aap
