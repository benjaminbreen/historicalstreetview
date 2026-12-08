#!/usr/bin/env python3
"""Cut a short silent clip for each paired still on the findings page.

Each still in a .diptych block is one coded frame. This script finds the
frame's timestamp in data/dataset.json, cuts a few seconds of the source film
around that moment, and writes media/context/<frame_id>.mp4. The clip stays
inside the shot the still came from: cuts are detected and the window is
trimmed to them. The clip is written in rotated order: it begins on the still
itself, runs to the end of the window, then plays the seconds that led up to
the still. Played on a loop over the still, the picture appears to start
moving, and each pass shows what came before and after.

Usage:
    python3 scripts/build_context_clips.py /path/to/street_raw_videos

The source videos are not in this repo. The folder is searched recursively
for <film_id>.mp4. Existing clips are kept unless --force is given.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "media" / "context"
CLIP_SECONDS = 6.0
LEAD_SECONDS = 2.0      # how much of the clip comes before the still, when the shot allows
MAX_LEAD_SECONDS = 2.6  # the most lead-in to take when the shot ends soon after the still
SEARCH_SECONDS = 10.0   # how far either side of the still to look for cuts
CUT_MIN_SCORE = 0.17    # scene-change score a cut must reach
CUT_RATIO = 1.6         # and how far above the surrounding frames it must stand
WIDTH = 640

FRAME_RE = re.compile(r'class="diptych-frame"[^>]*data-open-film="([^"]+)"[^>]*data-open-frame="(\d+)"')


def shot_bounds(source, t, duration):
    """Return (start, end) of the shot containing time t, within the search window.

    A cut is a frame whose scene-change score is both high and well above the
    scores around it. The second test matters: a busy street scores steadily
    high with no cut, and a cut in dim footage can score low.
    """
    lo = max(0.0, t - SEARCH_SECONDS)
    hi = min(duration, t + SEARCH_SECONDS)
    out = subprocess.run(
        ["ffmpeg", "-v", "info", "-ss", f"{lo:.3f}", "-i", str(source), "-t", f"{hi - lo:.3f}",
         "-vf", "select='gte(scene,0)',metadata=print", "-an", "-f", "null", "-"],
        capture_output=True, text=True).stderr
    times = [lo + float(m) for m in re.findall(r"pts_time:([0-9.]+)", out)]
    scores = [float(m) for m in re.findall(r"scene_score=([0-9.]+)", out)]
    cuts = []
    for when, score in zip(times, scores):
        # Transfers at a higher frame rate repeat frames, which score near zero; leave those out.
        near = sorted(s for w, s in zip(times, scores) if 0.04 < abs(w - when) <= 0.5 and s >= 0.02)
        typical = near[len(near) // 2] if near else 0.0
        if score >= CUT_MIN_SCORE and score >= CUT_RATIO * typical:
            cuts.append(when)
    start = max([c for c in cuts if c <= t - 0.05] + [lo])
    end = min([c for c in cuts if c > t + 0.05] + [hi])
    return start, end


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("raw_dir", type=Path)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    films = {f["film_id"]: f for f in json.loads((ROOT / "data" / "dataset.json").read_text())["films"]}
    html = (ROOT / "index.html").read_text()
    OUT.mkdir(parents=True, exist_ok=True)

    failed = 0
    for film_id, idx in FRAME_RE.findall(html):
        film = films.get(film_id)
        if not film or int(idx) >= len(film["frames"]):
            print(f"skip  {film_id} frame {idx}: not in dataset")
            failed += 1
            continue
        frame = film["frames"][int(idx)]
        dest = OUT / f"{frame['frame_id']}.mp4"
        if dest.exists() and not args.force:
            print(f"keep  {dest.relative_to(ROOT)}")
            continue
        sources = sorted(args.raw_dir.rglob(f"{film_id}.mp4"))
        if not sources:
            print(f"skip  {film_id}: no source video under {args.raw_dir}")
            failed += 1
            continue
        t = float(frame["timestamp_s"])
        shot_start, shot_end = shot_bounds(sources[0], t, float(film["duration_s"]))
        shot_start += 0.12   # stay clear of the frames either side of a cut
        shot_end -= 0.12
        start = max(shot_start, t - LEAD_SECONDS)
        end = min(shot_end, start + CLIP_SECONDS)
        # If the shot ends soon after the still, take a little more lead-in, but not much:
        # the far end of a lead-in is where fades and passing vehicles tend to be.
        start = max(shot_start, t - MAX_LEAD_SECONDS, min(start, end - CLIP_SECONDS))
        start = min(start, t)
        length = max(0.5, end - start)
        look = f"scale='min({WIDTH},iw)':-2,fps=18"
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-t", f"{end - t:.3f}", "-i", str(sources[0])]
        if t - start >= 0.2:
            cmd += ["-ss", f"{start:.3f}", "-t", f"{t - start:.3f}", "-i", str(sources[0]),
                    "-filter_complex", f"[0:v][1:v]concat=n=2:v=1,{look}"]
        else:
            cmd += ["-vf", look]
        cmd += ["-an", "-c:v", "libx264", "-preset", "slow", "-crf", "29", "-pix_fmt", "yuv420p",
                "-movflags", "+faststart", str(dest)]
        subprocess.run(cmd, check=True)
        print(f"wrote {dest.relative_to(ROOT)}  {length:.1f}s ({t - start:.1f}s before the still, {end - t:.1f}s after)  {dest.stat().st_size // 1024} KB")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
