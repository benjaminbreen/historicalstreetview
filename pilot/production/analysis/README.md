# Provisional check: do the findings hold once production type is controlled for?

4 December 2026; rerun 5 December after two Santiago street-interview frames were excluded, and again after wave 13 (74 films chosen to fill the gaps this check found; see `docs/sourcing-plan.md`). Uses the unreviewed Opus tags plus the four rulings in `../codebook.md`. Films are grouped as early (camera tests and early actualities), professional, home movie, activist or community, and online video. Films tagged `unclear` (about 8% of people) are dropped from the comparisons that use the group.

`build_people.py` makes one row per verified pedestrian (`people.csv`). `analyse.py` rebuilds each published regression (film-clustered logistic regression, same controls as `summary.box_grounded` in `dataset.json`), then adds production group as a control and fits the period effect within single groups. Full output: `results.json`.

## Results after wave 13

The first column is the published regression on the current data.

| Finding | Published | With production group | Within professional films | Within home movies |
|---|---|---|---|---|
| Men in hats, after 1954 | OR 0.06, p < 0.001 | 0.11, p < 0.001 | 0.11, p < 0.001 | 0.09, p < 0.001 |
| Formal dress, after 1975 | 0.07, p < 0.001 | 0.15, p < 0.001 | 0.16, p < 0.001 | 0.15, p < 0.001 |
| Casual dress, after 1975 | 26.2, p < 0.001 | 12.2, p < 0.001 | 24.2, p < 0.001 | 10.0, p < 0.001 |
| Looking at the camera, 1933 on | 0.47, p < 0.001 | 0.55, p = 0.005 | 0.45, p = 0.002 | 0.99, p = 0.99 |
| Walking alone, 1933–1975 | 0.62, p = 0.024 | 0.89, p = 0.59 | 0.83, p = 0.53 | 1.40, p = 0.43 |
| Lingering, 1933–1975 | 1.37, p = 0.086 | 1.15, p = 0.52 | 1.42, p = 0.22 | 0.77, p = 0.47 |
| Children without an adult, after 1954 (everyday streets) | 0.26, p = 0.007 | 0.35, p = 0.10 | 0.13, p = 0.026 | 0.76, p = 0.74 |
| Children as a share of people, after 1975 | 0.65, p = 0.16 | 0.62, p = 0.17 | 0.46, p = 0.052 | 0.91, p = 0.77 |
| In the roadway, 1912–1932 | 0.23, p = 0.005 | cannot be estimated | no professional films before 1912 | |

Before wave 13 the published column read: walking alone 0.56 (p = 0.009), lingering 1.52 (p = 0.026), children without an adult 0.22 (p = 0.012).

## The four planned tests

The rules were fixed in `docs/sourcing-plan.md` before the wave 13 films were added.

1. **Walking alone, 1933–1975.** Fails. With production group controlled the odds ratio is 0.89 (p = 0.59). Within professional films 0.83 (p = 0.53, 76 films before and 87 during), within home movies 1.40 (p = 0.43).
2. **Lingering, 1933–1975.** Fails. With production group controlled 1.15 (p = 0.52); within professional films 1.42 (p = 0.22), within home movies 0.77 (p = 0.47). Even without the control it is no longer significant (p = 0.086).
3. **Children without an adult, after 1954.** Fails the rule as written. With production group controlled 0.35 (p = 0.10); also leaving out films of the filmer's own family 0.40 (p = 0.23, 93 films). Within professional films the drop is strong (0.13, p = 0.026, 47 films); within home movies there is none (0.76, p = 0.74, 28 films, 77 children).
4. **Roadway, 1900–1919.** Across all films the odds of being in the roadway fall by a factor of 0.09 per decade (p < 0.001, 29 films, camera position controlled). Inside early actualities alone, all of them from 1900–1911, the fall is as steep (0.03 per decade) but rests on 17 films and falls just short of significance (p = 0.051). The drop is not only the switch from early actualities to later kinds of film, but this test cannot settle it.

## Reading

- **Hats, dress and camera gaze hold.** The effects shrink with the control but stay large, and they appear inside professional films and inside home movies separately (camera gaze only among professional films; there are too few early home movies).
- **The mid-century social finding fails its planned test.** Walking alone and lingering lose significance once production group is controlled, and do not appear within either professional films or home movies. Wave 13 added films from both groups to the 1933–1975 window and outside it; the effects shrank rather than grew.
- **Children without an adult fails its planned test** but holds among professional films. Home movies, where children are usually with the family filming them, show no change.
- **The roadway drop appears inside early actualities as well,** with a similar slope, on too few films to pass p < 0.05.
