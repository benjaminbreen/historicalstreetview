# Production tags: how each film was made

December 2026. Film-level tags (what kind of film, who filmed it, what it set out to show, gauge, how sure the date is) so each finding can be checked against changes in the kind of footage the corpus holds. Tag definitions are in `codebook.md`.

## Steps

1. `fetch_meta.py` saves each usable film's catalogue record from its archive in `meta/`. Internet Archive and Library of Congress records are all in. 32 Wikimedia Commons records are missing because Commons rate-limited the requests; re-run the script later to fill them in.
2. `tag_rules.py` assigns tags only where the signal is unambiguous (archive collection, a known producer, a gauge named in the record). Output: `rules.json`. It settles the production type for 191 of 447 films and flags 6 conflicts (Jim Hubbard's films sit in a home-movie collection but are activist footage).
3. `run_model.py <model>` tags every film from its catalogue record and frame notes. Output: `model_<model>.json`. Run once with Claude Opus 5.5 on 3 December 2026 ($5.84; chosen without a model test, so future waves should test Haiku 5.5 first). Where the rules fired, Opus agreed on production type for 173 of 191 films. Opus marked 58 films low confidence or unclear.
4. `make_review.py` builds `review.html`. Serve the repo root and open `/pilot/production/review.html`. Each film shows its first usable frame, the archive record, the rule and model tags, and dropdowns. Choices save in the browser; "Download answers" writes `human_tags.json`, which goes in this folder.
5. A second person codes a random 60 films blind, for an agreement figure.
