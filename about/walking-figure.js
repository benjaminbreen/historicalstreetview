// Jamaica Street, Glasgow (1901), sampled at 12 fps from the archive transfer.
// Each tile contains its original frame and a transparent cutout from that frame.
// Offsets put the stabilized cutouts back at their original film coordinates.
const walks = [
  {
    image: "about/media/glasgow-parcels.webp", // 01:00.94–01:01.53
    description: "a boy carrying parcels",
    offsets: [[458,130], [451,132], [444,135], [437,138], [430,140], [423,143], [416,146], [409,149]],
  },
  {
    image: "about/media/glasgow-hat.webp", // 01:21.75–01:22.25
    description: "a woman in a brimmed hat",
    offsets: [[508,152], [503,155], [498,158], [492,160], [487,163], [482,166], [477,169]],
  },
];
const fps = 12;
const columns = 3;
const gutter = 3;

export function createWalkingFigure(figure, film) {
  const reveal = figure.querySelector(".about-reveal");
  const playback = figure.querySelector(".about-playback");
  const caption = figure.querySelector(".about-frame-links");
  const atlas = figure.querySelector("#about-filmstrip");
  const camera = figure.querySelector(".about-camera");
  const street = camera.querySelector(".about-street");
  const walker = camera.querySelector(".about-walker");
  const width = street.width.baseVal.value, height = street.height.baseVal.value;
  const cutWidth = walker.width.baseVal.value, cutHeight = walker.height.baseVal.value;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reduced.matches;
  let walk, frame = 0, visible = false, expanded = false, timer, transition;

  function draw() {
    const sx = frame % columns * (width + cutWidth + 3 * gutter) + gutter;
    const sy = Math.floor(frame / columns) * (height + 2 * gutter) + gutter;
    const [x, y] = walk.offsets[frame];
    street.setAttribute("viewBox", [sx, sy, width, height].join(" "));
    walker.setAttribute("viewBox", [sx + width + gutter, sy, cutWidth, cutHeight].join(" "));
    walker.setAttribute("x", x);
    walker.setAttribute("y", y);
    const scale = height * .92 / cutHeight;
    const dx = width / 2 - scale * (x + cutWidth / 2);
    const dy = height / 2 - scale * (y + cutHeight / 2);
    camera.style.setProperty("--portrait-view", `matrix(${scale},0,0,${scale},${dx},${dy})`);
  }

  function syncPlayback() {
    clearInterval(timer);
    const label = playing ? "Pause animation" : "Play animation";
    playback.setAttribute("aria-label", label);
    playback.title = label;
    playback.classList.toggle("is-paused", !playing);
    if (playing && visible && !document.hidden && !transition && walk) {
      timer = setInterval(() => {
        frame = (frame + 1) % walk.offsets.length;
        draw();
      }, 1000 / fps);
    }
  }

  function setExpanded(on, animate) {
    clearTimeout(transition);
    transition = null;
    expanded = on;
    if (animate && !reduced.matches) {
      figure.classList.add("is-switching");
      transition = setTimeout(() => {
        transition = null;
        figure.classList.remove("is-switching");
        syncPlayback();
      }, 560);
    } else {
      figure.classList.remove("is-switching");
    }
    figure.classList.toggle("is-revealed", on);
    reveal.setAttribute("aria-expanded", String(on));
    const action = on ? "Isolate passerby" : "Show the street";
    figure.querySelector(".about-action").textContent = action;
    reveal.setAttribute("aria-label", action + " · " + walk.description + " in Glasgow, 1901");
    caption.hidden = !on;
    syncPlayback();
  }

  reveal.onclick = () => setExpanded(!expanded, true);
  playback.onclick = () => { playing = !playing; syncPlayback(); };
  reduced.addEventListener("change", () => { playing = !reduced.matches; syncPlayback(); });
  document.addEventListener("visibilitychange", syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(figure);

  return { refresh() {
    if (!film) return;
    const options = walks.filter(candidate => candidate !== walk);
    walk = options[Math.floor(Math.random() * options.length)];
    frame = 0;
    atlas.setAttribute("href", walk.image);
    figure.querySelector(".about-place").textContent = film.city + ", " + film.year;
    figure.querySelector(".about-original").href = film.source_url;
    draw();
    setExpanded(false, false);
    figure.hidden = false;
  } };
}
