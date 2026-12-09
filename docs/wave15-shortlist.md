# Wave 15 shortlist: Universal Newsreel at the National Archives

December 2026. This wave looked for films whose stills and clips can be published on the site. Universal Newsreel at the National Archives was the best candidate: the files download directly, the scans are 1920×1080, and the National Archives says that "MCA/Universal deeded the copyright to this collection to the US Government". It also warns that individual reels may contain footage under someone else's copyright.

The online part of the collection is smaller and more event-heavy than expected, and most of the outtakes online are old videotape transfers with a timecode burned into the picture. After all 364 candidates were screened, 59 films were added to the corpus, timecode included (see "What was added" below). Every candidate, with its scan and screening results, is in `wave15-candidates.json`.

The sections from "How the films were chosen" to "What this means for sourcing" describe the first screening of 100 candidates, before the decision to accept timecoded copies.

## What is online

| Series | Items online | Years |
|---|---|---|
| Released newsreels (catalog series 100520) | 121 of 3,770 | 1929–1967; 88 from 1946–1967 |
| Outtakes, footage shot but not used (series 559522) | 3,579 | mostly 1935–1937, 1941 and 1944–1951 |

Outtakes from after 1951 are not online, so this source does not help with 1955–1960, the years the hat finding depends on most. About two-thirds of the outtake records have no date. Their year was estimated from the story number in the local ID (for example UN-UN-5751x3 is story 5751), using the dated records nearby. Estimated years are marked with ~ below. They should be accurate to about a year.

## How the films were chosen

1. **Candidates.** 276 outtakes from 1945 on, chosen by title words that suggest streets or crowds in public (street, scenes, strike, snow, Easter, shopping, election, city names and similar), with obvious non-street subjects left out (ships, planes, sport, hearings, speeches, Korea). All 88 released newsreels from 1946–1967 were added. Total: 364.
2. **Detector scan.** Each film was sampled at up to 30 evenly spaced moments, and YOLO11m-pose counted people whose box is at least 11% of the frame height, the measure used for the wave 14 shortlist.
3. **Screening by eye.** The 100 films with the most people detected were made into 12-frame contact sheets. Claude Opus 5.5 subagents counted how many frames show an outdoor street or public place with ordinary people close enough to code hats and clothing. Interiors, officials, marching units and military footage were not counted; spectators were. A further check recorded burned-in timecode and print quality for the 17 best films.

## Results

- The detector does not tell streets from hearings or parades, as wave 14 found. Of the 100 screened films, 73 were mostly not street footage, 23 were street events (strikes, demonstrations, elections, parade spectators) and 4 were everyday streets.
- The 1,200 screened frames held 185 usable street frames (15%). Outtakes averaged 2.7 usable frames out of 12; released newsreels averaged 1.1, because they are mostly politics, disasters and sport.
- 17 films had 4 or more usable frames. 13 of the 17 have a running timecode burned into the picture, and 4 are washed-out prints.
- **Bitrate tells clean copies from timecoded ones.** In the 17 checked films, every copy at 2.1 Mbps or more was a clean film scan, and every copy at 1.9 Mbps or less had timecode. By that rule, 29 of the 276 candidate outtakes and 86 of the 88 released newsreels are likely clean. The clean outtakes are almost all from 1947–1948.
- Yield fell only slightly from the 1st to the 100th film in the ranking, so the 264 unscreened candidates may hold more usable films. They have not been checked.

## Shortlist

### A. Clean copies, ready to add

The first four were checked by eye and have no timecode. The other six are clean by the bitrate rule (2.2–2.4 Mbps) but were not checked for timecode.

