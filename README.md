# Sidewalk Archive: Street Life on Film (1888–2024)

**A 137-year visual history of everyday public life, built from 802 unscripted archival street films across 203 cities and 62 countries.**

*Sidewalk Archive* is a zero-build static web application and open dataset that tracks how urban sidewalks changed between Louis Le Prince's October 1888 *Traffic Crossing Leeds Bridge* and 2024. Every chart, count, and regression links directly back to the underlying archival film frames—and for all 1,714 figure-bearing frames (`8,121` individually verified pedestrians, plus `424` dense-crowd foreground heads and `1,171` legible street signs), readers can toggle clickable bounding boxes and blink-compare a second still taken `~1.0s` later to audit every judgment themselves.

---

## Key Findings

1. **Automobiles overtook horses around 1917.**
   Across `2,467` road and rail vehicles, horse-drawn traffic fell from **78.1%** (`1888–1903`) to **1.1%** (`1946–1954`) and **0%** after 1960 (crossover **~1916.8** in both full and `1888–2009` archival-only samples; the latest working horse cart in the corpus appears in 1957 Beijing), tracking historical U.S. Federal Highway Administration motor-vehicle registrations (Table MV-200).

2. **Pedestrians left the roadway in the 1910s and 1920s.**
   Claude Haiku 5.5 placed each boxed pedestrian in the roadway, on the sidewalk or elsewhere, in two independent passes; the 331 people added in wave 13 and the 168 added in wave 14 were placed the same way by Claude Opus 5.5 subagents, and the 1,374 people in the wave 14 dense frames and the 1,497 people in wave 15 by Claude Haiku 5.5 subagents. On everyday streets, about four in five people placed in the roadway or on the sidewalk were in the roadway before 1912, and a little over half in 1912–1932 (film-clustered logistic regression controlling for city size, camera position and U.S. vs. elsewhere: OR = 0.27, `p = 0.007`). A second two-pass question gave each person a role; people at fixed work in the street (road crews, police on point duty, men unloading a van) and people pulling or pushing a vehicle (rickshaws, handcarts) are left out. The drop is sharpest in American films (OR = 0.11, `p = 0.048`) and smaller in European films (OR = 0.40, `p = 0.14`). Films from the rest of the world are few before 1933 (21 films); they also fall before 1932 (OR = 0.16, `p = 0.076`) and fall when 1933–1975 is compared with 1888–1932 (OR = 0.35, `p = 0.040`). The dense frames raise the 1912–1932 share from 52% to 58% but leave the main estimate much the same (OR = 0.25, `p = 0.007` without them). Peter Norton places the American change in the 1920s. A blind check of 20 frames agreed with the model 76% of the time before 1912 and 90% after, with the model placing somewhat more people in the roadway in both periods. Method and model tests: `pilot/roadway/README.md`.

3. **Pedestrians learned to ignore the camera by the 1930s.**
   Across `4,413` foreground faces, direct camera gaze dropped from **37.3%** in `1888–1903` to **17.2%** in `1920–1932` and **4%–12%** from 1933 onward (`Spearman ρ = -0.357, p < 0.0001`; strict `1888–2009` archival-only `ρ = -0.385, p < 0.0001`). Overt waving and hat-tipping toward the operator fell from **10.0%** to near zero after 1932.

4. **Walking alone dipped from 1955 to 1999, but the evidence is weak.**
   A July 2025 MIT *PNAS* study (Salazar-Miranda et al.) compared William H. Whyte's 1980 New York street films to 2010 footage and found that lingering halved and group encounters fell while solo walking held near two-thirds. Extending those measures back to 1888 across `8,121` box-verified pedestrians (`+1.0s` temporal pairs; dense queues and crowds separated as `queue_or_ambiguous`, and people riding or in vehicles as `not_on_foot`) gives a weaker version of that pattern:
   - **Solo walking** was **37.4%–48.1%** in `1888–1932`, **29.8%–31.0%** in `1933–1975`, **28.9%** in `1976–1999`, **44.0%** in `2000–2009`, and **59.8%** in `2010–2024`. On everyday streets (frames coded as an ordinary occasion) the dip is shallower, and the controlled film-clustered logistic regression finds no clear mid-century difference (`1933–1975` OR = 0.84, `p = 0.21`; strict `1888–2009` archival-only OR = 0.86, `p = 0.28`). With the earlier Flash labels this regression gave OR = 0.62, `p = 0.024`; most of that difference comes from Flash calling people alone who were with others.
   - **Lingering (`+1.0s` pairs, people on foot)** was **53.9%–54.0%** in `1933–1975`, compared with **41.3%–42.9%** in `1888–1932`, **48.4%** in `1976–1999`, **65.7%** in `2000–2009` (plaza/event-heavy), and **27.5%** in `2010–2024`. The controlled estimate points the same way and falls below the 5% line: OR = 1.40, `p = 0.019` (archival-only OR = 1.40, `p = 0.020`); without the dense frames added in December 2026 it is OR = 1.35, `p = 0.073`. Movement is the least reliable label (see below).

