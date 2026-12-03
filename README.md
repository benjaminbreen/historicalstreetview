# Sidewalk Archive: Street Life on Film (1888–2024)

**A 137-year visual history of everyday public life, built from 574 unscripted archival street films across 158 cities and 58 countries.**

*Sidewalk Archive* is a zero-build static web application and open dataset that tracks how urban sidewalks changed between Louis Le Prince's October 1888 *Traffic Crossing Leeds Bridge* and 2024. Every chart, count, and regression links directly back to the underlying archival film frames—and for all 1,054 figure-bearing frames (`4,629` individually verified pedestrians, plus `424` dense-crowd foreground heads and `609` pixel-grounded street signs), readers can toggle clickable bounding boxes and blink-compare a second still taken `~1.0s` later to audit every judgment themselves.

---

## Key Findings

1. **Mid-century streets (1933–1975) were a forty-year social anomaly.**
   A July 2025 MIT *PNAS* study (Salazar-Miranda et al.) compared William H. Whyte's 1980 New York street films to 2010 footage and found that lingering halved and group encounters fell while solo walking held near two-thirds. Extending those same measures back to 1888 across `4,136` box-verified pedestrians (`+1.0s` temporal pairs, with dense queues and crowds separated as `queue_or_ambiguous`) shows that 1980 sat on the trailing edge of a mid-century peak:
   - **Solo walking** dipped to **45.4%–59.4%** in `1933–1975`, compared with **71.4%–79.9%** in `1888–1932`, **53.2%** in `1976–1999`, **58.9%** in `2000–2009`, and **76.7%** in `2010–2024` (controlled film-clustered logistic regression `1933–1975` OR = 0.50, `p = 0.0044`; strict `1888–2009` archival-only OR = 0.51, `p = 0.0061`).
   - **Lingering (`+1.0s` pairs)** rose in the exact same `1933–1975` window (**50.0%–58.2%**, controlled OR = 1.51, `p = 0.062`; strict `1888–2009` archival-only OR = 1.50) compared with **35.1%–37.1%** in `1888–1932`, remained elevated on `1976–1999` (**51.1%**) and `2000–2009` (**72.1%**, plaza/event-heavy) sidewalks, and fell steeply in `2010–2024` (**27.9%**).

2. **Children stopped going out alone after the 1950s.**
   In films from `1912–1954`, about half the children seen on city streets (**55%** and **53%**) had no adult with them. The share fell to **16%** in `1955–1975` and **11%** in `1976–1999`, and none of the 10 children seen in films after 2000 was alone (frame-level counts of `740` children; Spearman ρ = -0.33, `p = 0.0025` across `84` films). Samples after 1955 are small. Children also became rarer overall: **16%** of boxed pedestrians in `1888–1911`, **8%–10%** in `1912–1975`, **7%** in `1976–1999` and about **2%** after 2000. Within large cities alone the share fell from **6.8%** before 1976 to **2.2%** after; once city size is controlled for, the post-1975 drop is not statistically significant (OR = 0.59, `p = 0.12`).

3. **Men took off their hats before 1961 on four continents.**
   Contrary to popular lore blaming John F. Kennedy's bareheaded January 1961 inauguration, outdoor male headwear stayed near **92%–99%** through 1932 before collapsing in the 1950s: in `1955–1960` only **26.5%** of all coded men (`5,891` men coded across `244` films; Spearman ρ = -0.778, `p < 0.0001`; logistic crossover **~1957.4**, strict `1888–2009` archival-only **~1957.2**; post-1954 controlled OR = 0.051) wore hats.

4. **The Great Casualization lagged twenty years behind the hat collapse.**
   Coding all `4,136` verified pedestrians (`3,587` with resolved dress formality across `303` films; `8,261` garment, headwear, and accessory tags across **42 cataloged item types**) reveals a sharp two-stage break: in `1955–1960`, bareheaded pedestrians still wore formal street dress (**`61.5%`** suits, coats, and formal dresses vs. **`9.0%`** casual wear). Only after the late 1960s and 1970s did formal street attire collapse to **`11.7%`** (`1976–1999`, `61` films), **`3.0%`** (`2000–2009`, `18` films), and **`1.3%`** (`2010–2024`; controlled post-1975 `OR = 0.053, p < 0.0001`; strict `1888–2009` archival-only `OR = 0.061`), while casual wear (T-shirts, blue jeans, shorts, hoodies) surged from `0%` (`1888–1919`) to **`65.6%`** (`1976–1999`), **`64.2%`** (`2000–2009`), and **`67.4%`** (`2010–2024`; controlled `OR = 32.1, p < 0.0001`; strict `1888–2009` archival-only `OR = 29.7`). Every item—from **109 Bowler Hats** and **24 Top Hats** to **415 T-Shirts** and **147 Blue Jeans**—is browsable in the site's interactive **Wardrobe Catalog** (`5,498` cropped specimen stills defaulting to one top crop per distinct film, with 12-specimen hover flipbooks and an optional toggle to view all crops).

5. **Pedestrians learned to ignore the camera by the 1920s.**
   Across `3,085` foreground faces, direct camera gaze dropped from **37.3%** in `1888–1903` to **20.3%** in `1920–1932` and stayed low through 2024 (`Spearman ρ = -0.382, p < 0.0001`; strict `1888–2009` archival-only `ρ = -0.412, p < 0.0001`). Overt waving and hat-tipping toward the operator fell to near zero after 1932.