| NAID | Year | Title | Usable of 12 | What the street frames show |
|---|---|---|---|---|
| [400241194](https://catalog.archives.gov/id/400241194) | 1948~ | Wall Street Strike | 7 | Pickets and onlookers on Wall Street sidewalks, many men in fedoras and coats; close shots at 100–185s and 327s |
| [446397778](https://catalog.archives.gov/id/446397778) | 1948~ | Winter at Niagara / Japan's Black Market | 5 | Japanese street scenes: a tram street, police, close black-market crowds (from 340s) |
| [234274905](https://catalog.archives.gov/id/234274905) | 1965 | Universal Newsreel vol. 38, release 22 | 5 | Civil rights marchers and onlookers on city streets, probably Alabama |
| [234275143](https://catalog.archives.gov/id/234275143) | 1967 | Universal Newsreel vol. 40, release 52 | 4 | Crowd held back by police, people in hats and T-shirts at close range, a peace demonstration |
| [234274724](https://catalog.archives.gov/id/234274724) | 1963 | Universal Newsreel vol. 36, release 51 | 3 | London street with passers-by (Profumo affair), dense street crowd in an Asian city |
| [234273954](https://catalog.archives.gov/id/234273954) | 1956 | Universal Newsreel vol. 29, release 11 | 3 | Carnival spectators, a crowd in Nigeria during the Queen's visit |
| [234274700](https://catalog.archives.gov/id/234274700) | 1963 | Universal Newsreel vol. 36, release 27 | 3 | Motorcade spectators on a city avenue; close outdoor crowds in hats |
| [234274769](https://catalog.archives.gov/id/234274769) | 1963 | Universal Newsreel vol. 36, release 96 | 3 | Dallas, November 1963: street spectators, people in the street after the shooting |
| [234275123](https://catalog.archives.gov/id/234275123) | 1967 | Universal Newsreel vol. 40, release 32 | 3 | Anti-war marchers and police on a city street |
| [234273651](https://catalog.archives.gov/id/234273651) | 1953 | Universal Newsreel vol. 26, release 440 | 3 | Dense crowds filling a city street |

All but two are events, so they will carry the parade or event flag and add little to the everyday-street series. Their main use is the hat and dress series for 1948 and 1953–1967.

### B. Good street content, but timecode burned in

These are among the best films in the scan, but every frame has a running timecode, usually in the lower part of the picture. They can be coded. Published stills would need the timecode strip cropped off, or a clean copy requested from the National Archives (Motion Picture, Sound and Video Branch, College Park).

| NAID | Year | Title | Usable of 12 | Print | What the street frames show |
|---|---|---|---|---|---|
| [353747988](https://catalog.archives.gov/id/353747988) | 1946~ | Peacetime Easter Fetes | 10 | fair | Easter promenade on the Atlantic City boardwalk; women in elaborate hats, men in hats, children; close shots throughout |
| [353747970](https://catalog.archives.gov/id/353747970) | 1946~ | Japanese Elections | 7 | fair | Voters in hats and kimono at close range, a shop street, outdoor queues |
| [400241306](https://catalog.archives.gov/id/400241306) | 1948~ | Communist Demonstration Sweden | 7 | fair | Men in hats and coats at close range, spectators outside shops |
| [400241312](https://catalog.archives.gov/id/400241312) | 1948~ | Communist Parade in New York / May Day in Copenhagen | 6 | fair | Dense street crowds in caps and fedoras |
| [400241890](https://catalog.archives.gov/id/400241890) | 1949~ | French Strike / Truman in Scranton | 6 | fair | Strike crowds in a French town square; Scranton crowds at close range |
| [353747834](https://catalog.archives.gov/id/353747834) | 1946~ | Argentine Election | 5 | fair | Crowds on cobbled streets, a long sidewalk |
| [353747498](https://catalog.archives.gov/id/353747498) | 1945~ | French Elections | 4 | fair | Pedestrians in coats and hats reading posters, voters on the street |
| [446397824](https://catalog.archives.gov/id/446397824) | 1948~ | Anti-US Demonstration, Shanghai | 9 | poor | Dense street crowds at close range; faded print |
| [400241304](https://catalog.archives.gov/id/400241304) | 1948~ | Communist Demonstration Sweden | 7 | poor | Men and women lining snowy streets; washed out |

A clean copy of the New York half of 400241312 may exist: 400241310, *Communist Parade in New York*, is a likely clean copy (2.0 Mbps) that was not screened.

### C. Clean copies not yet screened

These likely clean outtakes were not among the 100 screened. The ones worth a look, by title: *Communist Parade in New York* (400241310), *HST in Rio* (400240678, 400240684), *Rio Speeches* (400240668), *Bogota* (400241270), *Hyderabad Today* (400240950), *Bread Strike in France* (400240738), *Snow Scenes DC / Snow Buries New York City* (400240982), *Victory Celebration Italy* (400241294). Most are short.

## What was added

59 films, 1945–1967, from 26 cities in 14 countries (27 films from the United States). 50 are outtakes and 9 are released newsreels. The second screening covered the 264 candidates not in the first; the 68 films with the most usable street frames from both screenings were shortlisted, and 9 were then dropped: airfields, a rural refugee column, a cemetery, flood and river footage, a royal visit, and two whose catalog entries name Polygoon or Hearst as the source. None of the 59 names a third-party source.

About 46 of the 59 are low-bitrate copies with a burned-in running timecode. Coders were told to ignore it; it is not counted as a sign.

Pipeline (Claude Code subagents throughout):

- Five evenly spaced stills per film, black side bars cropped (295 frames). Screening by Claude Opus 5.5: 130 usable, from 53 films.
- Person detection on the usable frames: 114 frames with people, 531 boxes. Blind recode by Claude Opus 5.5: 518 valid people.
- Dense frames, as in wave 14: 224 chosen, 136 usable after screening by Claude Haiku 5.5, 981 boxes recoded blind by Claude Sonnet 5.5 (979 valid people).
- Signs by Claude Opus 5.5 (142 in the evenly spaced frames, 169 in the dense frames). Roadway location and role by Claude Haiku 5.5, two passes each. Street occupations: screening by Claude Haiku 5.5, coding by Claude Sonnet 5.5 with a Claude Haiku 5.5 second opinion, as for earlier waves.

### Places

The catalog often gives a story title without a city, and many outtake reels and all released newsreels hold several stories from different places. Each film is placed at one city: the one its title or description points to, or for multi-story reels a best guess. These placements are guesses, and some frames in a multi-story reel will come from elsewhere. The table lists every film whose catalog entry names another place or no city.

| Film | Placed at | Catalog note |
|---|---|---|
| 1946_easter_crowds_a | New York, USA | place not named in the catalog |
| 1946_easter_crowds_b | New York, USA | place not named in the catalog |
| 1946_japan_elections_a | Tokyo, Japan | Japan; city not named |
| 1946_japan_elections_b | Tokyo, Japan | Japan; city not named |
| 1948_sweden_communist_demo_b | Stockholm, Sweden | Sweden; city not named |
| 1948_sweden_communist_demo_a | Stockholm, Sweden | Sweden; city not named |
| 1948_nyc_copenhagen_may_day | New York, USA | Copenhagen, Denmark |
| 1947_hollywood_movie_strike | Hollywood, USA | place inferred: Hollywood studio strike |
| 1949_french_strike_scranton | Paris, France | Scranton, Pennsylvania; French town not named |
| 1946_buenos_aires_election | Buenos Aires, Argentina | Argentina; city probable |
| 1965_selma_newsreel | Selma, USA | Alabama; other stories elsewhere |
| 1948_japan_black_market | Tokyo, Japan | Niagara Falls |
| 1946_italy_women_vote | Rome, Italy | Italy; city not named |
| 1949_blizzard_scenes | New York, USA | US seaside town; place not named |
| 1948_denver_truman | Denver, USA | Savoie, France |
| 1967_newsreel_1967_r52 | New York, USA | several stories; places not named |
| 1945_paris_elections | Paris, France | France; city probable |
| 1951_canada_ukrainian_festival | Winnipeg, Canada | Canada; city not named |
| 1948_berlin_merci_train | Berlin, Germany | Japan; USA |
| 1947_stalingrad_today | Stalingrad, USSR | Texas City, USA |
| 1946_rail_strike_commuters | New York, USA | USA; city not named |
| 1947_washington_aleman_paris_may_day | Washington, USA | Paris, France |
| 1946_steel_strike_pickets | Pittsburgh, USA | US steel town; place not named |
| 1946_san_antonio_newsreel | San Antonio, USA | other stories elsewhere |
| 1948_american_legion_parade | New York, USA | USA; city not named |
| 1950_midinettes_strike | Paris, France | Netherlands |
| 1946_canada_boomtown | Yellowknife, Canada | Canada; town not named |
| 1948_italy_pre_elections | Rome, Italy | Pisa |
| 1947_meat_shortage | New York, USA | USA; city not named |
| 1963_newsreel_1963_r51 | London, UK | Saigon and other places |
| 1956_newsreel_1956_r11 | London, UK | Nigeria and other places |
| 1963_newsreel_1963_r27 | New York, USA | Washington and other places |
| 1967_newsreel_1967_r32 | New York, USA | San Francisco and other places |
| 1953_newsreel_1953_r440 | New York, USA | place not named |

## Rights

- Universal deeded the collection's copyright to the U.S. government. The catalog still marks every item "Use: Possibly Restricted – Copyright" because some stories contain footage that other companies shot or sold to Universal.
- The catalog names a third-party source for 25 of the 364 candidates (Hearst, Gaumont, Eclair, Grimaldi, Polygoon, Paramount, Pathé and others). None of the films in lists A and B is among them. Check the "acquired from and/or shot by" line on each item page before publishing.
- Released newsreels can combine Universal's own footage with footage bought in. For a released newsreel, check the release sheet and the subject cards for the stories shown in the stills.

## What this means for sourcing

Universal Newsreel online filled the late 1940s well (it adds most of the corpus's 1945–1949 films) but gives little after 1951, since no outtakes from those years are online. It does not fill the 1955–1960 gap. Clean copies of the timecoded outtakes would improve the stills on the site.

## Files

- `wave15-candidates.json`: all 364 candidates with catalog link, file link, year (and whether it is estimated), bitrate, detector counts, screening result, timecode, print quality and any third-party source named in the catalog.
- The candidate scan and screening scripts were run from a scratch folder and are not in the repository. The ingestion scripts are in the pipeline folder: `step57d`–`step57h` (stills, screening batches, staging, detection), `step58a`–`step58d` (dense frames), `step59_merge_wave15.py`, and the `_w15` scripts under `recode/`, `signs/`, `occupation/` and `pilot/roadway/`.