5. **Men took off their hats before 1961 on four continents.**
   Contrary to popular lore blaming John F. Kennedy's bareheaded January 1961 inauguration, outdoor male headwear stayed near **88%–96%** through 1932 before collapsing in the 1950s: in `1955–1960` only **40.7%** of all coded men wore hats (`9,201` men coded across `429` films; Spearman ρ = -0.753, `p < 0.0001`; logistic crossover **~1955.9**, strict `1888–2009` archival-only **~1955.8**). Counting only `3,879` individually boxed men gives **32.2%** in `1955–1960` (post-1954 controlled OR = 0.085).

6. **Fewer children went out alone after the 1950s.**
   On everyday streets (parade and event films left out), about seven in ten children seen in films made before 1933 had no adult with them (**72%** in `1888–1911`, **72%** in `1912–1932`). The share fell to **61%** in `1933–1954` and about **35%** in `1955–1999`, and 2 of the 12 children seen in films after 2000 were alone (frame-level counts of `457` children; Spearman ρ = -0.37, permutation `p = 0.03` across `34` films). Parades are left out because organised school processions dominate them, and a blind hand check of 37 frames found the coding least reliable there (27 of 34 frames agreed; 6 of the 7 disagreements were children the coding placed with an adult). Samples after 1955 are small. Children also became rarer overall: **16%** of boxed pedestrians in `1888–1911`, **7%–8%** in `1912–1975`, **7%** in `1976–1999` and about **2%** after 2000. Within large cities alone the share fell from **7.7%** before 1976 to **2.5%** after; once city size is controlled for, the post-1975 drop is not statistically significant (OR = 0.71, `p = 0.210`; strict 1888–2009 archival-only OR = 0.77, `p = 0.329`); without the dense frames added in December 2026 it is OR = 0.60, `p = 0.081`.

7. **Suits and dresses outlasted hats by about a decade.**
   Coding `8,121` verified pedestrians (`4,257` with resolved dress formality across `473` films; `11,609` garment, headwear, and accessory tags across **42 cataloged item types**) shows two stages. Formality has its own `uniform` value, and uniforms are left out of the formal and casual shares. In `1955–1960`, after most men had stopped wearing hats, many pedestrians still wore formal street dress (**`37.8%`** suits, coats, and formal dresses vs. **`25.0%`** casual wear). Only after the late 1960s did formal street attire fall to **`18.9%`** (`1961–1975`), then collapse to **`7.8%`** (`1976–1999`), **`5.6%`** (`2000–2009`), and **`0.9%`** (`2010–2024`; controlled post-1975 `OR = 0.089, p < 0.0001`; strict `1888–2009` archival-only `OR = 0.102`), while casual wear rose to **`78.3%`** (`1976–1999`), **`73.7%`** (`2000–2009`), and **`82.4%`** (`2010–2024`; controlled `OR = 11.3, p < 0.0001`). About a third of people are too distant or blurred for their clothing to be judged and are coded `unclear`. Every item is browsable in the site's interactive **Wardrobe Catalog**.

8. **Women on camera rose toward parity as 20th-century editing sped up.**
   Women's share of boxed adults on camera went from **~20%** (`1888–1932`) to **~18%–29%** (`1933–1999`), **29%** (`2000–2009`) and **44%** (`2010–2024`). Over the same period, automated scene-cut detection shows median shot length tightening from **21–33 seconds** in early single-take views to **10–14 seconds** across `1933–1975` before rising again in unedited handheld and walking-tour reels after 1976.

---

## Corpus & Verification Method

