import { letters } from "./specimens.js?v=57";
import { createWalkingFigure } from "./walking-figure.js";

const svgNS = "http://www.w3.org/2000/svg";

function svg(tag, attrs) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function pick(options, previous) {
  const other = options.filter(option => option !== previous);
  const pool = other.length ? other : options;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function createAboutPage(panel, films, signs, openFrame) {
  const typecase = panel.querySelector(".about-typecase");
  const word = panel.querySelector(".about-letters");
  const card = panel.querySelector(".about-sign");
  const walkingFigure = createWalkingFigure(panel.querySelector(".about-passerby"), films["1901_glasgow_jamaica_st"]);
  const choices = new Map();
  for (const [ch, cuts] of Object.entries(letters)) {
    choices.set(ch, cuts.map(cut => {
      const sign = signs?.items.find(s => s.fid === cut.frame && s.sid === cut.sign);
      return sign && films[sign.film]?.frames.some(frame => frame.frame_num === sign.fn)
        ? { ...cut, sign } : null;
    }).filter(Boolean));
  }
  const lastLetters = new Map();
  let trigger;

  function sourceLink(link, film, frameNum, overlay, id) {
    const frameIndex = film.frames.findIndex(frame => frame.frame_num === frameNum);
    link.href = "#film/" + encodeURIComponent(film.film_id) + "/" + (frameIndex + 1) + "/" + overlay;
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openFrame(link, film, frameIndex, overlay, id);
    };
  }

  function closeSign(restoreFocus = false) {
    if (!trigger) return;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus({ preventScroll: true });
    card.hidden = true;
    card.replaceChildren();
    trigger = null;
  }

  function showSign(button, sign, fromKeyboard) {
    const current = trigger;
    closeSign();
    if (button === current) return;
    trigger = button;
    button.setAttribute("aria-expanded", "true");
    const source = document.createElement("a");
    const img = new Image();
    img.src = sign.img;
    img.alt = sign.text;
    const caption = document.createElement("span");
    caption.textContent = sign.c + ", " + sign.y + " · Open frame →";
    source.append(img, caption);
    sourceLink(source, films[sign.film], sign.fn, "signs", sign.sid);
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Close street sign");
    close.onclick = () => closeSign(true);
    card.append(source, close);
    card.hidden = false;
    if (fromKeyboard) source.focus({ preventScroll: true });
  }

  function drawLetters() {
    closeSign();
    word.replaceChildren();
    const usedFilms = new Set();
    for (const [ch, cuts] of choices) {
      const unique = cuts.filter(cut => !usedFilms.has(cut.sign.film));
      const cut = pick(unique.length ? unique : cuts, lastLetters.get(ch));
      if (!cut) return;
      usedFilms.add(cut.sign.film);
      lastLetters.set(ch, cut);
      const [x, y, w, h] = cut.crop;
      const image = svg("svg", { viewBox: [x,y,w,h].join(" "), "aria-hidden": true, focusable: false });
      image.append(svg("image", { href: cut.img || "media/signs_v2/" + cut.frame + "_s" + cut.sign.sid + ".webp", width: cut.size[0], height: cut.size[1] }));
      const button = document.createElement("button");
      button.type = "button";
      button.style.setProperty("--letter-ratio", w / h);
      button.setAttribute("aria-label", ch + " — show the sign from " + cut.sign.c + ", " + cut.sign.y);
      button.setAttribute("aria-controls", card.id);
      button.setAttribute("aria-expanded", "false");
      button.append(image);
      button.onclick = e => showSign(button, cut.sign, e.detail === 0);
      word.append(button);
    }
    typecase.hidden = false;
    panel.classList.add("has-sign-heading");
  }

  typecase.addEventListener("keydown", event => {
    if (event.key === "Escape" && trigger) { event.stopPropagation(); closeSign(true); }
  });
  document.addEventListener("pointerdown", event => {
    if (trigger && !typecase.contains(event.target) && !event.target.closest("#inspector-overlay")) closeSign();
  });
  return { refresh() { drawLetters(); walkingFigure.refresh(); } };
}