6. **Automobiles overtook horses around 1917.**
   Across `2,014` road and rail vehicles, horse-drawn traffic fell from **78.1%** (`1888–1903`) to **1.0%** (`1946–1954`) and **0%** after 1960 (crossover **~1917.3** in both full and `1888–2009` archival-only samples; the latest working horse cart in the corpus appears in 1957 Beijing), tracking historical U.S. Federal Highway Administration motor-vehicle registrations (Table MV-200).

7. **Women on camera rose toward parity as 20th-century editing sped up.**
   Women's share of boxed adults on camera rose from **~20%–22%** (`1888–1932`) to **~27%–31%** (`1933–1999`) and **~48%–49%** (`2000–2024`). Over the same period, automated scene-cut detection shows median shot length tightening from **20–50 seconds** in single-take early views to **9–14 seconds** across `1933–1975` before rising again in unedited handheld and walking-tour reels after 1976.

---

## Corpus & Verification Method

### Archival Sources, Coverage & Sensitivity Checks
Dated public-domain pioneer motion pictures, actuality views, newsreels, travelogues, Albert Kahn *Archives de la Planète* films, regional film archives (California Revealed, Chicago Film Archives, City of Vancouver Archives, BAVC, Al Larvick Conservation Fund, EYE Filmmuseum, Global Lives Project), home movies, and camcorder reels were drawn from:
- Wikimedia Commons (including Louis Le Prince 1888, William Friese-Greene 1889–1890, Wordsworth Donisthorpe 1890, Lumière 1895–1897, Robert W. Paul 1896, Peter Elfelt 1897, Mitchell & Kenyon, Albert Kahn *Archives de la Planète* 1919–1927, and Dutch Open Beelden / Polygoon 1930s–1980s)
- Library of Congress (Paper Print & Early Motion Picture collections)
- Internet Archive (Prelinger Archives, Ford Educational Weekly, EYE Filmmuseum, Global Lives Project, California Revealed, BAVC, Al Larvick Conservation Fund, City of Vancouver Archives, and international 8mm/Super 8/VHS/MiniDV reels)
- UK National Archives & BFI public-domain views

The corpus is **majority-international**, spanning **58 countries and 158 cities** (`43.6%` United States, `56.4%` international across Europe, East & South Asia, Latin America, the Middle East, North & Southern Africa, Canada, and Australia). Every 5-year archival window from `1895` through `2009` contains **8–28 usable street reels** (plus `4` pioneer reels in `1888–1894`). Collection has been intentionally paused on new smartphone-era footage (`2010–2024`) out of respect for contemporary living passersby; accordingly, all timeline charts draw a continuous solid archival spline across `1888–2009`, shade `2010–2019` as a sparse privacy pause, and connect `2010–2024` via a dashed reference bridge. Every headline finding is verified inside **Method & Data** under both **strict `1888–2009` archival-only** filtering (`411` usable films, zero `>= 2010` reels) and **equal-weight-per-film** averaging. Fiction films, animations, AI-colorized re-uploads, and staged single-subject vlogs (`2017_shenzhen_alley_walk`) are excluded (remaining visible in the Archive with `0` usable frames for transparency).

### Frame Sampling & Pixel-Grounded `+1.0s` Pipeline
1. **Sampling:** Up to five evenly spaced 800px WebP frames were extracted per reel (`2,301` frames total), skipping black leader and intertitles. Each frame was screened for genuine unscripted outdoor street or public-crowd footage (`1,242` usable street frames across `355` reels).
3. **Local Detection:** All `1,242` usable street frames were processed locally with `YOLO11m-pose` (foreground persons + head keypoints) and head-constrained `Grounding DINO-tiny` (hat candidates). `312` empty or distant frames with no resolved foreground figures were skipped; the remaining **`930` figure-bearing frames (`309` films)** yielded `4,276` person proposals.
4. **Temporal `+1.0s` Pair Sheets:** For every figure-bearing frame, a companion frame was extracted `~1.0` second later from the source video so lingering vs. moving and paired vs. solo walking are judged from actual movement rather than a single still photograph.
5. **Set-of-Mark Verification:** Numbered 2-panel sheets (`t` and `t+1.0s`) were verified in mixed-era batches to reject `140` non-person false positives (horses, carriages, statues, billboards, mannequins, shadows, reflections, duplicate splits), yielding **`4,136` verified individual pedestrians** (plus `424` dense-crowd foreground heads across `34` torso-occluded crowd scenes and `579` pixel-grounded street signs across `335` frames). Dense queues, parades, and streams where companionship cannot be verified are separated as `queue_or_ambiguous`.

### Model Benchmark & Blind Reliability Audits
Before scaling across all `930` frames, four verification architectures were benchmarked against `82` gold boxes across `15` stratified frames:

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
├── index.html             # Single-page static app (Findings, Archive, Wardrobe, Compare, Method & Data)
├── style.css              # Editorial paper/darkroom theme, Tufte marginalia, responsive layout
├── app.js                 # Zero-dependency vanilla JS charts, box overlays, blink comparator, citations
├── vercel.json            # Clean URLs and cache headers for Vercel
├── data/
│   ├── boxes.csv             # Flat table of all 4,778 proposals / 4,629 verified pedestrian boxes
│   ├── boxes_corpus.json     # Pixel-exact normalized coordinates + +1.0s, dress & crowd-head labels for 1,054 frames
│   ├── dataset.csv           # Flat frame-level CSV (2,856 rows across 574 films)
│   ├── dataset.json          # Complete corpus, era CIs, robustness checks, regressions, audits
│   ├── signs_boxes.json      # 609 pixel-grounded verified street sign bounding boxes & transcriptions
│   └── wardrobe_catalog.json # Ranked 42-item clothing & accessory index (9,143 tags, 1-per-film deduplicated)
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