### Archival Sources, Coverage & Sensitivity Checks
Dated public-domain pioneer motion pictures, actuality views, newsreels, travelogues, Albert Kahn *Archives de la Planète* films, regional film archives (California Revealed, Chicago Film Archives, City of Vancouver Archives, BAVC, Al Larvick Conservation Fund, EYE Filmmuseum, Global Lives Project), home movies, and camcorder reels were drawn from:
- Wikimedia Commons (including Louis Le Prince 1888, William Friese-Greene 1889–1890, Wordsworth Donisthorpe 1890, Lumière 1895–1897, Robert W. Paul 1896, Peter Elfelt 1897, Mitchell & Kenyon, Albert Kahn *Archives de la Planète* 1919–1927, and Dutch Open Beelden / Polygoon 1930s–1980s)
- Library of Congress (Paper Print & Early Motion Picture collections)
- Internet Archive (Prelinger Archives, Ford Educational Weekly, EYE Filmmuseum, Global Lives Project, California Revealed, BAVC, Al Larvick Conservation Fund, City of Vancouver Archives, and international 8mm/Super 8/VHS/MiniDV reels)
- UK National Archives & BFI public-domain views

The corpus is **majority-international**, spanning **62 countries and 203 cities** (`44.3%` United States, `55.7%` international across Europe, East & South Asia, Latin America, the Middle East, North & Southern Africa, Canada, and Australia). Every 5-year archival window from `1895` through `2009` contains **8–28 usable street reels** (plus `4` pioneer reels in `1888–1894`). Collection has been intentionally paused on new smartphone-era footage (`2010–2024`) out of respect for contemporary living passersby; accordingly, all timeline charts draw a continuous solid archival spline across `1888–2009`, shade `2010–2019` as a sparse privacy pause, and connect `2010–2024` via a dashed reference bridge. Every headline finding is verified inside **Method & Data** under both **strict `1888–2009` archival-only** filtering (`574` usable films, zero `>= 2010` reels) and **equal-weight-per-film** averaging. Fiction films, animations, AI-colorized re-uploads, and staged single-subject vlogs (`2017_shenzhen_alley_walk`) are excluded (remaining visible in the Archive with `0` usable frames for transparency).

### Frame Sampling & Pixel-Grounded `+1.0s` Pipeline
1. **Sampling:** Up to five evenly spaced 800px WebP frames were extracted per reel (`3,989` frames total), skipping black leader and intertitles. Each frame was screened for genuine unscripted outdoor street or public-crowd footage (`1,729` usable street frames across `587` reels). Street interviews, where the film crew stops and questions people, are excluded like talking heads: people stopped by the camera look at it and stand still.
   - **Targeted hat frames (December 2026 additions):** Evenly spaced frames often miss the moments when people pass close to the camera. For 42 of the 46 films added in wave 12 (mostly 1946–1975) 61 of the 74 in wave 13 and 46 of the 49 in wave 14, a person detector scanned each film and picked up to five extra moments with large figures in shot, at least 30 seconds apart. `383` of these frames were usable. They are stored separately (`hat_frames` in `dataset.json`) and count toward the hat series only. `summary.robustness.hat_without_targeted` gives the hat series without them: 1955–1960 hat wearing is `35.7%` without and `40.7%` with them, and the crossover year is `1956.2` without and `1955.9` with. In a test on 12 older films coded both ways by the same coder, targeted frames did not push hat rates in a consistent direction (`33%` of 57 men hatted in evenly spaced frames, `38%` of 92 men in targeted frames).
   - **Wave 13 (December 2026):** 74 films chosen to compare like with like (see `docs/sourcing-plan.md`). Their stills, `+1.0s` frames and preview clips were taken straight from the Internet Archive and Wikimedia Commons streams instead of downloaded copies. Frame screening, box checks, clothing, signs and roadway labels for these films were coded by Claude Opus 5.5 subagents in Claude Code, with the same instructions earlier waves used (`codebook_w12.md`); earlier waves were coded by Flash. The person and clothing labels for all waves were later replaced by the blind recode described below. One film (Moscow, 1908) could not be read because Commons limited the requests, and nine frames from two Commons films have no `+1.0s` frame, so their movement is coded unclear.
   - **Wave 14 (December 2026):** 49 films from 1915 to 2005 (33 cities in 19 countries), chosen because they show many people at close range (see `docs/wave14-shortlist.md`). Stills and `+1.0s` frames were taken from the Internet Archive streams, as in wave 13. Frame screening, the blind person and clothing recode, signs and roadway labels were coded by Claude Opus 5.5 subagents with the same instructions as wave 13. 74 of 243 frames were usable street footage, from 39 films, and they added 168 boxed pedestrians. Many of these films are 1536px scans in which the edges of the next and previous film frames show above and below the picture; the detector boxed people in those strips, and the coders marked them invalid. One frame of a 2000 documentary (Broad Street, Philadelphia) shows an archival photograph and is excluded. A test of denser sampling (one frame per shot with people in it, instead of five evenly spaced frames) is described in `docs/wave14-shortlist.md`; it was not used for this wave.
   - **Wave 15 (December 2026):** 59 Universal Newsreel films from 1945 to 1967 (26 cities in 14 countries), held by the U.S. National Archives, which received the newsreel's copyright from MCA/Universal (see `docs/wave15-shortlist.md`). Most are unedited outtakes, copied from videotape, and many carry a burned-in running timecode; the coders were told to ignore it. Where the catalogue does not name a city, the film is placed at the city its description points to; `docs/wave15-shortlist.md` lists these. Stills and `+1.0s` frames come from the archive's MP4 files, with black side bars cropped. Frame screening, the blind person and clothing recode and signs were coded by Claude Opus 5.5 subagents and roadway labels by Claude Haiku 5.5 subagents. 130 of 295 frames were usable street footage, from 53 films, and they added 518 boxed pedestrians, plus 979 in the dense frames.
