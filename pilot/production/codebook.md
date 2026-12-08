# Codebook: how each film was made

December 2026. Film-level tags for every usable film, so the findings can be checked against changes in the kind of footage the corpus holds. One set of tags per film. Code from the archive's own record first, then the title, then what the frames show.

## production_type

What kind of film this is.

| Value | Meaning | Examples |
|---|---|---|
| `camera_test` | A test by an inventor of motion-picture cameras, made before films were shown to audiences | Le Prince 1888, Friese-Greene 1889–1890, Donisthorpe 1890 |
| `early_actuality` | Short commercial non-fiction view made for paying audiences, up to 1911 | Lumière, Edison, Biograph, R. W. Paul, Mitchell & Kenyon, early Pathé and Gaumont views |
| `travelogue` | Professional film showing a place to audiences elsewhere | Ford Educational Weekly city views, Burton Holmes, "Seeing Paris" |
| `newsreel` | News stories, newsreel outtakes, or television news footage | Universal Newsreel, Polygoon, Pathé, Kinograms, TV B-roll |
| `sponsored_educational` | Industrial, government, promotional or classroom film | Prelinger corporate films, *The City* (1939), Films Division India, road-safety films |
| `art_documentary` | City symphony or short documentary portrait made as a work by a named filmmaker | *Manhatta*, *Regen*, *Man with a Movie Camera*, *Third Avenue El* |
| `feature_documentary` | Feature-length or television documentary made by a professional crew | *Let It Be* (1969), *The Battle of Chile*, Whyte's NOVA episode (1981), *Bill Cunningham New York* |
| `home_movie` | Film or video made by a private person for their own use, including holiday films and camcorder tapes | Prelinger home movies, Center for Home Movies, family Super 8 |
| `stock_or_plate` | Footage shot to be reused inside other productions | Process plates, stock-footage reels |
| `activist_community` | Footage by activists, community media or video collectives, usually of their own events | Jim Hubbard, BAVC, Paper Tiger, community access TV |
| `documentation_project` | Systematic recording for an archive, museum or research collection | Albert Kahn *Archives de la Planète*, museum expedition films, Global Lives Project |
| `research_survey` | Footage shot to study how people use streets | Whyte-style street studies, Regional Plan Association surveys |
| `online_video` | Footage shot to post online | YouTube walking tours, "The Streets of ..." 4K walks |
| `unclear` | The record and title do not settle it | |

## filmer

Who held the camera.

| Value | Meaning |
|---|---|
| `professional` | A paid camera operator working for a company, studio, newsreel, government or sponsor |
| `amateur_visitor` | A private person filming a place they were visiting |
| `amateur_local` | A private person filming the place where they lived |
| `activist_community` | A member of a group filming its own activity or neighbourhood |
| `researcher` | Someone filming for study or a documentation project |
| `unclear` | |

## subject

What the film set out to show. Choose the main one.

| Value | Meaning |
|---|---|
| `street_life` | The street itself and ordinary activity on it |
| `event` | A parade, protest, celebration, ceremony, disaster or its aftermath |
| `sightseeing` | Landmarks and famous views |
| `own_group` | The filmer's own family, friends or tour group |
| `transport` | Vehicles, transit or traffic as such |
| `other` | Something else, such as a factory, a product or a person |
| `unclear` | |

## own_group_in_street

`yes` if the filmer's own family, friends or tour party appear among the people in the street shots, `no` if not, `unclear` if the record and frames cannot tell. This matters for the children finding: a child filmed by their own parent is always "with an adult".

## format

The original gauge or medium: `35mm`, `16mm`, `8mm` (including Super 8 and 9.5mm), `analog_video` (VHS, Hi8, U-matic, analog broadcast), `digital_video` (MiniDV and later), `unclear`.

## date_certainty

How sure the archive is of the year: `exact` (the record gives a day, month or event that fixes the date), `year` (the record gives a year), `circa` (the record gives a range, "ca." or a decade), `unclear` (no date in the record; the year comes from the title or from guessing). Also copy the archive's own date wording into `archive_date`, and set `date_conflict` to `yes` when it disagrees with the corpus year by more than two years.

## Rulings on boundary cases (Ben Breen, 4 December 2026)

- Early actuality ends in 1911. Event footage from 1912 on with no named producer is `newsreel`; a professional city view from 1912 on is `travelogue`.
- A private person filming a political march or demonstration they attended is `activist_community`, not `home_movie`. Parades, festivals and celebrations filmed by private people stay `home_movie`.
- Feature-length and television documentaries are `feature_documentary`, even when their street footage came from research (Whyte).
- Inventors' camera tests of 1888–1890 are `camera_test`.

For analysis, production types are grouped as: camera test and early actuality; professional (newsreel, travelogue, sponsored, art and feature documentary, stock, documentation project, research survey); home movie; activist or community; online video.
