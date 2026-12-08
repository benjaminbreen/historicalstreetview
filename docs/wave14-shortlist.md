# Wave 14 shortlist: films with many people in shot

December 2026. The aim of this wave is volume: films where people are close enough to code in many separate moments, as a first step toward about ten times the current pedestrian count. All 50 are on the Internet Archive (archive.org/details/<identifier>) and none is already in the corpus. Six candidates that turned out to be copies of corpus films under other identifiers were dropped: the Levy Norway–Sweden and Bethlehem reels, Wathen's Greenwich Village, Sightseeing in Newark, Summers' San Francisco 1941 and San Francisco Scenes 1929.

## How the films were measured

Each candidate was sampled at up to 60 evenly spaced moments (at least 8 seconds apart) from its smallest stream copy, and YOLO11m-pose counted people whose box is at least 11% of the frame height, the same threshold as the targeted hat frames (`step50i_targeted_w13.py`). "Moments with people" is how many of the samples had at least one such person; "People" is the total over all samples. These are detector counts, not checked boxes. The same person can be counted in two samples, and statues or posters can be counted as people. Use them to rank films, not as a forecast of coded pedestrians. Across the 50 films the detector found 3,573 people in 3,000 samples; the current corpus has 5,082 verified pedestrians from 694 films.

For comparison, a film in the corpus now yields about 7 verified pedestrians, because the pipeline takes 5 evenly spaced frames plus up to 5 targeted ones. At that rate these 50 films would add about 350 pedestrians. To approach a tenfold increase, the pipeline would need to take many more frames per film, for example 20–40 detector-chosen moments at least 15–30 seconds apart. That changes the sampling method, so it should be decided and described before the frames are coded.

## Balance against the sourcing plan

Most of these are home movies, which helps the comparisons in `sourcing-plan.md`. Some do not fit the plan:

- Seven are 1933–1975 professional films (Lawrence 1941, the two NARA Navy reels, the USAF Saigon reel, Golden Gate City, Let's Get Associated and Park Avenue). The plan says not to add more of these; they are listed because they have many people in shot.
- None is from 1904–1911 (group D) and only one is a 1976–2009 professional film (Broad Street, 2000).
- Group C (children on everyday streets, 1955–1999) gains Newport News (1960s) and Detroit Eastern Market (early 1970s).
- Event footage (parades, a picnic, a convention) is a large part of Gould 5360, Anderson-Nelson and Smith; the parade flag will handle it.

## Rights

Prelinger home movies (the `prelingerhomemovies` collection) carry no licence field, as with earlier Prelinger films. The four Periscope Film uploads are sold as stock footage, so check before publishing stills. The Dutch city films are CC BY-NC-SA 4.0 uploads of EYE material. *A Walk Up Broad Street* (2000) is a commercial documentary and probably in copyright. Ear Candle's Haight Street clip and the Sacramento reel have no clear licence.

## Needs another look

Three items were scanned from a partial file, so their counts are too low: the USAF Saigon reel (10 of 28 minutes), Dicicco (2 of 39 minutes) and Doepke's Cairo reel (1.4 of 18 minutes). Rescan these from the full files. The Avakemian reel opens with 12 minutes of a stage performance, which should be skipped.

## Dense sampling test (7 December 2026)

Four films were sampled densely to see how many usable frames a film can give. The rule: run the detector every 2 seconds on the small stream copy, find shot changes with ffmpeg scene detection (threshold 0.3), and take the moment with the most people in each shot, plus further moments in the same shot only if at least 30 seconds apart. Frames with no person at least 11% of frame height are skipped. The comparison is the current rule of 5 evenly spaced frames. Frames were judged by eye (by Claude, not coded): a frame counts as usable if it is an outdoor street, market or public scene with people close enough to code. The people counts are rough.

| Film | Minutes | Dense frames | Usable | People in usable frames | Evenly spaced: usable of 5 | People |
|---|---|---|---|---|---|---|
| Kowloon and Hong Kong, c. 1925 (Doepke) | 12 | 21 | about 13 | about 70 | 3 | about 25 |
| Chicago, early 1930s (010140) | 18 | 26 | 2 | about 15 | 0 | 0 |
| Lawrence, Kansas, 1941 newsreel | 32 | 69 | about 6 | about 20 | 0–1 | under 5 |
| Lagos, 1971 (001505) | 27 | 45 | about 12 | about 70 | 0–1 | under 5 |
| Total | | 161 | about 33 | about 175 | about 4 | about 30 |

Dense sampling gave about six times as many usable people as the current rule across these four films, but nearly all of the gain came from two of them. What the test showed:

- **The detector score does not tell street footage from family footage.** The Chicago reel is listed for its downtown crowds, but most of it is babies, porches and a beach; the Lawrence newsreel is mostly interiors, staged shop promotions, marching units and a parade. Both scored high in the first scan. Lawrence is dropped from this list. Every film still needs the usual frame screening, and the scan ranking above should be read with this in mind: family reels will yield less than their scores suggest.
- **Archive cards.** Prelinger home movie files ending in `master.intros` begin and end with an Internet Archive card. Skip the first and last 20 seconds.
- **Repeated people across shots.** One pick per shot does not stop the same people appearing in consecutive shots of one scene (the Lagos crowd that gathered at the camera, a family posing beside a car in three shots). Coders should see each frame next to the one before it and mark people already counted, or the rule should also require a gap of about 30 seconds between any two picks.
- **What screening must reject:** posed groups of the filmer's own party, crowds gathered to look at the camera (treat like street interviews), interiors, and frames shot through a car window.

### Second test: five films already in the corpus (8 December 2026)

The same rule was run on five films already coded with five evenly spaced frames. Frames were again judged by eye by Claude, and the people counts are rough.

| Film | Dense frames | Usable | People | Evenly spaced: usable of 5 | People |
|---|---|---|---|---|---|
| Melbourne, 1910 | 20 | 8 | about 31 | 2 | about 18 |
| San Francisco, 1941 (Summers) | 15 | 9 | about 34 | 2 | about 12 |
| Vienna, 1960 (Kilker) | 27 | 16 | about 62 | 1 | 1 |
| Brooklyn, downtown, 1985 | 44 | 20 | about 133 | 0 | 0 |
| Shanghai, Nanjing Road, 2006 | 158 | 102 | about 571 | 2 | about 6 |
| Total | 264 | 155 | about 831 | 7 | about 37 |

Leaving out Shanghai, the four other films gave about 260 people against about 31, roughly eight times as many. What this test added to the first:

- **Long documentaries produce many picks and many rejects.** Brooklyn (a TV documentary) and Shanghai (an observational documentary) gave 44 and 158 picks, but 12 and 52 of them were interviews or people talking to the camera, and 11 in Brooklyn were interiors. Interviews have to be screened out as usual.
- **Recurring people.** In Shanghai about a third of the usable frames show the same few people the film follows (34 repeats). In Vienna the filmer's companions appear in several frames. Coders need to see neighbouring frames to mark people already counted.
- **Title cards.** Six of the 20 Melbourne picks were intertitles. The detector picks them when they contain drawn or photographed figures.
- **Places.** Much of the Vienna reel seems to be Berlin (Kaiser Wilhelm Memorial Church, Zoo Palast). Its place should be checked before any dense frames from it are used.

The two tests together suggest dense sampling could give five to ten times as many coded people per film, at the cost of more screening and a step to mark repeated people. Wave 14 was coded with the usual five evenly spaced frames.

## Wave 14 coding (8 December 2026)

49 films were coded (all but Lawrence). Each film gave five evenly spaced stills and their `+1.0s` frames, taken from the Internet Archive streams; two films gave only four, for 243 frames in all. The standard steps were then run, each by Claude Opus 5.5 subagents in Claude Code, using the same instructions as wave 13:

- Frame screening: 74 frames were usable outdoor street footage, from 39 films. One frame of *A Walk up Broad Street* (2000) shows an archival photograph and is excluded.
- Person boxes: the detector proposed 197 boxes in 52 frames; the blind recode kept 168 people. Many films are 1536px scans in which the edges of the neighbouring film frames show above and below the picture. The detector boxed people in those strips, and the coders marked them invalid; in one batch the coder had kept them, and they were set invalid by hand for consistency.
- Targeted hat frames: 166 usable frames from 46 films, used for the frame-level hat series only.
- Signs: 175 signs in 74 frames.
- Roadway: two location passes (agreeing on 95% of people) and two role passes (90%) for the 168 people.

After the merge the corpus has 743 films and 5,250 boxed pedestrians (up from 5,082). The main results did not change direction. The post-1975 fall in the share of children, controlled for city size, is now at the edge of significance (OR = 0.56, p = 0.049; p = 0.062 in the strict archival-only set).

The first screening pass was run with the Workflow tool; the rest used subagents started one at a time.

## Films, ranked by people found

| Year | Place | Identifier | Minutes | Moments with people | People | Rights | Content |
|---|---|---|---|---|---|---|---|
| 1915 | San Francisco, USA | 0207_Gould_can_5360_1_San_Francisco_Garibaldi_Italian_Picnic_02_31_32_00 | 7.9 | 49/59 | 220 | Prelinger | Garibaldi Italian picnic: crowds on the street, milling crowds in North Beach, then a parade. Event film; code parade frames as such. |
| c. 1975 | Moscow, USSR; Berlin, Germany | 205113_Home_Movie_097127 | 6.6 | 30/49 | 176 | Prelinger home movies | Tourist reel of 1970s Moscow and Berlin street scenes, Red Square, the Berlin Wall. |
| 1941 | Lawrence, Kansas, USA (dropped after the dense test) | Lawrence1941Newsreel | 31.7 | 42/60 | 146 | Public domain mark | Local newsreel of a small city: downtown, draft board, soldiers, civic events. |
| 1964 | Los Angeles, USA | 201460_Home_Movie_003440 | 13.2 | 30/60 | 127 | Prelinger home movies | People watching along Hollywood Boulevard (dated by a marquee for The Carpetbaggers, 1964), plus zoo and airport. |
| 1971 | Lagos, Nigeria | 202947_Home_Movie_001505 | 26.9 | 39/60 | 121 | Prelinger home movies | African American family's trip: extensive Lagos city scenes and a large outdoor market. Film stock dated 1/71. |
| c. 1925 | Japan (incl. Nara) | 203852_Doepke_Collection_010751 | 15.0 | 34/60 | 115 | Prelinger home movies | Many street scenes and a busy train station. |
| 1964–65 | New York, USA | HomeMoviesCan11281Cross-countryRoadTripVisitToNewYorkCityAndNew | 31.1 | 40/60 | 115 | CC BY 3.0 | African American family's road trip: New York street scenes and the World's Fair. |
| 1940 | San Francisco and Stockton, USA | 201784_Anderson_Collection_001222 | 21.7 | 39/60 | 107 | Prelinger home movies | Chinatown parade on Grant Avenue (May 1940), Stockton, Santa Cruz. Partly event footage. |
| c. 1925 | Kowloon and Hong Kong | 203187_Doepke_Collection_010755 | 11.9 | 26/60 | 103 | Prelinger home movies | Kowloon street scenes with dense pedestrian traffic. |
| 1920s | Bombay, Delhi, Agra, India; Ceylon | 203709_Home_Movie_001088 | 20.2 | 36/60 | 103 | Prelinger home movies | S.S. Franconia cruise: street scenes, Ganges bathing. Contains an animal sacrifice at 10:45. |
| late 1930s | New York, USA (Lower East Side) | 204807_Peltz_Collection_097736 | 33.7 | 25/60 | 102 | Prelinger home movies | Colour reel of Lower East Side streets and the IRT subway. |
| 1965 | New York (Times Square), USA; Ohio | 098461 | 17.5 | 33/60 | 100 | Prelinger home movies | Times Square day and night, plus an Ohio parade. |
| early 1930s | Chicago, USA | 204476_Home_Movie_010140 | 17.6 | 36/60 | 94 | Prelinger home movies | Downtown Chicago with throngs of pedestrians; intertitles name each location. |
| 1975–76 | San Francisco; New Orleans; Los Angeles, USA | 202480_Home_Movie_004387 | 28.8 | 25/60 | 91 | Prelinger home movies | Market Street and a BART station, Canal Street in New Orleans, the Freedom Train tour. |
| c. 1943 | Vancouver, Canada | 203244_Home_Movie_011874 | 10.9 | 33/60 | 88 | Prelinger home movies | Asian American family's wartime Kodachrome visit, with attention to Vancouver's Chinatown. |
| 1941 | Richmond, Virginia; Cape May, New Jersey, USA | 6234_HM_Richmond_Virginia_and_Cape_May_New_Jersey_01_00_47_21 | 12.3 | 22/60 | 86 | Prelinger | Main street in downtown Richmond (Memorial Day 1941) and Cape May. |
| 1944 | Cherbourg, France | NPC-4447 | 8.6 | 25/60 | 84 | Public domain mark (NARA) | Navy footage: harbour damage, POWs, street scenes. |
| 1942 | Sacramento, USA | casacsh_000094 | 4.3 | 23/32 | 81 | Copyright status unknown (Center for Sacramento History) | K, J and I Streets downtown, plus Lake Tahoe. |
| c. 1932 | Egypt; Italy; France | 203758_Home_Movie_010262 | 17.6 | 30/60 | 79 | Prelinger home movies | Street scenes, markets, laborers, Pompeii. |
| 1920s | Thailand; China; Hong Kong; Japan | 203934_Trawick_Collection_001097 | 16.7 | 28/60 | 76 | Prelinger home movies | Cruise reel with street scenes, merchants, festivals, people hauling loads by hand. |
| 1976 | Osaka, Japan; Taipei, Taiwan | 201019_Home_Movie_Don_Robins_Collection_003771 | 10.0 | 19/60 | 74 | Prelinger home movies | Shopping streets, subway, sightseeing. |
| 1970s | New York, USA | 098558 | 7.5 | 23/56 | 73 | Prelinger home movies | Central Park festival, Upper East Side street scenes, people on stoops. |
| 1964 | Manila, Philippines | 203541_Avakemian_Collection_005088 | 26.7 | 30/60 | 72 | Prelinger home movies | Street scenes in Quiapo after a 12-minute stage performance; skip the first 12:20. |
| 2005 | San Francisco, USA | ecp0827-haight-accordion | 5.0 | 33/37 | 70 | No licence stated (Ear Candle Productions) | Haight Street shoppers, then street musicians. |
| 1939 | San Francisco, USA | 0965_Golden_Gate_City_San_Francisco_01_41_34_18 | 9.7 | 20/60 | 65 | Prelinger | Travelogue; some street footage among landmarks. |
| early 1970s | Detroit, USA | 203890_Home_Movie_071224 | 20.0 | 29/60 | 64 | Prelinger home movies | Black neighbourhood life in Eastern Market: stoops, porches, sidewalks, children playing. |
| 2000 | Philadelphia, USA | a-walk-up-broad-street-2000 | 89.9 | 32/60 | 64 | Commercial VHS documentary; probably in copyright | 90-minute walk up Broad Street. Low density per minute but long. |
| 1929 | Havana, Cuba (also Washington DC) | 203437_Home_Movie_003470 | 16.5 | 15/60 | 56 | Prelinger home movies | Havana street scenes on a cruise stop. |
| 1940s | New York (Park Avenue), USA | rpparkavenue | 13.1 | 19/53 | 54 | Prelinger | Doormen, women with prams, children playing, everyday sidewalk life on Park Avenue. |
| 1932 | India; Singapore; Philippines; Hong Kong; Panama | 205270_Home_Movie_097255 | 18.9 | 22/60 | 52 | Prelinger home movies | Two European men's tour, with commerce and street life. |
| 1962 | Panama; Lima, Peru; Chile; Buenos Aires; Rio de Janeiro | 200688_Eckelman_Collection_003766 | 44.3 | 19/60 | 51 | Prelinger home movies | Many street scenes across six reels. |
| 1964 | San Francisco, USA | 203352_Smith_Collection_000470 | 25.2 | 16/60 | 48 | Prelinger home movies | Chinatown, Chinese New Year, Republican National Convention. Partly night and event footage. |
| mid-1960s | South Vietnam | 203559_Jupp_Collection_005097 | 35.4 | 19/60 | 48 | Prelinger home movies | US soldier's footage: street scenes and markets with children and crowds. |
| 1943 | Toronto, Canada | c7NFpjalZ3jTSNp0fF9PBTAiY3rEp1 | 4.3 | 18/32 | 46 | Periscope Film (sells licences; check before reuse) | Wartime street scenes, flags and bunting. |
| late 1940s | Mexico | 43904-old-mexico-home-movies-mos-vwr | 16.4 | 18/60 | 43 | Periscope Film (sells licences; check before reuse) | Colour amateur travelogue of Mexican towns. |
| 1947–48 | Yokosuka, Japan; Shanghai, China | 24154sailingfromyokosukavwr | 14.0 | 21/60 | 42 | Periscope Film (sells licences; check before reuse) | Occupation-era family film, Japan to Shanghai. |
| 1970s | Japan; Hong Kong; Thailand | 203632_Henrich_Collection_005258 | 23.6 | 16/60 | 41 | Prelinger home movies | European family trip; Hong Kong street scenes. |
| 1920 | Eindhoven, Netherlands | 18225_1411106320_s01_Eindhoven | 7.3 | 13/55 | 39 | CC BY-NC-SA 4.0 (EYE upload) | City film of streets and squares; intertitles name places. |
| 1930s | India; Philippines | 201468_Home_Movie_010120 | 15.9 | 20/60 | 37 | Prelinger home movies | Street scenes, markets, transport; last 3:55 Kodacolor (shows as striped black and white). |
| 1920 | Amsterdam, Netherlands | 3033_1411110859_s01_Amsterdamsche_pleinen_en_straten | 10.8 | 13/60 | 36 | CC BY-NC-SA 4.0 (EYE upload) | Working material: slow pans across Amsterdam squares and streets. |
| 1960s | Newport News, Virginia, USA | 204406_Home_Movie_099858 | 27.3 | 23/60 | 35 | Prelinger home movies | Children coming home from school and playing in the street in a Black neighbourhood. Fits group C. Cartoon clips near the end. |
| 1940s | Hamilton and St George, Bermuda | 44364-bermuda-home-movies-mos-vwr | 11.1 | 19/60 | 35 | Periscope Film (sells licences; check before reuse) | Street views in Bermuda towns. |
| 1972 | Saigon, South Vietnam | 342-usaf-47451 | 10.0 | 21/60 | 34 | US government work (NARA 342-USAF) | USAF street scenes in Saigon. Scan used a 10-minute part of a 28-minute item; rescan the full file. |
| 1930s | India; Java; Philippines | 205092_Wall_Collection_004977 | 17.1 | 10/60 | 33 | Prelinger home movies | Street scenes between temple footage; Kodacolor striping. |
| 1926 | Istanbul; Budapest; Venice | 205247_Home_Movie_003497 | 17.6 | 15/60 | 32 | Prelinger home movies | Budapest street scenes, Istanbul. |
| 1920 | Rijswijk, Netherlands | 57216_1411108875_s01_De_Ambachtsheerlijkheid_Rijswijk | 8.3 | 15/60 | 30 | CC BY-NC-SA 4.0 (EYE upload) | Town film; record says everyday life is filmed as well. |
| 1945 | Tokyo, Japan | NPC-14672 | 9.9 | 20/60 | 29 | Public domain mark (NARA) | Navy footage of bombed Tokyo streets and residents, September 1945. |
| 1930s | China; San Francisco | 200956_Dicicco_Collection_003749 | 2.0 | 13/15 | 22 | Prelinger home movies | "Beautiful street scenes of 1930s China". Scan read only a 2-minute file of a 39-minute item (22 people in 15 samples); rescan the full file. |
| c. 1925 | Cairo, Egypt | 203921_Doepke_Collection_010605 | 1.4 | 2/11 | 2 | Prelinger home movies | Cairo street scenes. Item is split across files; scan read only 1.4 of 18 minutes. Rescan before deciding. |
| 1938 | San Francisco, USA | 0901_Lets_Get_Associated_With_San_Francisco_01_00_06_10 | 36.3 | 12/60 | 32 | Prelinger | Promotional survey of tourist sites; some downtown street footage. |

## Model test: Haiku and Sonnet against Opus (8 December 2026)

The wave 14 frame screening (243 stills) and box recode (52 frames, 197 boxes) were run again by Claude Haiku 5.5 and Claude Sonnet 5.5 subagents, with the same instructions and batches as the Opus run, and compared with the Opus coding. Opus is the reference here, not a gold standard. For scale, two separate Opus passes over the corpus agreed on valid person 99%, sex and age 92%, headwear 89%, movement 86%, companionship 83% and dress formality 83%.

| | Haiku vs Opus | Sonnet vs Opus |
|---|---|---|
| Frame usable or not | 90% | 94% |
| Usable frames found (Opus: 75) | 71 | 69 |
| Valid person | 86% | 86% |
| Sex and age | 70% | 80% |
| Headwear | 76% | 76% |
| Headwear, when both give an answer | 91 of 93 | 98 of 102 |
| Movement | 74% | 73% |
| Companionship | 63% | 71% |
| Dress formality | 67% | 77% |
| Dress formality, when both give an answer | 62 of 82 | 79 of 95 |

- Both cheaper models counted fewer people per frame than Opus (men in usable frames: Opus 285, Sonnet 204; Opus 270, Haiku 189 on the frames each shared with Opus) and fewer hatted men. In two frames checked by eye, Opus's counts were closer.
- Most of the valid-person disagreements are the same boxes for both models: people in the strips of neighbouring film frames at the top and bottom of the scans, which Opus marked invalid. Cropping those strips off before detection would remove the problem for any model.
- Haiku answers "unclear" more often than Opus (28 heads Opus judged were unclear to Haiku). Sonnet leans the other way on headwear: 13 heads Opus called unclear and 3 it called bareheaded were hatted to Sonnet. Either would shift the hat series a little if used alone.
- Haiku caught the archival photograph in *A Walk up Broad Street* that Opus had passed; both cheaper models also passed some yards and lawns that the rules exclude.

Tokens, all 13 agents for each model (cache writes / cache reads / output): Opus 0.98M / 15.3M / 0.17M; Sonnet 1.09M / 7.4M / 0.13M; Haiku 1.45M / 14.1M / 0.43M. At API list prices (cache writes taken as 1.25 times input, Haiku cache reads as 0.1 times input) that is roughly $11.50 for Opus, $4.80 for Sonnet and $0.55 for Haiku for this wave.

## Dense pass on all wave 14 films (8 December 2026)

Following the model test, the dense pass was run on all 49 wave 14 films with Claude Haiku 5.5 for frame screening, Claude Sonnet 5.5 for the box recode, Claude Opus 5.5 for signs and Claude Haiku 5.5 for roadway location and role (two passes each). All ran as Claude Code subagents on blind sheets (recode codes `V` + four digits, sign codes `J` + four digits; keys in `recode/private/key_w14d.json` and `signs/private/key_w14d.json`).

- Selection (`step56a_dense_select_w14.py`): YOLO11m-pose every 2 s on the small copy, ffmpeg scene cuts at 0.3, the busiest moment per shot, at least 30 s between picks, at most 40 per film, nothing in the first or last 20 s or within 15 s of the evenly spaced frames. 14.6 hours of film, 26,343 samples, 2,691 shots, 506 frames from 47 films. The Cairo (Doepke) and China (Dicicco) items gave no picks.
- Extraction (`step56b_extract_dense_w14.py`): each pick and the frame one second later, from the full copy at 800 px, with the film-strip crop from `strip_crop.py` (sprocket-hole bounds, median of at least three agreeing frames, per-frame shift of up to 0.04). 19 films were cropped.
- Screening (`step56c_check_screen_w14d.py`, Haiku): 251 of 506 frames usable, in 46 films. Most rejections were landscapes or non-street scenes, close-ups of one person and dark frames.
- Detection (`step56d_detect_w14d.py`): 1,468 boxes in 249 frames with people.
- Recode (`recode/merge_w14d.py`, Sonnet, 13 batches): 1,374 valid people. Boxes on neighbouring film frames were marked invalid as instructed. Some coders took clothing labels from the main sheet rather than the wardrobe sheet for some frames, so dress labels in the dense frames may be less detailed than elsewhere.
- Signs (`signs/merge_w14d.py`, Opus, 11 batches): 346 signs in 251 frames.
- Roadway (`pilot/roadway/merge_w14d.py`, Haiku, 16 agents): 247 frames and 1,374 people in 10 batches, location and role, two passes each. Location passes agreed on 76.7% of people, role passes on 95.3%. Final locations: pedestrian area 448, unclear 329, roadway 285, sidewalk 260, crossing 26, on a vehicle 23.
- The stock recode checker rejected the `w14d` batch names; its file-name pattern was widened, and all 13 recode files pass it with no problems.

Dense frames have frame numbers from 101 and `"sampling": "dense"`. Because they were picked for having people, they are left out of every frame-level series (share of frames with cars, faces looking at the camera and so on) and used only in the per-person box series and regressions. `step55_merge_wave14.py` also reports every box series and regression without them, under `robustness.box_without_dense` in `dataset.json`.

| | With dense frames | Without |
|---|---|---|
| Hat share, men 1955–1960 | 28.5% | 28.5% |
| Hat model, post-1954 (OR) | 0.065, p < 0.001 | 0.053, p < 0.001 |
| Lingering peak 1933–1975 (OR) | 1.35, p = 0.048 | 1.27, p = 0.18 |
| Walking alone trough 1933–1975 (OR) | 0.87, p = 0.35 | 0.94, p = 0.74 |
| Children after 1975 (OR) | 0.64, p = 0.10 | 0.56, p = 0.049 |
| In the roadway, 1912–1932 (everyday streets) | 58% | 52% |
| Roadway drop after 1911 (OR) | 0.27, p = 0.007 | 0.25, p = 0.007 |

The two results near p = 0.05 fall on different sides of it depending on the dense frames, so neither should be read as settled.