2. **Local Detection:** All usable street frames were processed locally with `YOLO11m-pose` (foreground persons + head keypoints) and head-constrained `Grounding DINO-tiny` (hat candidates). `342` empty or distant frames with no resolved foreground figures were skipped; the remaining **`1,714` figure-bearing frames (`535` films)** yielded `8,419` person proposals.
3. **Temporal `+1.0s` Pair Sheets:** For every figure-bearing frame, a companion frame was extracted `~1.0` second later from the source video so lingering vs. moving and paired vs. solo walking are judged from actual movement rather than a single still photograph.
4. **Set-of-Mark Verification:** Numbered 2-panel sheets (`t` and `t+1.0s`) were verified in random batches, without the film's title, year or place, to reject `298` non-person false positives (horses, carriages, statues, billboards, mannequins, shadows, reflections, duplicate splits), yielding **`8,121` verified individual pedestrians** (plus `424` dense-crowd foreground heads across `34` torso-occluded crowd scenes). Dense queues, parades, and streams where companionship cannot be verified are separated as `queue_or_ambiguous`.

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

### Blind recode (December 2026)
Every boxed person (5,242 boxes in 1,163 frames) was recoded by Claude Opus 5.5 subagents in Claude Code, replacing the person and clothing labels made earlier (mostly by Gemini Flash). The coding sheets carried anonymous codes and no film title, year or place; the key is kept apart from the coders. New rulings (`codebook_w12.md`): `uniform` is its own formality value, `not_on_foot` its own social value, a worn or cheap suit counts as formal, and occasion is coded from the form of the event. New fields: travel, activity, contact, load, smoking, and per-frame occasion and conflict. Contact, load and smoking are mostly `unclear` and are useful only for finding examples. The `verifier` field in `boxes_corpus.json` and the merge script (`recode/merge.py` in the pipeline folder) record this; six duplicate boxes the coders flagged were set invalid at the merge.

A random tenth of the frames (116) was coded a second time by separate runs. Agreement between the two passes: valid person 560/568; among people both called valid, sex and age 92%, headwear 89%, movement 86%, companionship 83%, dress formality 83%, occasion 110/116 frames. In a check of 20 people chosen at random and labelled by the site's author without seeing either model, the recode matched on companionship for 17 of 19, dress formality 12 of 19 and movement 8 of 19; the earlier Flash labels matched 15, 8 and 11. Both models often call movement where a person cannot judge it.

**Street signs (December 2026).** Claude Opus 5.5 subagents read the signs in all 1,525 usable frames, blind to film, city and year (pipeline folder `signs/`, built into the site by `step54_signs_from_opus.py`). For each sign they recorded the text (with `…` for unread letters), how legible it was, the script, a category, its position and a box. They marked 3,240 signs in 859 frames and read at least part of 1,171 in 476 frames, replacing the earlier Gemini Flash readings and the Grounding DINO sign boxes. Opus found 492 of Flash's 626 readings and 639 that Flash had missed. A second pass over 152 frames found 214 of the first pass's 256 signs, and 60 of its 80 readings matched.

