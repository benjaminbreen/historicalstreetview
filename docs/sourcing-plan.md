# Sourcing plan: where to add footage next

Written December 2026. The figures below come from `python3 scripts/coverage.py`, which you can re-run at any time to see the current gaps.

## Targets

An era value on the site is well supported when it rests on at least **15 films** and its 95% interval is no wider than **25 percentage points**. The coverage script lists every value that misses either target (43 at the time of writing).

The 2010–2024 values miss the targets because collection of recent footage is paused out of respect for living passersby. They are not part of this plan.

## Phase 2 (December 2026): comparing like with like

A check on 4 December 2026 (`pilot/production/analysis/README.md`) tagged every film by how it was made and re-ran the findings with production type as a control. Hats, dress and camera gaze held. The mid-century social finding (walking alone, lingering) lost significance, the children-alone finding was mixed, and the roadway finding could not be tested because every film before 1912 is an early actuality and none after is. The problem is less the number of films than which kinds of film each era has. Phase 2 targets those gaps. It replaces the per-era targets above for the findings it covers; priority 1 below still applies to the hat series.

### Targets

| Group | Films wanted | Now | Feeds |
|---|---|---|---|
| A. Home movies of streets, 1923–1932 (downtowns, shopping streets, holidays; not only family gatherings) | about 20 | 9 home movies before 1933 | Walking alone, lingering |
| B. Professional eye-level street films, 1976–2009 (city promotion, documentary or TV raw footage, government films) | about 20 | 18 professional films after 1975 | Walking alone, lingering, children |
| C. Everyday streets with children, 1955–1999, not of the filmer's own family: 10 home movies, 10 professional or local films | about 20 | 11 home movies (32 children) and 13 professional films (24 children) | Children without an adult |
| D. Everyday street films, 1904–1911, preferably from a fixed eye-level camera | about 15 | 3 films, 5 people coded for roadway | Roadway |
| E. Same places in other decades: Market Street (San Francisco), Lower Broadway and Union Square (New York), Tverskaya Street (Moscow), the Paris boulevards, Ginza (Tokyo) | 2–3 more each, counted inside A–D where they fit | | All |

Do not add more 1933–1975 professional films (85 already) or more actualities from before 1904. Recent footage stays paused.

### Where to look

- A and C (home movies): Northeast Historic Film, Center for Home Movies and Prelinger home movies, Chicago Film Archives, Texas Archive of the Moving Image, the Danish Film Institute's amateur films. Amateur 9.5mm (Pathé-Baby, 1922) and 16mm (Ciné-Kodak, 1923) are the gauges to look for before 1933.
- B: U.S. Information Agency films at the National Archives (public domain), Open Beelden (Polygoon newsreels to 1987), city archives such as the City of Vancouver Archives, Prelinger industrial films of the 1970s and 1980s.
- C: leave out road-safety films and other staged scenes, which often show children walking alone on cue.
- D: see priority 2 below.

### Planned tests, written before the new films are added

The new films are a test of the findings, so the tests are fixed here first. Each uses a film-clustered logistic regression with the published controls (parade, handheld camera, city size, outside the U.S., winter dress where used) plus production group (early, professional, home movie, activist or community, online video). Films tagged `unclear` are left out. Production tags for new films follow `pilot/production/codebook.md`.

1. **Walking alone, 1933–1975 against other years.** The finding stands if the odds ratio is below 1 with p < 0.05 with production group controlled, and below 1 within home movies and within professional films separately.
2. **Lingering, 1933–1975 against other years.** The same rule, with the odds ratio above 1.
3. **Children without an adult on everyday streets, after 1954 against before.** The same rule, with films of the filmer's own family left out.
4. **Roadway, 1888–1932.** Year as a continuous term across 1900–1919 with camera position controlled, testing whether the share in the roadway falls across 1904–1911 inside early actualities as well as after 1911.

