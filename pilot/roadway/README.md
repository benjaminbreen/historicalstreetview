# Roadway pilot: were pedestrians pushed off the street?

December 2026. A test of Peter Norton's argument (*Fighting Traffic*, 2008) that pedestrians lost the street to cars in the 1920s, using the corpus's existing pedestrian boxes. Published as finding 07 on the Findings page.

## Choosing a model

Each pedestrian box was labelled by where the person stands: sidewalk, roadway, crossing, pedestrian area, street with no curb, on a vehicle, or unclear.

- Test set 1: 30 frames, 147 boxes, 1888–2009, US and Europe. Gold labels drafted by Claude and checked by Ben Breen (`gold.json`).
- Test set 2: 20 fresh frames, 111 boxes, labelled before any model saw them (`test2/gold.json`).

Results on the question "is this person in the roadway?":

| Model and setup | Test 1 | Test 2 |
|---|---|---|
| GPT-6 Luna, first instructions, medium effort | 83% | not run |
| Claude Haiku 5.5, first instructions, medium | 78% | not run |
| Claude Haiku 5.5, first instructions, high | 80% | not run |
| Claude Haiku 5.5, revised instructions (v2), high | 91–95% | 87–91% |
| Claude Haiku 5.5, final instructions (v3), high | 91% | 95% |

The first instructions made Haiku miss about half the people in the roadway. The revised instructions fixed that. Version 3 added one rule (wide pavements set off by trees, bollards or a tram platform count as sidewalk) and merged off-street places into "pedestrian area". The instructions are in `prompt_v3.md`.

## Full run

Haiku 5.5, v3 instructions, high effort, run twice over all 1,068 frames with boxes (4,751 people). Cost $1.08. The two runs agreed on 87.5% of boxes; disagreements are marked unclear. Output: `full/roadway_labels.json`. Analysis: `analyse.py`.

Share of people in the roadway, among those in the roadway or on the sidewalk, everyday streets only, people at fixed work or moving a vehicle left out (see below):

| Period | Films | People | In roadway |
|---|---|---|---|
| 1888–1911 | 29 | 375 | 82% |
| 1912–1932 | 35 | 230 | 50% |
| 1933–1954 | 35 | 147 | 54% |
| 1955–1975 | 25 | 113 | 58% |

The drop between the first two periods appears in the US (85% to 37%) and Europe (77% to 53%). Films from elsewhere change little before 1932 (93% to 88%) and drop after it. Figures after 1975 rest on too few people to report, and many of them are at scramble crossings such as Shibuya.

## Who counts as a pedestrian

The first runs counted everyone in the street, including men unloading a truck. The question is whether a person's place in the street says something about how people on foot used the road. A jaywalking rule was aimed at people on foot moving along or across the street; it never covered a repair crew or a policeman on point duty, and a person drawing a vehicle is traffic.

A second question (`prompt_role.md`, schema in `schema_role.py`) gives every person one of four roles:

- on foot: members of the public and people on their own errands, including porters carrying loads, people pushing prams, walking a dog, and uniformed people who are only walking;
- fixed work: road and utility crews, police or soldiers on point or guard duty, men loading a stopped vehicle, stall vendors, film crews;
- moving a vehicle: rickshaw pullers, handcart and barrow pushers, carters leading a horse;
- unclear.

It ran twice over all 1,068 frames for $1.15 (`full/role_run1.jsonl`, `full/role_run2.jsonl`; merged by `merge_role.py`). The passes gave the same role to 94% of people. A person is left out only when both passes give fixed work or moving a vehicle: on everyday streets, 9 at fixed work and 13 moving a vehicle, 22 of them in the roadway. Disagreements stay in the count. One of the two men at the Cleveland truck in 1957 is still counted as on foot.

Leaving them out changes little: the controlled odds ratio for 1912–1932 against 1888–1911 stays at 0.24 (p = 0.009); the US-only odds ratio is 0.10 (p = 0.052).

An earlier version asked only "pedestrian or working" (`prompt_activity.md`, `merge_activity.py`, `full/act_*`). It counted rickshaw pullers and sailors on leave as working, and was replaced.

The same run listed what each person holds, carries, pushes or leads, from a fixed list of 37 items in 8 groups (see Objects below).

## Human check

Ben Breen checked 8 random frames from 1888–1932 (`full/quickcheck_answers.json`). Haiku was right on 6 of 8 frames and wrong on 3 of about 43 boxes. In 1900 San Francisco it put two people in the roadway who were probably on the sidewalk; in 1919 Paris it put one person on the sidewalk who was in the road. In these 8 frames the corrected roadway share is 85% before 1912 and 71% in 1912–1932, against Haiku's 86% and 67%. The direction of the drop holds; its size is uncertain.

## Before publishing

- A larger human check of 1888–1932 frames, enough to give an error rate for each period.
- Film-level controls for camera position and city size, as for the other findings.
- Leave out frames of ruins and other unusual streets.

## Objects

`objects.py` tallies the items from the role run. Only items both passes listed are counted. Of 4,751 people, pass 1 listed an item for 535 (11%); the passes agreed on 57% of distinct item mentions. Most frames are too small or soft to see what people hold, so these counts are a floor, not a rate.

Items per 100 people, selected:

| Item | 1888–1911 | 1912–1932 | 1933–1954 | 1955–1975 | 1976–2024 |
|---|---|---|---|---|---|
| Handbag | 0.1 | 0.3 | 1.3 | 1.3 | 3.2 |
| Sack or bundle | 1.3 | 0.4 | 0.4 | 0.1 | 0.2 |
| Umbrella or parasol | 0.4 | 0.5 | 0.0 | 0.1 | 0.2 |
| Cane | 0.2 | 0.4 | 0.1 | 0.0 | 0.1 |
| Phone (in hand or at ear) | 0 | 0 | 0 | 0 | 0.8 |
| Placard or sign | 0 | 0.4 | 0.3 | 0.1 | 1.5 |
| Carrying a child or holding a hand | 0.2 | 0.3 | 0.5 | 0.6 | 0.2 |

The most common items named under "other" were backpacks, rifles (soldiers and parades), bouquets and flags. If the list is used again it should add backpack, weapon, and flag or flowers.