Before wave 13, Claude Opus 5.5 recoded the same human reference set blind (35 boxes in 11 frames, 14 signs) to compare it with Flash. Share of labels matching the human labels, Flash then Opus: valid person 91% and 91%; headwear 78% and 82%; sex and age 83% and 86%; movement 90% and 82%; companionship 86% and 71%; dress formality 43% and 88%; sign text 81% and 78%; frame screening 100% and 73%. The samples are small (4 to 35 labels each), so the two are best read as about equally accurate. Opus was stricter in frame screening: the three frames it rejected were an empty snowy street, a drill on a lawn and a man at a window. On roadway location, an Opus subagent matched the 111-person hand-labelled test set as often as Haiku (93% and 95% on whether a person is in the roadway). On 30 frames from 1888–1954 relabelled by Opus, the two models put people on the same side of the curb 89% of the time, but Opus put fewer of them in the roadway (51% against 62% of 47 people).

**Dense frames (December 2026).** For the 49 wave 14 films, a second pass scanned each whole film (YOLO11m-pose every 2 s, ffmpeg scene cuts, the busiest moment per shot, at least 30 s apart, at most 40 per film) and cropped film-strip scans between the sprocket holes. It chose 506 frames from 47 films. Claude Haiku 5.5 screened them (251 usable), Claude Sonnet 5.5 recoded the 1,468 proposed boxes blind (1,374 people), Claude Opus 5.5 read the signs (346) and Claude Haiku 5.5 coded roadway location and role in two passes, all as Claude Code subagents. Dense frames have `"sampling": "dense"` and frame numbers from 101. They are used only in the per-person box series and regressions, never in frame-level counts, and `robustness.box_without_dense` in `dataset.json` repeats those results without them. Details: `docs/wave14-shortlist.md`.

Wave 15 added dense frames in the same way: 224 chosen from its 59 films, 136 usable after screening by Claude Haiku 5.5, with 981 proposed boxes recoded blind by Claude Sonnet 5.5. With both waves' dense frames (383 frames from 93 films), one test near p = 0.05 moves across it: the mid-century lingering peak (p = 0.019 with dense frames, 0.073 without). Fewer children after 1975 is not significant either way (0.21 with, 0.081 without).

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
│   ├── signs_boxes.json      # 3,240 street signs with boxes, 1,171 of them transcribed (Opus sign pass)
│   ├── wardrobe_catalog.json # Ranked 42-item clothing & accessory index (9,143 tags, 1-per-film deduplicated)
│   ├── roadway_labels.json   # Where each boxed pedestrian stands (roadway, sidewalk, etc.) their role (on foot, at work, moving a vehicle) and what they carry, two model passes each
│   └── roadway_audit.json    # Blind human labels for 74 pedestrians in 20 frames, 1888–1932
└── media/
    ├── frames/               # 2,856 sampled WebP stills (800px wide)
    ├── frames_t1/            # 1,054 companion +1.0s WebP stills for the blink comparator
    ├── clips/                # 272 looping muted H.264 archival preview clips
    ├── signs_v2/             # older sign crops, still used by the About page heading
    ├── signs_v3/             # 1,171 cropped WebP street signs
    ├── wardrobe/             # 6,134 cropped body & head WebP specimen grabs for the Wardrobe Catalog
    ├── icons/                # PWA / home-screen icons (built by scripts/build_share.py)
    └── share/                # 1200×630 link-preview cards: site, one per finding, one per film
film/, findings/              # Static link-preview pages (one per film / finding) that forward to the hash route
```

### Share Cards and Link Previews
Link previews on X, WhatsApp, iMessage, Slack and Facebook come from Open Graph tags, and the bots that read them never see the `#…` part of a URL. So each film and finding has a small static page at `/film/<film_id>` or `/findings/<id>` with its own title, description and card image; it forwards visitors to `/#film/…` or `/#findings/…`. Film links accept `?f=<frame>&ov=<overlay>`. The app's Share and Copy link buttons use these URLs, and open the phone's share sheet where there is one.

Rebuild cards, preview pages and icons after changing the data or the findings headlines:

```bash
python3 scripts/build_share.py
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