Report the result of every test, whichever way it goes. If a finding fails, rewrite its text on the site.

### Results after wave 13 (5 December 2026)

Wave 13 added 74 films (one shortlisted film, Moscow 1908, could not be read). Full tables: `pilot/production/analysis/README.md`.

1. Walking alone: fails (with production group OR 0.89, p = 0.59; no effect within professional films or home movies).
2. Lingering: fails (OR 1.15, p = 0.52). It is no longer significant even without the control (OR 1.37, p = 0.086).
3. Children without an adult: fails as written (OR 0.35, p = 0.10; 0.40, p = 0.23 without films of the filmer's own family). Holds within professional films (0.13, p = 0.026), absent within home movies.
4. Roadway: the share falls across 1900–1919 (OR 0.09 per decade, p < 0.001) and as steeply inside early actualities alone (0.03 per decade), but that rests on 17 films and p = 0.051.

The site text for findings 1–3 has not yet been rewritten.

## Priorities

### 1. The hat transition, 1946–1975

This is the most important gap, because the hat finding ("men took off their hats before 1961") depends on it.

| Series | Now | Problem |
|---|---|---|
| Hats, all films, 1955–1960 | 37%, interval 21–60% | Interval of 39 points on the finding's key value |
| Hats, U.S., 1946–1954 | 66%, interval 27–90%, 4 films, 77 men | Worst cell in the corpus |
| Hats, U.S., 1955–1960 | 20%, interval 6–31%, 11 films, 51 men | Too few men |
| Hats, international, 1955–1975 | 40%, intervals 21–69% and 12–71% | Wide intervals |

**Progress (December 2026, wave 12):** 51 films were chosen from Internet Archive collections and 46 downloaded (the 5 Korean Daehan News reels refused access). Evenly spaced frames from these films gave only 33 usable frames, because most are newsreels and travelogues with few close street shots. Targeted frames (see the README) added 72 more. Coded men for hats now stand as follows:

| Series | Before | After |
|---|---|---|
| U.S., 1946–1954 | 4 films, 77 men | 15 films, 157 men; 55%, interval 29–75% |
| U.S., 1955–1960 | 11 films, 51 men | 17 films, 149 men; 43%, interval 21–53% |
| International, 1955–1960 | 40%, interval 21–69% | 23 films, 349 men; 40%, interval 22–63% |
| International, 1961–1975 | 40%, interval 12–71% | 23 films, 402 men; 33%, interval 11–56% |

All four still miss the targets. The U.S. 1955–1960 rate rose from 20% to 43%, driven mainly by three films: a Salvation Army street meeting in San Francisco (1956, 25 of 39 men hatted), a Sacramento rally (1955, 17 of 29) and a Chicago railfan film (1956, 7 of 13). For the next round, look for films made to show ordinary sidewalks (home movies, city promotion films, shopping footage) rather than newsreels.

**What to look for:** close or medium shots of ordinary sidewalks where men's heads are clearly visible. Avoid aerial shots, footage filmed from moving cars, and long shots of traffic. Most American footage from these years in the corpus is of those kinds, which is why it adds so few coded men.

**Target:** about 12 more U.S. films for 1946–1954 and 10 for 1955–1960, adding roughly 200 coded men each, plus 10 more international films for each of 1955–1960 and 1961–1975.

**Where to look:**
- **Universal Newsreel**, National Archives (1929–1967). Effectively public domain, with releases downloadable one at a time from the NARA catalog. Release descriptions are searchable: try "fashion", "shoppers", "Christmas shopping", "heat wave", "Easter", "downtown" and city names. Some stories may carry other rights, so check each one. About 70% of the negatives were lost in a 1978 fire.
- **Texas Archive of the Moving Image**: over 4,000 films free to view, many of them home movies. This also helps with the corpus's lack of Southern and interior U.S. footage.
- **Northeast Historic Film**: New England amateur films, 1915–1960, with streaming video from more than 90 collections. Its online catalog can be filtered by decade.
- **Prelinger Archives** (already used) and **Chicago Film Archives** (already used): search again for 1946–1960 street and shopping footage.
- For international footage of 1955–1975: **Open Beelden** (already used, Dutch), **Danmark på film**, **filmarkivet.se**, **Films Division India**.

### 2. 1904–1911

Only 18 usable films in total: 11 from the U.S., 4 from Europe, none from Asia. Hats, camera gaze and formal dress all miss the targets here.

**Target:** about 15 more films: 8 from Europe, 4 from Asia or the Middle East, 3 from Latin America.

**Where to look, with specific titles:**
- **Danish Film Institute, Danmark på film and Stumfilm.dk**: free, and viewable from outside Denmark. *København paa Kryds og Tværs* (*A Tour through Copenhagen*, 1906).
- ***Barcelona en tranvía*** (Ricardo de Baños, 1908): seven minutes filmed from the front of a tram, with many pedestrians. Copies circulate widely; find one that names the archive it came from (reported as restored by the Filmoteca Española).
- **filmarkivet.se** (Swedish Film Institute and National Library of Sweden): Swedish Biograph's cameraman Robert Olsson made about 30 city films in 1907–1908. Search the site for "Stockholm" and the other city names to see which are online.
- **Mitchell & Kenyon**, BFI Player: several hundred films of crowded British streets, about 1900–1913. The corpus already uses some; the 1904–1911 films are the useful ones here.
- **Albert Kahn, *Archives de la Planète***: begins in 1909, and is the main hope for Asia and the Middle East in this period (see priority 4).

### 3. Children on everyday streets, 1955–1999

The new children finding rests on 79 children after 1955, and the everyday-streets series excludes parades.

**What to look for:** ordinary sidewalks, school routes, shopping streets and residential blocks where children appear. Do not count parades or organised processions.

**Where to look:** the U.S. sources under priority 1, especially home movies (Texas Archive, Northeast Historic Film), and **Danmark på film** for Danish 1950s–1960s town footage.

### 4. Asia, the Middle East, Africa and Latin America before 1933

| Region | Usable films before 1933 |
|---|---|
| Asia and the Middle East | 15 (none in 1904–1911) |
| Latin America and Caribbean | 7 |
| Africa | 1 |

**Where to look:**
- **Albert Kahn, *Archives de la Planète*** (1909–1931): Kahn's camera operators filmed across Asia, the Middle East and North Africa. The films can be downloaded in high resolution, and each collection is licensed CC0, CC-BY or not for distribution. Check every film's licence. The films are being re-scanned in HD, so later downloads may be better.
- **Lumière catalogue** (catalogue-lumiere.com): metadata only, with no streaming, but it lists all 1,428 Lumière films of 1895–1905 by place. Use it to find views of Mexico, Istanbul, Jerusalem, Egypt and Indochina, then find copies. The films are public domain by age.
- **Films of the Great Kanto Earthquake**, National Film Archive of Japan (kantodaishinsai.filmarchives.jp): free; Tokyo and Yokohama in 1923, including *Kanto Taishin Taika Jikkyo*. Mostly aftermath footage, but it includes crowded streets, which are rare for Japan in the 1920s. The site is in Japanese, with an English index of places.
- **Colonial Film: Moving Images of the British Empire**: a catalogue of more than 6,000 films, best for Africa, India and the Caribbean. Only about 150 can be watched on the site; the catalogue points to the BFI and Imperial War Museum for the rest. Much of this is official colonial footage, which shaped what was filmed; say so if you use it.

### 5. A source worth a direct enquiry

**Fox Movietone News collection**, Moving Image Research Collections, University of South Carolina. More than 2,000 hours from 1919–1934 and 1942–1944, mostly outtakes that never appeared in a released newsreel. It is often described as the most complete film record of 1920s America, and most of it has rarely been seen. It is unclear how much can be streamed, so write to the archive about access to street footage.

## Reuse status

The corpus is built on public-domain and openly licensed footage. Record the reuse status of every new film before adding it.

| Status | Sources |
|---|---|
| Public domain or open licence | Library of Congress, Prelinger, Universal Newsreel (check each story), Lumière films (by age), Wikimedia Commons, Open Beelden, Kahn films marked CC0 or CC-BY |
| Free to view; ask before reusing stills | Danmark på film and Stumfilm.dk, filmarkivet.se, Texas Archive, Northeast Historic Film, Kanto earthquake site, Films Division India, BFI Player |
| Licence needed to publish stills | British Pathé, Istituto Luce, Gaumont Pathé Archives, Net-Film (Russian newsreels) |
| Personal, non-commercial use only | European Film Gateway |

The licensed archives are still useful for finding footage. Some of the same films may exist in public-domain copies elsewhere.

## Checklist for each new film

1. Record the source, the archive's own URL and the reuse status.
2. Take the date and place from the archive's record, not from a YouTube title. Note how certain they are.
3. Use the best original scan available. Do not use colourised, upscaled, speed-corrected or AI-restored re-uploads.
4. Exclude fiction, staged scenes and single-subject vlogs.
5. Confirm at least one usable outdoor street frame with foreground figures.
6. Run the pipeline, then `python3 scripts/coverage.py` to see the effect, and `python3 scripts/check_numbers.py` to find any prose the new data has made out of date.

## Sources

- Universal Newsreel: [National Archives newsreels](https://www.archives.gov/research/motion-pictures/newsreels); [Wikipedia](https://en.wikipedia.org/wiki/Universal_Newsreel)
- [Texas Archive of the Moving Image](https://en.wikipedia.com/wiki/Texas_Archive_of_the_Moving_Image)
- [Northeast Historic Film](https://amateurcinema.org/index.php/article/spotlight-northeast-historic-film); [online catalog](https://collection.oldfilm.org/)
- [Danish Film Institute, Danmark på film](https://www.dfi.dk/en/node/31920); [Images of Copenhagen](https://www.dfi.dk/viden-om-film/images-copenhagen-journey-through-time); [Stumfilm.dk](https://www.dfi.dk/en/node/47749)
- [*Barcelona en tranvía*](https://www.barcelonina.com/en/blog/barcelona-by-streetcar/)
- [filmarkivet.se](https://www.filminstitutet.se/en/learn-more-about-film/digitisation/other-fields-of-use-of-our-film-collections/filmarkivet.se/); [Swedish Biograph city films](https://thebioscope.net/2011/02/28/seeing-sweden/)
- [Albert Kahn collections online](https://albert-kahn.fr/en/collections/publications/the-albert-kahns-collections-on-line); [open data listing](https://www.data.gouv.fr/datasets/archives-de-la-planete/informations)
- [Lumière catalogue](https://ms-studio.net/notes/catalogue-lumiere-com/)
- [Films of the Great Kanto Earthquake](https://soranews24.com/2021/09/07/national-film-archive-of-japan-releases-shocking-historical-videos-of-1923-great-kanto-earthquake/)
- [Colonial Film](https://www.iwm.org.uk/research/projects/colonial-film)
- [Films Division India](https://scroll.in/reel/957600/home-theatre-14-essential-films-division-documentaries-about-the-lives-of-interesting-indians)
- [Fox Movietone News collection](https://swan.sc.edu/about/offices_and_divisions/university_libraries/browse/mirc/collections/fox_movietone_news_collection.php)
- Licensed archives: [British Pathé](https://britishpathe.com/pages/press); [Istituto Luce](https://www.openculture.com/2012/07/italys_largest_film_archive_to_youtube.html); [Gaumont Pathé Archives](https://gaumontpathearchives.com/); [Net-Film](https://www.net-film.ru/en); [European Film Gateway](https://europeanfilmgateway.eu/about_efg/faq)
