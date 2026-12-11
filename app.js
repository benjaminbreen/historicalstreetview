import { createAboutPage } from "./about/about.js?v=57";
import { createWorkPage, drawPortraitTimeline } from "./work/work.js";
import { createColorPage, drawPalette } from "./color/color.js";
import { createExperimentsPage } from "./experiments/experiments.js?v=1";
import { createFilmAtlas } from "./maps/film-atlas.js";

const SVG_NS = "http://www.w3.org/2000/svg";

// Reusable citation registry — drop data-cite="<key>" on any inline element to auto-generate numbered marginalia + mobile footnotes
const CITATIONS = {
  "mit-pnas-2025": {
    authors: "Salazar-Miranda et al.",
    title: "“Exploring the social life of urban spaces through AI,”",
    work: "PNAS",
    pub: "122, no. 30 (July 2025): e2424662122.",
    url: "https://doi.org/10.1073/pnas.2424662122",
    linkLabel: "doi",
  },
  "whyte-1980": {
    authors: "William H. Whyte,",
    title: "",
    work: "The Social Life of Small Urban Spaces",
    pub: "(Washington, D.C.: Conservation Foundation, 1980).",
    url: "https://archive.org/details/sociallifeofsmal0000whyt",
    linkLabel: "Archive",
  },
  "hillman-1990": {
    authors: "Mayer Hillman, John Adams and John Whitelegg,",
    title: "",
    work: "One False Move: A Study of Children's Independent Mobility",
    pub: "(London: Policy Studies Institute, 1990).",
    url: null,
    linkLabel: null,
  },
  "steinberg-2004": {
    authors: "Neil Steinberg,",
    title: "",
    work: "Hatless Jack: The President, the Fedora, and the Death of the Hat",
    pub: "(New York: Plume, 2004) debunks the JFK myth.",
    url: null,
    linkLabel: null,
  },
  "crane-2000": {
    authors: "Diana Crane,",
    title: "",
    work: "Fashion and Its Social Agendas: Class, Gender, and Identity in Clothing",
    pub: "(Chicago: Univ. of Chicago Press, 2000), ch. 3.",
    url: "https://press.uchicago.edu/ucp/books/book/chicago/F/bo3636592.html",
    linkLabel: "UChicago",
  },
  "clemente-2014": {
    authors: "Deirdre Clemente,",
    title: "",
    work: "Dress Casual: How College Students Redefined American Style",
    pub: "(Chapel Hill: Univ. of North Carolina Press, 2014).",
    url: "https://uncpress.org/book/9781469614076/dress-casual/",
    linkLabel: "UNC Press",
  },
  "gunning-1986": {
    authors: "Tom Gunning,",
    title: "“The Cinema of Attraction: Early Film, Its Spectator and the Avant-Garde,”",
    work: "Wide Angle",
    pub: "8, nos. 3–4 (1986): 63–70.",
    url: null,
    linkLabel: null,
  },
  "toulmin-2006": {
    authors: "Vanessa Toulmin,",
    title: "",
    work: "Electric Edwardians: The Films of Mitchell and Kenyon",
    pub: "(London: British Film Institute, 2006).",
    url: "https://archive.org/details/electricedwardia0000toul_h7u1",
    linkLabel: "Archive",
  },
  "mcshane-tarr-2007": {
    authors: "Clay McShane and Joel A. Tarr,",
    title: "",
    work: "The Horse in the City: Living Machines in the Nineteenth Century",
    pub: "(Baltimore: Johns Hopkins Univ. Press, 2007).",
    url: "https://press.jhu.edu/books/title/10427/horse-city",
    linkLabel: "JHU Press",
  },
  "norton-2008": {
    authors: "Peter D. Norton,",
    title: "",
    work: "Fighting Traffic: The Dawn of the Motor Age in the American City",
    pub: "(Cambridge, MA: MIT Press, 2008).",
    url: "https://mitpress.mit.edu/9780262516129/fighting-traffic/",
    linkLabel: "MIT Press",
  },
  "fhwa-mv200": {
    authors: "Federal Highway Administration,",
    title: "Table MV-200: State Motor-Vehicle Registrations, 1900–1995,",
    work: "Highway Statistics Summary to 1995",
    pub: "(U.S. DOT).",
    url: "https://www.fhwa.dot.gov/ohim/summary95/mv200.pdf",
    linkLabel: "FHWA PDF",
  },
  "cutting-2011": {
    authors: "James E. Cutting et al.,",
    title: "“Quicker, faster, darker: Changes in Hollywood film over 75 years,”",
    work: "i-Perception",
    pub: "2, no. 6 (2011): 569–576.",
    url: "https://doi.org/10.1068/i0441aap",
    linkLabel: "doi",
  },
};

const HERO_ERA_BUCKETS = [
  { label: "1888–1904", lo: 1888, hi: 1904 },
  { label: "1905–1919", lo: 1905, hi: 1919 },
  { label: "1920–1929", lo: 1920, hi: 1929 },
  { label: "1930–1944", lo: 1930, hi: 1944 },
  { label: "1945–1954", lo: 1945, hi: 1954 },
  { label: "1955–1964", lo: 1955, hi: 1964 },
  { label: "1965–1979", lo: 1965, hi: 1979 },
  { label: "1980–1999", lo: 1980, hi: 1999 },
];

const SOCIAL_SPECIMENS = [
  {
    film_id: "1896_london_westminster",
    frame_idx: 1,
    stat: "5 solo · 6/6 moving",
    cls: "accent-teal",
    cap: "Westminster Bridge commuters striding briskly past the camera at the birth of cinema.",
  },
  {
    film_id: "1968_nyc_lincoln_center",
    frame_idx: 0,
    stat: "8/8 in groups · lingering",
    cls: "accent-amber",
    cap: "Mid-century street sociability: neighbors and children gathered together on a Manhattan stoop.",
  },
  {
    film_id: "2010_nyc_cunningham",
    frame_idx: 2,
    stat: "6/6 solo · 4/6 moving",
    cls: "accent-teal",
    cap: "Return to the brisk solo sidewalk: passersby crossing Midtown on their own.",
  },
];

const HAT_SPECIMENS = [
  {
    film_id: "1906_nyc_ellis_island",
    frame_idx: 0,
    stat: "4/4 boxed men hatted",
    cls: "",
    cap: "Every resolved man on Billy Bitzer's 1906 Ellis Island dock wears a cap or hat.",
  },
  {
    film_id: "1940_nyc_around_world",
    frame_idx: 1,
    stat: "3/3 boxed men hatted",
    cls: "",
    cap: "Fedoras remain standard outdoor dress on 1940 Manhattan sidewalks.",
  },
  {
    film_id: "1960_brussels_demo",
    frame_idx: 0,
    stat: "0/9 boxed men hatted",
    cls: "accent-red",
    cap: "July 1960: six months before Kennedy's inauguration, every foreground man is bareheaded.",
  },
  {
    film_id: "2005_tokyo_ginza_walk",
    frame_idx: 1,
    stat: "0/4 boxed men hatted",
    cls: "accent-teal",
    cap: "Modern bareheaded baseline across Ginza, matching North America and Europe.",
  },
];

const CHILD_SPECIMENS = [
  { film_id: "1902_wigan_living", frame_idx: 1, cls: "accent-red", cap: "Boys move through a crowded Wigan street with no adult minding them." },
  { film_id: "1947_amsterdam_traffic_brigade", frame_idx: 3, cls: "accent-red", cap: "Amsterdam schoolchildren line up beside a boy on traffic duty; no adult is with them." },
  { film_id: "1970_montreal_super8_streets", frame_idx: 4, cls: "accent-teal", cap: "Children on a Montreal sidewalk walk with a woman in a nun's habit." },
  { film_id: "2006_sao_paulo_streets_glp", frame_idx: 4, cls: "accent-teal", cap: "At a São Paulo street market, a baby rides in a stroller pushed by an adult." },
];

const VIEWS = ["findings", "archive", "signs", "work", "color", "wardrobe", "compare", "method", "cameos", "about", "experiments"];

let DATA = null;
let archiveAtlas;
let aboutPage;
let workPage;
let OCC = null;
let colorPage;
let experimentsPage;
let COLORS = null;
let aboutSourceLink;
let WARDROBE = null;
let WARDROBE_MAP = {};
let SIGNS_DATA = null;
let SIGN_BOX_MAP = {};
let CAMEOS = null;
let FILM_MAP = {};
let BOX_MAP = {};
let X_MIN = 1886;
let X_MAX = 2026;
let YEAR_TICKS = [1888, 1905, 1920, 1935, 1950, 1965, 1980, 1995, 2010, 2024];

const STATE = {
  view: "findings",
  archiveMode: "grid",
  archiveCity: null,
  wardrobeCat: "all",
  wardrobeItemKey: null,
  wardrobeDedupe: "one_per_film",
  signCat: "all",
  highlightBoxId: null,
  highlightSignId: null,
  sortKey: "year",
  sortDir: 1,
  filteredFilms: [],
  inspectorFilmId: null,
  inspectorFrameIdx: 0,
  inspectorClipMode: false,
  inspectorShowT1: false,
  inspectorZoomed: false,
  overlays: { figures: false, hats: false, social: false, motion: false, signs: false },
  heroClipIds: [],
  /* The hero clips play on load unless the visitor asks for less motion or less data. */
  heroAllPlaying: !(matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData)),
  socialSpecMode: "social",
  socialSpecBoxes: true,
  hatSpecBoxes: true,
  motorEra: null,
  comparePlaying: true,
};

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  for (const ch of children) {
    if (typeof ch === "string") node.appendChild(document.createTextNode(ch));
    else if (ch) node.appendChild(ch);
  }
  return node;
}

// Colours given as var(--token) go into the style attribute, where CSS variables
// resolve, so charts follow the light/dark theme without being redrawn.
const SVG_PAINT_PROPS = new Set(["fill", "stroke", "stop-color"]);

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  const paint = [];
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    const str = String(v);
    if (SVG_PAINT_PROPS.has(k) && str.startsWith("var(")) paint.push([k, str]);
    else node.setAttribute(k, str);
  }
  // After the loop, so a `style` attribute in attrs cannot wipe these out
  paint.forEach(([k, v]) => node.style.setProperty(k, v));
  if (text !== null) node.textContent = text;
  return node;
}

// ---------- Light / dark theme ----------
// index.html sets data-theme before first paint; this wires up the button.
// A saved choice wins; with none saved, the page follows the system setting.
const THEME_KEY = "sa-theme";
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function currentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme, { animate = false } = {}) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-switching");
    clearTimeout(applyTheme.timer);
    applyTheme.timer = setTimeout(() => root.classList.remove("theme-switching"), 260);
  }
  root.dataset.theme = theme;
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.title = `${label} (D)`;
  }
}

function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }
  applyTheme(next, { animate: true });
}

function initThemeToggle() {
  applyTheme(currentTheme());
  document.getElementById("theme-toggle")?.addEventListener("click", toggleTheme);
  systemDark.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
    if (!saved) applyTheme(e.matches ? "dark" : "light", { animate: true });
  });
}
initThemeToggle();

function pct(v, digits = 0) {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return `${(v * 100).toFixed(digits)}%`;
}

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showTooltip(evt, title, lines) {
  const tt = document.getElementById("chart-tooltip");
  tt.innerHTML = `<div class="tt-title">${esc(title)}</div>${lines.map((l) => `<div class="tt-mono">${esc(l)}</div>`).join("")}`;
  tt.hidden = false;
  const pad = 14;
  let x = evt.clientX + pad;
  let y = evt.clientY + pad;
  const r = tt.getBoundingClientRect();
  if (x + r.width > window.innerWidth - 10) x = evt.clientX - r.width - pad;
  if (y + r.height > window.innerHeight - 10) y = evt.clientY - r.height - pad;
  tt.style.left = `${Math.max(8, x)}px`;
  tt.style.top = `${Math.max(8, y)}px`;
}

function hideTooltip() {
  document.getElementById("chart-tooltip").hidden = true;
}

function computeAxisDomain() {
  const years = DATA.films.map((f) => f.year);
  const minY = Math.min(...years);
  const maxY = Math.max(...years);
  X_MIN = minY - 2;
  X_MAX = maxY + 2;
  if (maxY - minY > 100) {
    YEAR_TICKS = [1888, 1905, 1920, 1935, 1950, 1965, 1980, 1995, 2010, 2024];
  } else {
    YEAR_TICKS = [1888, 1905, 1915, 1925, 1935, 1945, 1955, 1965, 1975];
  }
}

// withHatFrames adds the film's targeted hat-only frames (Wave 12 on); only hat measures use them.
function getFilmSubsetMetric(film, pred, numFn, denFn, minDen = 5, withHatFrames = false) {
  const base = withHatFrames ? film.frames.concat(film.hat_frames || []) : film.frames;
  const frs = base.filter((fr) => fr.usable_outdoor_street && fr.sampling !== "dense" && pred(fr, film));
  const num = frs.reduce((s, fr) => s + numFn(fr), 0);
  const den = frs.reduce((s, fr) => s + denFn(fr), 0);
  return { num, den, rate: den >= minDen ? num / den : null };
}

function sourceLabel(src) {
  if (src === "ia") return "Internet Archive";
  if (src === "loc") return "Library of Congress";
  if (src === "commons") return "Wikimedia Commons";
  if (src === "nara") return "National Archives";
  return src || "Source archive";
}

function fmtP(p) {
  if (p === null || p === undefined) return "—";
  return p < 0.0001 ? "p < 0.0001" : `p = ${p.toFixed(4)}`;
}

// Fritsch-Carlson monotone cubic spline (smooth curves that never overshoot [0, 1])
function monotoneSplinePath(pts) {
  if (!pts.length) return "";
  if (pts.length === 1) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  if (pts.length === 2) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)} L${pts[1].x.toFixed(1)},${pts[1].y.toFixed(1)}`;
  const n = pts.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x || 1;
    d.push((pts[i + 1].y - pts[i].y) / dx);
  }
  const m = [d[0]];
  for (let i = 1; i < n - 1; i++) {
    m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  }
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const t = 3 / h;
        m[i] = t * a * d[i];
        m[i + 1] = t * b * d[i];
      }
    }
  }
  let path = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const dx = (pts[i + 1].x - pts[i].x) / 3;
    const cp1x = pts[i].x + dx;
    const cp1y = pts[i].y + m[i] * dx;
    const cp2x = pts[i + 1].x - dx;
    const cp2y = pts[i + 1].y - m[i + 1] * dx;
    path += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${pts[i + 1].x.toFixed(1)},${pts[i + 1].y.toFixed(1)}`;
  }
  return path;
}

function drawPrivacyPauseBand(svg, xScale, M, ih, compact = false, showLabel = true) {
  const x1 = xScale(2010);
  const x2 = xScale(2019);
  if (x2 <= x1 + 6) return;
  svg.appendChild(svgEl("rect", {
    x: x1, y: M.top, width: x2 - x1, height: ih,
    fill: "var(--c-band)", opacity: "0.24", "pointer-events": "none",
  }));
  [x1, x2].forEach((bx) => {
    svg.appendChild(svgEl("line", {
      x1: bx, x2: bx, y1: M.top, y2: M.top + ih,
      stroke: "var(--c-band-line)", "stroke-width": 0.9, "stroke-dasharray": "2 3", "pointer-events": "none",
    }));
  });
  if (!showLabel) return;
  svg.appendChild(svgEl("text", {
    x: x2 - 2,
    y: M.top + 11,
    "text-anchor": "end",
    fill: "var(--c-band-text)",
    "font-family": "Overpass Mono, monospace",
    "font-size": compact ? 7.6 : 8.2,
    "pointer-events": "none",
  }, compact ? "2010–19 pause" : "2010–19 · privacy pause"));
}

function drawEraCurve(svg, eras, xScale, yScale, color, opts = {}) {
  const { dash = null, offsetX = 0, showCI = true, showLabels = true, labelDy = -11, labelSize = 10.2, peakLabelsOnly = false } = opts;
  const pts = [];
  eras.forEach((e) => {
    if (e.rate === null || e.rate === undefined) return;
    const mid = e.mid_year !== undefined ? e.mid_year : (e.start + e.end) / 2;
    const x = xScale(mid) + offsetX;
    const y = yScale(e.rate);
    const lo = e.ci_lo ?? e.ci_low;
    const hi = e.ci_hi ?? e.ci_high;
    const isModern = (e.end !== undefined ? e.end : mid) > 2009;
    pts.push({ x, y, e, isModern, yHi: hi !== undefined && hi !== null ? yScale(hi) : null, yLo: lo !== undefined && lo !== null ? yScale(lo) : null });
  });
  if (!pts.length) return;

  const archivalPts = pts.filter((p) => !p.isModern);
  const modernPts = pts.filter((p) => p.isModern);

  const drawRibbon = (segPts, opacity) => {
    if (!showCI || segPts.length < 2) return;
    const upper = segPts.map((p) => ({ x: p.x, y: p.yHi ?? p.y }));
    const lower = [...segPts].reverse().map((p) => ({ x: p.x, y: p.yLo ?? p.y }));
    const upperPath = monotoneSplinePath(upper);
    const lowerPath = monotoneSplinePath(lower).replace(/^M/, "L");
    svg.appendChild(
      svgEl("path", {
        d: `${upperPath} ${lowerPath} Z`,
        fill: color,
        "fill-opacity": String(opacity),
        stroke: "none",
        "pointer-events": "none",
      })
    );
  };

  // Continuous solid spline strictly across densely sampled 1888–2009 archival eras
  if (archivalPts.length >= 2) {
    drawRibbon(archivalPts, 0.10);
    svg.appendChild(
      svgEl("path", {
        d: monotoneSplinePath(archivalPts),
        fill: "none",
        stroke: color,
        "stroke-width": 2.4,
        "stroke-linecap": "round",
        "stroke-dasharray": dash || "",
        "pointer-events": "none",
      })
    );
  }

  // Post-2009 contemporary reference connected via honest dashed bridge across the 2010–2019 privacy pause
  if (modernPts.length) {
    const bridgePts = archivalPts.length ? [archivalPts[archivalPts.length - 1], ...modernPts] : modernPts;
    if (bridgePts.length >= 2) {
      drawRibbon(bridgePts, 0.055);
      svg.appendChild(
        svgEl("path", {
          d: monotoneSplinePath(bridgePts),
          fill: "none",
          stroke: color,
          "stroke-width": 2.0,
          "stroke-opacity": "0.72",
          "stroke-linecap": "round",
          "stroke-dasharray": dash ? "2 4" : "3.5 4.5",
          "pointer-events": "none",
        })
      );
    }
  }

  // With many series on a small screen, label only each line's peak and latest value
  const peakIdx = pts.reduce((best, p, i) => (p.e.rate > pts[best].e.rate ? i : best), 0);
  // Clean circular era nodes (filled for 1888–2009 archival, open-ring for 2010–2024 reference)
  pts.forEach(({ x, y, e, isModern }, idx) => {
    svg.appendChild(
      svgEl("circle", {
        cx: x,
        cy: y,
        r: isModern ? 3.5 : 3.7,
        fill: isModern ? "var(--paper)" : color,
        stroke: isModern ? color : "var(--paper)",
        "stroke-width": isModern ? 2.1 : 1.8,
        "pointer-events": "none",
      })
    );
    if (showLabels && (!peakLabelsOnly || idx === peakIdx || idx === pts.length - 1)) {
      let ly = y + labelDy < 20 ? y + 17 : y + labelDy;
      // Keep labels off the x-axis tick labels
      const floorY = yScale(0);
      if (ly > floorY - 3) ly = y - 9;
      // Skip a label that would overlap one already drawn (by any series)
      const text = `${Math.round(e.rate * 100)}%`;
      const bw = text.length * labelSize * 0.62;
      const box = { x1: x - bw / 2 - 2, x2: x + bw / 2 + 2, y1: ly - labelSize, y2: ly + 2 };
      svg.__labelBoxes = svg.__labelBoxes || [];
      if (svg.__labelBoxes.some((b) => box.x1 < b.x2 && box.x2 > b.x1 && box.y1 < b.y2 && box.y2 > b.y1)) return;
      svg.__labelBoxes.push(box);
      svg.appendChild(
        svgEl(
          "text",
          {
            x,
            y: ly,
            "text-anchor": "middle",
            fill: color,
            "fill-opacity": isModern ? "0.84" : "1",
            stroke: "var(--paper)",
            "stroke-width": 3.8,
            "paint-order": "stroke",
            "font-family": "Overpass Mono, monospace",
            "font-size": labelSize,
            "font-weight": 500,
            "pointer-events": "none",
          },
          text
        )
      );
    }
  });
}

// An era's rate as a whole percent (or with decimals), for footnotes
function eraPct(series, era, digits = 0) {
  const e = series?.eras?.find((x) => x.era === era);
  return e && e.rate !== null && e.rate !== undefined ? pct(e.rate, digits) : "—";
}

// Countries outside the U.S. with at least one coded man (the hat region chart)
function intlHatCountries() {
  const set = new Set();
  DATA.films.forEach((film) => {
    if (film.region_group === "USA") return;
    if (film.frames.concat(film.hat_frames || []).some((fr) => fr.usable_outdoor_street && fr.sampling !== "dense" && (fr.men_hatted || 0) + (fr.men_bareheaded || 0) > 0)) set.add(film.country);
  });
  return set.size;
}

// Legend text built from the plotted eras: first era → 1933–75 range → last era
function eraArc(eras) {
  const p = (r) => Math.round(r * 100);
  const mid = eras.filter((e) => e.start >= 1933 && e.end <= 1975).map((e) => p(e.rate));
  const lo = Math.min(...mid);
  const hi = Math.max(...mid);
  const first = eras[0];
  const last = eras[eras.length - 1];
  return `${p(first.rate)}% → ${lo === hi ? lo : `${lo}–${hi}`}% in 1933–75 → ${p(last.rate)}% in ${last.start}–${String(last.end).slice(2)}`;
}

/* ==================== RESPONSIVE CHART FRAME ====================
   On phones the Findings charts are redrawn at the container's real width,
   so text stays at a readable size instead of shrinking with a 924px drawing. */
const COMPACT_CHART_QUERY = "(max-width: 760px)";
const PAUSE_NOTE = " Shaded years: the 2010–19 collection pause.";
const RESPONSIVE_CHARTS = new Map();
let chartResizeObserver = null;

function registerResponsiveChart(container, fullW, redraw) {
  RESPONSIVE_CHARTS.set(container, { fullW, redraw });
  if (!chartResizeObserver) {
    chartResizeObserver = new ResizeObserver(() => requestAnimationFrame(() => {
      const compact = matchMedia(COMPACT_CHART_QUERY).matches;
      RESPONSIVE_CHARTS.forEach(({ fullW: fw, redraw: draw }, node) => {
        if (!node.clientWidth) return;
        const expected = compact ? Math.max(300, Math.round(node.clientWidth)) : fw;
        const svg = node.querySelector(":scope > svg");
        if (!svg || Math.abs(svg.viewBox.baseVal.width - expected) > 1) draw();
      });
    }));
  }
  chartResizeObserver.observe(container);
}

function chartFrame(container, { W: fullW, H: fullH, M: fullM, compactH = 300, yMax = 1 }, redraw) {
  const compact = matchMedia(COMPACT_CHART_QUERY).matches;
  const W = compact ? Math.max(300, Math.round(container.clientWidth || 340)) : fullW;
  const H = compact ? compactH : fullH;
  const M = compact ? { top: 30, right: 12, bottom: 30, left: 40 } : fullM;
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  registerResponsiveChart(container, fullW, redraw);
  return {
    compact, W, H, M, iw, ih,
    xScale: (yr) => M.left + ((yr - X_MIN) / (X_MAX - X_MIN)) * iw,
    yScale: (r) => M.top + (1 - Math.min(1, Math.max(0, r / yMax))) * ih,
    axisText: { fill: compact ? "var(--ink-2)" : "var(--ink-3)", "font-family": "Overpass Mono, monospace", "font-size": compact ? 11.5 : 10 },
    yearTicks: compact ? YEAR_TICKS.filter((_, i) => i % 3 === 0 || i === YEAR_TICKS.length - 1) : YEAR_TICKS,
    labelSize: compact ? 11 : 10.2,
    annotSize: compact ? 11 : 9.2,
    dotScale: compact ? 0.72 : 1,
  };
}

function drawPercentAxes(svg, f, { ticks = [0, 0.25, 0.5, 0.75, 1], dashMid = true } = {}) {
  ticks.forEach((v) => {
    const y = f.yScale(v);
    const mid = dashMid && v === 0.5;
    svg.appendChild(svgEl("line", { x1: f.M.left, x2: f.W - f.M.right, y1: y, y2: y, stroke: mid ? "var(--c-grid-mid)" : "var(--c-grid)", "stroke-dasharray": mid ? "3 4" : "" }));
    svg.appendChild(svgEl("text", { x: f.M.left - (f.compact ? 6 : 10), y: y + 3.5, "text-anchor": "end", ...f.axisText }, `${Math.round(v * 100)}%`));
  });
  f.yearTicks.forEach((yr) => {
    const x = f.xScale(yr);
    svg.appendChild(svgEl("line", { x1: x, x2: x, y1: f.M.top + f.ih, y2: f.M.top + f.ih + 4, stroke: "var(--c-tick)" }));
    svg.appendChild(svgEl("text", { x, y: f.M.top + f.ih + 18, "text-anchor": "middle", ...f.axisText }, String(yr)));
  });
}

// Desktop: a quiet legend inside the SVG. Phones: an HTML legend under the chart that wraps.
function drawChartLegend(container, svg, items, f, { spacing = 5.6, gap = 26 } = {}) {
  if (f.compact) {
    const legend = el("div", { class: "motor-legend chart-legend" });
    items.forEach((it) => {
      const key = el("span", { class: "motor-legend-item", text: it.t });
      key.style.setProperty("--series-color", it.c);
      key.classList.toggle("is-dashed", !!it.dash);
      key.classList.toggle("is-dot", !!it.dot);
      legend.append(key);
    });
    container.append(legend);
    return;
  }
  const legY = f.H - 8;
  items.reduce((lx, it) => {
    svg.appendChild(svgEl("circle", { cx: lx + 3.5, cy: legY - 3, r: 3.2, fill: it.c }));
    svg.appendChild(svgEl("text", { x: lx + 11, y: legY, fill: "var(--c-label)", "font-family": "Overpass, sans-serif", "font-size": 10.5 }, it.t));
    return lx + it.t.length * spacing + gap;
  }, f.M.left);
}

function buildSpecimenBoxSvg(entry, mode = "hats") {
  const boxes = entry ? entry.boxes.filter((b) => b.valid_person !== false) : [];
  const W = entry?.width || 800;
  const H = entry?.height || 600;
  const svg = svgEl("svg", { class: "specimen-svg", viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
  if (!boxes.length) return svg;

  const boxById = {};
  boxes.forEach((b) => { boxById[b.id] = b; });

  if (mode === "social") {
    const drawn = new Set();
    boxes.forEach((b) => {
      if (b.social !== "group" || !b.paired_with) return;
      b.paired_with.forEach((pid) => {
        const other = boxById[pid];
        if (!other) return;
        const key = [Math.min(b.id, pid), Math.max(b.id, pid)].join("-");
        if (drawn.has(key)) return;
        drawn.add(key);
        const x1 = ((b.box[0] + b.box[2]) / 2) * W;
        const y1 = b.box[1] * H;
        const x2 = ((other.box[0] + other.box[2]) / 2) * W;
        const y2 = other.box[1] * H;
        svg.appendChild(svgEl("path", {
          d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)},${(Math.min(y1, y2) - 22).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
          fill: "none",
          stroke: "#f59e0b",
          "stroke-width": 2.4,
          "stroke-dasharray": "5 4",
          opacity: "0.9",
        }));
      });
    });
  }

  boxes.forEach((b) => {
    const [bx1, by1, bx2, by2] = [b.box[0] * W, b.box[1] * H, b.box[2] * W, b.box[3] * H];
    if (mode === "hats") {
      // The hat counts cover adult men only, so only men are marked
      if (b.sex_age && b.sex_age !== "man") return;
      // Subtle figure outline + crisp pink hat / dashed bareheaded head box
      svg.appendChild(svgEl("rect", {
        x: bx1, y: by1, width: Math.max(4, bx2 - bx1), height: Math.max(4, by2 - by1),
        fill: "none", stroke: "#c084fc", "stroke-width": 1.6, opacity: "0.55",
      }));
      const hb = b.hat_box || b.head_box;
      if (hb) {
        const [hx1, hy1, hx2, hy2] = [hb[0] * W, hb[1] * H, hb[2] * W, hb[3] * H];
        const isHat = b.headwear === "hatted";
        const isBare = b.headwear === "bareheaded";
        const col = isHat ? "#f472b6" : isBare ? "#cbd5e1" : "#94a3b8";
        svg.appendChild(svgEl("rect", {
          x: hx1, y: hy1, width: Math.max(4, hx2 - hx1), height: Math.max(4, hy2 - hy1),
          fill: isHat ? "#f472b6" : "none", "fill-opacity": isHat ? "0.22" : "0",
          stroke: col, "stroke-width": isHat ? 3 : 2.2, "stroke-dasharray": isHat ? "" : "5 4",
        }));
      }
      return;
    }

    if (mode === "children") {
      const isChild = b.sex_age === "child";
      svg.appendChild(svgEl("rect", {
        x: bx1, y: by1, width: Math.max(4, bx2 - bx1), height: Math.max(4, by2 - by1),
        fill: isChild ? "#f472b6" : "none", "fill-opacity": isChild ? "0.14" : "0",
        stroke: isChild ? "#f472b6" : "#e7e5e4", "stroke-width": isChild ? 3 : 1.4, opacity: isChild ? "1" : "0.45",
      }));
      return;
    }
    let stroke = "#c084fc";
    let dash = "";
    if (mode === "social") {
      if (b.social === "solo") stroke = "#2dd4bf";
      else if (b.social === "group") stroke = "#f59e0b";
      else { stroke = "#a8a29e"; dash = "6 4"; }
    } else if (mode === "motion") {
      if (b.motion === "lingering") stroke = "#fb923c";
      else if (b.motion === "moving") stroke = "#2dd4bf";
      else { stroke = "#a8a29e"; dash = "6 4"; }
    }
    svg.appendChild(svgEl("rect", {
      x: bx1, y: by1, width: Math.max(4, bx2 - bx1), height: Math.max(4, by2 - by1),
      fill: stroke, "fill-opacity": "0.10",
      stroke, "stroke-width": 2.8, "stroke-dasharray": dash,
    }));
  });
  return svg;
}

function attachCrosshair(svg, M, W, H, ih) {
  const line = svgEl("line", {
    x1: M.left,
    x2: M.left,
    y1: M.top,
    y2: M.top + ih,
    stroke: "var(--c-tick)",
    "stroke-width": 1,
    "stroke-dasharray": "2 3",
    opacity: "0",
    "pointer-events": "none",
  });
  svg.appendChild(line);
  return {
    moveTo(cx) {
      line.setAttribute("x1", cx);
      line.setAttribute("x2", cx);
      line.setAttribute("opacity", "0.85");
    },
    hide() {
      line.setAttribute("opacity", "0");
    },
  };
}

/* ==================== NAVIGATION & HASH ROUTING ==================== */
function closeStudiesMenu() {
  const btn = document.getElementById("nav-studies-btn");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function closeMobileMenu() {
  closeStudiesMenu();
  const toggle = document.getElementById("mobile-menu");
  if (toggle.getAttribute("aria-expanded") === "false") return;
  const nav = document.getElementById("primary-nav");
  if (nav.contains(document.activeElement) && toggle.offsetWidth) toggle.focus({ preventScroll: true });
  toggle.setAttribute("aria-expanded", "false");
}

function setView(viewName, pushHash = true) {
  closeMobileMenu();
  if (viewName !== "compare" && typeof stopTimeMachineAuto === "function") stopTimeMachineAuto();
  if (!VIEWS.includes(viewName)) viewName = "findings";
  const enteringAbout = viewName === "about" && STATE.view !== "about";
  STATE.view = viewName;

  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === viewName);
    if (b.dataset.view === viewName) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-view-panel]").forEach((sec) => {
    const active = sec.dataset.viewPanel === viewName;
    sec.hidden = !active;
    sec.classList.toggle("active", active);
  });

  if (viewName === "work" && OCC) workPage ||= createWorkPage(document.getElementById("view-work"), OCC, WORK_API);
  if (viewName === "color" && COLORS) colorPage ||= createColorPage(document.getElementById("view-color"), COLORS, WORK_API);
  if (viewName === "experiments" && !experimentsPage) {
    experimentsPage = fetch("data/cinemetrics.json?v=1")
      .then((r) => r.json())
      .then((d) => createExperimentsPage(document.getElementById("view-experiments"), d))
      .catch((err) => { experimentsPage = null; console.error(err); });
  }
  if (enteringAbout) {
    aboutPage ||= createAboutPage(document.getElementById("view-about"), FILM_MAP, SIGNS_DATA && { items: [...(SIGNS_DATA.about_items || []), ...SIGNS_DATA.items] }, openAboutFrame);
    aboutPage.refresh();
  }
  if (pushHash && !STATE.inspectorFilmId) {
    const targetHash = viewName === "archive" && STATE.archiveMode === "map" ? "#archive/map" : `#${viewName}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function setArchiveMode(mode, updateHash = true) {
  STATE.archiveMode = mode;
  document.querySelectorAll("#archive-mode-switch .mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.amode === mode);
  });
  ["grid", "table", "map"].forEach((m) => {
    document.getElementById(`archive-panel-${m}`).hidden = m !== mode;
  });
  if (mode === "map") renderWorldMap();
  if (updateHash && STATE.view === "archive" && !STATE.inspectorFilmId) {
    history.replaceState(null, "", mode === "map" ? "#archive/map" : "#archive");
  }
}

function syncFromHash() {
  const raw = window.location.hash.replace(/^#/, "");
  if (raw.startsWith("findings/")) {
    const id = decodeURIComponent(raw.slice(9));
    if (document.getElementById(id)?.matches("#view-findings .finding-block")) {
      if (STATE.inspectorFilmId) closeInspector(false);
      goToFinding(id, false);
      return;
    }
  }
  if (raw.startsWith("method-")) {
    const section = document.getElementById(raw);
    if (section?.matches("#view-method .method-reading > section")) {
      if (STATE.inspectorFilmId) closeInspector(false);
      setView("method", false);
      section.scrollIntoView();
      return;
    }
  }
  if (raw === "archive/map") {
    if (STATE.inspectorFilmId) closeInspector(false);
    setView("archive", false);
    setArchiveMode("map", false);
    return;
  }
  if (raw.startsWith("film/")) {
    const parts = raw.slice(5).split("/");
    const fid = decodeURIComponent(parts[0] || "");
    const fnum = parts[1] ? parseInt(parts[1], 10) : 1;
    const ov = parts[2] || "";
    if (FILM_MAP[fid]) {
      const film = FILM_MAP[fid];
      const byNum = film.frames.findIndex((fr) => fr.frame_num === fnum);
      const fIdx = byNum >= 0 ? byNum : Math.max(0, Math.min(film.frames.length - 1, (Number.isFinite(fnum) ? fnum : 1) - 1));
      if (["figures", "hats", "social", "motion", "signs"].includes(ov)) {
        STATE.overlays = { figures: ov === "figures", hats: ov === "hats", social: ov === "social", motion: ov === "motion", signs: ov === "signs" };
      }
      openInspector(fid, fIdx, false);
      return;
    }
  }
  if (raw.startsWith("wardrobe/")) {
    const itemKey = decodeURIComponent(raw.slice(9));
    if (STATE.inspectorFilmId) closeInspector(false);
    setView("wardrobe", false);
    if (WARDROBE_MAP[itemKey]) {
      openWardrobeItem(itemKey, false);
    } else {
      closeWardrobeItem(false);
    }
    return;
  }
  if (VIEWS.includes(raw)) {
    if (STATE.inspectorFilmId) closeInspector(false);
    setView(raw, false);
    if (raw === "wardrobe") closeWardrobeItem(false);
  }
}

/* ==================== FINDINGS VIEW ==================== */
function pickHeroClipIds(prevIds = []) {
  return HERO_ERA_BUCKETS.map((bkt, idx) => {
    const pool = DATA.films.filter((f) => f.clip_rel && f.usable_frames > 0 && f.year >= bkt.lo && f.year <= bkt.hi);
    if (!pool.length) return null;
    const alt = pool.length > 1 && prevIds[idx] ? pool.filter((f) => f.film_id !== prevIds[idx]) : pool;
    const pick = alt[Math.floor(Math.random() * alt.length)];
    return pick.film_id;
  }).filter(Boolean);
}

function renderHeroFilmstrip() {
  const fs = document.getElementById("hero-filmstrip");
  fs.innerHTML = "";
  STATE.heroClipIds.forEach((id, idx) => {
    const film = FILM_MAP[id];
    if (!film) return;
    const bkt = HERO_ERA_BUCKETS[idx];
    const poster = (film.frames.find((fr) => fr.usable_outdoor_street) || film.frames[0]).rel_path;
    const vid = film.clip_rel
      ? el("video", { src: film.clip_rel, muted: "", loop: "", playsinline: "", preload: "metadata" })
      : null;
    if (vid) vid.muted = true;

    const tile = el(
      "button",
      {
        type: "button",
        class: `clip-tile${STATE.heroAllPlaying ? " is-playing" : ""}`,
        onClick: () => openInspector(film.film_id),
        onMouseenter: () => {
          if (vid && !STATE.heroAllPlaying) vid.play().catch(() => {});
        },
        onMouseleave: () => {
          if (vid && !STATE.heroAllPlaying) {
            vid.pause();
            vid.currentTime = 0;
          }
        },
      },
      [
        bkt ? el("span", { class: "clip-era", text: bkt.label }) : null,
        el("div", { class: "clip-media" }, [
          el("img", { src: poster, alt: `${film.city} (${film.year})` }),
          vid,
        ]),
        el("div", { class: "clip-meta" }, [
          el("span", { class: "clip-city", text: film.city }),
          el("span", { class: "clip-year", text: String(film.year) }),
        ]),
      ]
    );
    fs.appendChild(tile);
    if (vid && STATE.heroAllPlaying) vid.play().catch(() => {});
  });
}

function renderMasthead() {
  const t = DATA.totals;
  const span = Array.isArray(DATA.span) ? `${DATA.span[0]}–${DATA.span[1]}` : (DATA.span || "1896–2024");
  document.getElementById("brand-span").textContent = span;
  const archiveCount = DATA.films.length.toLocaleString();
  const usableCount = DATA.films.filter(film => film.usable_frames > 0).length.toLocaleString();
  document.querySelectorAll("[data-archive-total]").forEach(node => { node.textContent = archiveCount; });
  document.title = `Sidewalk Archive: Street Life on Film, ${span}`;

  const hFilms = document.getElementById("hero-films-count");
  const hCities = document.getElementById("hero-cities-count");
  const hStart = document.getElementById("hero-start-year");
  const hEnd = document.getElementById("hero-end-year");
  if (hFilms) hFilms.textContent = usableCount;
  if (hCities) hCities.textContent = String(t.cities);
  if (hStart && Array.isArray(DATA.span)) hStart.textContent = String(DATA.span[0]);
  if (hEnd && Array.isArray(DATA.span)) hEnd.textContent = String(DATA.span[1]);

  const strip = document.getElementById("stat-strip");
  strip.innerHTML = "";
  const items = [
    { val: usableCount, label: "films with usable street footage" },
    { val: String(t.cities), label: `cities in ${t.countries} countries` },
    { val: (t.box_valid_figures || 4629).toLocaleString(), label: "pedestrians" },
    { val: span, label: "span" },
  ];
  items.forEach((it) => {
    strip.appendChild(
      el("span", { class: "colophon-item" }, [
        el("strong", { class: "colophon-val", text: it.val }),
        " ",
        el("span", { class: "colophon-label", text: it.label }),
      ])
    );
  });

  if (!STATE.heroClipIds.length) {
    STATE.heroClipIds = pickHeroClipIds();
  }
  renderHeroFilmstrip();

  const shuffleBtn = document.getElementById("shuffle-clips-btn");
  if (shuffleBtn) {
    shuffleBtn.onclick = () => {
      STATE.heroClipIds = pickHeroClipIds(STATE.heroClipIds);
      renderHeroFilmstrip();
    };
  }

  const btn = document.getElementById("toggle-clips-btn");
  const hint = document.getElementById("strip-hint");
  const noHover = matchMedia("(hover: none)").matches;
  const syncClipControls = () => {
    btn.setAttribute("aria-pressed", String(STATE.heroAllPlaying));
    btn.textContent = STATE.heroAllPlaying ? "Pause all" : "Play all";
    if (hint) hint.textContent = noHover ? "Tap to open" : STATE.heroAllPlaying ? "Click to open" : "Hover to play";
  };
  syncClipControls();

  /* Stop the clips while the strip is off screen, and start them again when it returns. */
  const filmstrip = document.getElementById("hero-filmstrip");
  if (filmstrip && "IntersectionObserver" in window && !filmstrip.dataset.watched) {
    filmstrip.dataset.watched = "1";
    new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting;
      filmstrip.querySelectorAll("video").forEach((v) => {
        if (visible && STATE.heroAllPlaying) v.play().catch(() => {});
        else if (!visible) v.pause();
      });
    }).observe(filmstrip);
  }

  btn.onclick = () => {
    STATE.heroAllPlaying = !STATE.heroAllPlaying;
    syncClipControls();
    document.querySelectorAll("#hero-filmstrip .clip-tile").forEach((tile) => {
      const v = tile.querySelector("video");
      tile.classList.toggle("is-playing", STATE.heroAllPlaying);
      if (!v) return;
      if (STATE.heroAllPlaying) v.play().catch(() => {});
      else {
        v.pause();
        v.currentTime = 0;
      }
    });
  };
}

/* ==================== LEAD FINDING: 130-YEAR SOCIAL LIFE (BOX-GROUNDED +1.0s) ==================== */
function renderSocialChart(mode = "solo") {
  const container = document.getElementById("social-chart");
  const footnote = document.getElementById("social-footnote");
  const bg = DATA.summary.box_grounded;
  if (!container || !bg) return;
  container.innerHTML = "";

  const f = chartFrame(container, { W: 924, H: 330, M: { top: 26, right: 26, bottom: 48, left: 46 } }, () => renderSocialChart(mode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const pauseNote = compact ? PAUSE_NOTE : "";

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Street social life since 1888: walking alone and lingering" });
  const whyteNote = " The dashed red line marks 1980, the year of William H. Whyte's New York street study.";
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);

  // Shade 1933-1975, the window the controlled regressions compare with other years
  if (mode === "solo" || mode === "lingering" || mode === "everyday") {
    const x1 = xScale(1933);
    const x2 = xScale(1975);
    svg.appendChild(svgEl("rect", { x: x1, y: M.top, width: x2 - x1, height: ih, fill: "var(--teal)", opacity: "0.055" }));
    svg.appendChild(svgEl("text", { x: (x1 + x2) / 2, y: compact ? M.top - 8 : M.top + 12, "text-anchor": "middle", fill: "var(--teal)", opacity: "0.8", "font-family": "Overpass Mono, monospace", "font-size": f.annotSize }, compact ? "1933–75" : "Window tested in the model (1933–1975)"));
  }
  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f);

  // Whyte / MIT PNAS 1980 baseline vertical dashed line
  const wX = xScale(1980);
  svg.appendChild(svgEl("line", { x1: wX, x2: wX, y1: M.top, y2: M.top + ih, stroke: "var(--vermilion)", "stroke-width": 1.1, "stroke-dasharray": "3 3" }));
  svg.appendChild(svgEl("text", { x: wX + 5, y: compact ? M.top - 8 : M.top + 11, fill: "var(--vermilion)", "font-family": "Overpass Mono, monospace", "font-size": f.annotSize }, compact ? "Whyte 1980" : "Whyte (1980)"));

  if (mode === "everyday") {
    drawEraCurve(svg, bg.solo_everyday.eras, xScale, yScale, "var(--teal)", { offsetX: -3, labelDy: -10, labelSize: f.labelSize });
    drawEraCurve(svg, bg.lingering_everyday.eras, xScale, yScale, "var(--vermilion)", { offsetX: 3, dash: "5 3", labelDy: 14, labelSize: f.labelSize });
    drawChartLegend(container, svg, [
      { c: "var(--teal)", t: `Solo pedestrians (${eraArc(bg.solo_everyday.eras)})` },
      { c: "var(--vermilion)", t: `Lingering at +1.0s (${eraArc(bg.lingering_everyday.eras)})`, dash: true },
    ], f, { gap: 24 });
    footnote.textContent = "Everyday streets only (frames coded as an ordinary occasion), counted inside verified boxes using +1.0s pairs. Queues, uncertain cases and people riding or in vehicles are left out. Walking alone is lowest in 1955–1999 and lingering highest in 1933–2009, but neither change survives the controls in the statistical model." + whyteNote + pauseNote;
    return;
  }

  const isSolo = mode === "solo";
  const numFn = isSolo ? (fr) => (fr.box_solo || 0) : (fr) => (fr.box_lingering || 0);
  const denFn = isSolo ? (fr) => (fr.box_solo || 0) + (fr.box_group || 0) : (fr) => (fr.box_lingering || 0) + (fr.box_moving || 0);
  const mainColor = isSolo ? "var(--teal)" : "var(--vermilion)";
  const yearSeen = {};

  DATA.films.forEach((film) => {
    const m = getFilmSubsetMetric(film, (fr) => (fr.box_count || 0) > 0, numFn, denFn, 3);
    if (m.rate === null) return;
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.28;
    const cx = xScale(film.year + jitter);
    const cy = yScale(m.rate);
    const r = Math.min(6.2, Math.max(2.6, 2.2 + Math.sqrt(m.den) * 0.45)) * f.dotScale;
    const fill = film.dominant_scene === "parade_or_event" ? "var(--c-dot)" : mainColor;

    const dot = svgEl("circle", { cx, cy, r, fill, "fill-opacity": "0.26", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [
        `${film.city}, ${film.country}`,
        `${isSolo ? "Walking alone" : "Lingering (+1.0s)"}: ${m.num}/${m.den} (${pct(m.rate, 0)})`,
      ]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.26");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  const series = isSolo ? bg.solo_all : bg.lingering_all;
  drawEraCurve(svg, series.eras, xScale, yScale, mainColor, { labelSize: f.labelSize });

  drawChartLegend(container, svg, [
    { c: mainColor, t: "Era average, 95% band" },
    { c: "var(--c-dot)", t: compact ? "Each dot is a film; tap to open" : "Each dot is a film; click to open", dot: true },
  ], f);

  if (isSolo) {
    footnote.textContent = "Share of pedestrians walking alone rather than in a visible pair or group (dense crowds, queues and people riding or in vehicles excluded). Each dot is one film." + whyteNote + pauseNote;
  } else {
    footnote.textContent = "Share of people on foot remaining in place across a 1-second video pair rather than walking through the frame. Movement is the least reliable label in the archive. Each dot is one film." + whyteNote + pauseNote;
  }
}

function renderSocialSpecimens() {
  const row = document.getElementById("social-specimens");
  if (!row) return;
  row.innerHTML = "";

  const modeBtn = document.getElementById("social-spec-mode-btn");
  const boxBtn = document.getElementById("social-spec-box-btn");
  if (modeBtn) {
    modeBtn.textContent = STATE.socialSpecMode === "social" ? "Color by: Social" : "Color by: Motion";
    modeBtn.onclick = () => {
      STATE.socialSpecMode = STATE.socialSpecMode === "social" ? "motion" : "social";
      renderSocialSpecimens();
    };
  }
  if (boxBtn) {
    boxBtn.textContent = STATE.socialSpecBoxes ? "Hide boxes" : "Show boxes";
    boxBtn.onclick = () => {
      STATE.socialSpecBoxes = !STATE.socialSpecBoxes;
      renderSocialSpecimens();
    };
  }

  SOCIAL_SPECIMENS.forEach((sp) => {
    const film = FILM_MAP[sp.film_id];
    if (!film) return;
    const fr = film.frames[sp.frame_idx] || film.frames[0];
    const entry = BOX_MAP[fr.frame_id];

    let showingT1 = false;
    const imgEl = el("img", { src: fr.rel_path, alt: `${film.city} (${film.year})`, loading: "lazy" });
    const boxSvg = STATE.socialSpecBoxes && entry ? buildSpecimenBoxSvg(entry, STATE.socialSpecMode) : null;
    const mediaWrap = el("div", { class: "specimen-media", style: `aspect-ratio:${fr.width || 800}/${fr.height || 600}` }, [
      imgEl,
      boxSvg,
    ]);

    let t1Btn = null;
    if (entry?.t1_path) {
      const pre = new Image();
      pre.src = entry.t1_path;
      t1Btn = el("button", {
        type: "button",
        class: "specimen-t1-btn",
        title: "Show the frame 1 second later",
        text: "+1.0s",
        onClick: (e) => {
          e.stopPropagation();
          showingT1 = !showingT1;
          imgEl.src = showingT1 ? entry.t1_path : fr.rel_path;
          t1Btn.textContent = showingT1 ? "t" : "+1.0s";
          t1Btn.classList.toggle("active", showingT1);
          if (boxSvg) boxSvg.classList.toggle("is-ghost", showingT1);
        },
      });
    }

    row.appendChild(
      el("div", {
        class: "specimen",
        onClick: () => {
          STATE.overlays = { figures: false, hats: false, social: STATE.socialSpecMode === "social", motion: STATE.socialSpecMode === "motion" };
          openInspector(film.film_id, sp.frame_idx);
        },
      }, [
        el("div", { class: "specimen-frame" }, [mediaWrap, t1Btn]),
        el("div", { class: "specimen-head" }, [
          el("span", { class: "specimen-place", text: `${film.city}, ${film.year}` }),
          el("span", { class: `specimen-stat ${sp.cls}`, text: sp.stat }),
        ]),
        el("p", { class: "specimen-cap", text: sp.cap }),
      ])
    );
  });
}

function renderSocialControls() {
  const strip = document.getElementById("social-method-stats");
  const regs = DATA.summary.box_grounded?.regressions;
  if (!strip || !regs) return;
  strip.innerHTML = "";
  const soloReg = regs.solo_1933_1975_trough;
  const lingReg = regs.lingering_1933_1975_peak;
  const soloPeak = soloReg?.coefficients?.find((c) => c.term === "midcentury_peak");
  const lingPeak = lingReg?.coefficients?.find((c) => c.term === "midcentury_peak");
  const lingParade = lingReg?.coefficients?.find((c) => c.term === "parade");
  const lingHandheld = lingReg?.coefficients?.find((c) => c.term === "handheld");

  [
    {
      name: "1933–1975 solo-walking dip",
      val: soloPeak ? `OR = ${soloPeak.odds_ratio.toFixed(2)} (p = ${soloPeak.p_value.toFixed(4)})` : "OR = 0.61 (p = 0.0266)",
      sub: `${(soloReg?.total_obs || 1989).toLocaleString()} non-ambiguous boxes across ${soloReg?.n_films || 314} films, controlling for parades, camera type, city size, region, and winter coats.`,
    },
    {
      name: "1933–1975 lingering peak (+1.0s)",
      val: lingPeak ? `OR = ${lingPeak.odds_ratio.toFixed(2)} (p = ${lingPeak.p_value.toFixed(4)})` : "OR = 1.43 (p = 0.0605)",
      sub: `${(lingReg?.total_obs || 3808).toLocaleString()} temporal-pair boxes across ${lingReg?.n_films || 353} films; not explained by parades (OR = ${lingParade ? lingParade.odds_ratio.toFixed(2) : "1.47"}, p = ${lingParade ? lingParade.p_value.toFixed(2) : "0.06"}) or handheld cameras (p = ${lingHandheld ? lingHandheld.p_value.toFixed(2) : "0.40"}).`,
    },
  ].forEach((c) => {
    strip.appendChild(
      el("div", { class: "drawer-stat-item" }, [
        el("dt", { text: c.name }),
        el("dd", {}, [c.val, el("span", { class: "drawer-stat-sub", text: c.sub })]),
      ])
    );
  });
}

/* ==================== FINDING: CHILDREN ON THE STREET ==================== */
function childEraStats(eras, from, to) {
  return eras
    .filter((e) => e.start >= from && e.end <= to)
    .reduce((acc, e) => ({ num: acc.num + e.total_num, den: acc.den + e.total_den, films: acc.films + e.n_films }), { num: 0, den: 0, films: 0 });
}

function childShareByTier(tier, from, to) {
  let num = 0;
  let den = 0;
  DATA.films.forEach((film) => {
    if (film.year < from || film.year > to || (tier && film.city_tier !== tier)) return;
    film.frames.forEach((fr) => {
      if (!fr.usable_outdoor_street) return;
      num += fr.box_children || 0;
      den += (fr.box_men || 0) + (fr.box_women || 0) + (fr.box_children || 0);
    });
  });
  return den ? num / den : null;
}

// Children without an adult on everyday streets: parade and event films are left
// out, since organised processions of schoolchildren dominate them and a blind
// hand check found the frame coding least reliable at parades.
const isParadeFilm = (film) => film.dominant_scene === "parade_or_event";
const childUnaccNum = (fr) => fr.children_unaccompanied || 0;
const childUnaccDen = (fr) => (fr.children_unaccompanied || 0) + (fr.children_accompanied || 0);

function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rankArray(vals) {
  const idx = vals.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const ranks = new Array(vals.length);
  for (let i = 0; i < idx.length;) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
    for (let k = i; k <= j; k++) ranks[idx[k][1]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return ranks;
}

function pearson(x, y) {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
    syy += (y[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

// Spearman rho with a two-sided permutation p-value (seeded, so it is stable)
function spearmanPermutation(xs, ys, reps = 4000) {
  const rx = rankArray(xs);
  const ry = rankArray(ys);
  const rho = pearson(rx, ry);
  const rand = seededRandom(1888);
  const perm = ry.slice();
  let extreme = 0;
  for (let r = 0; r < reps; r++) {
    for (let i = perm.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    if (Math.abs(pearson(rx, perm)) >= Math.abs(rho) - 1e-12) extreme++;
  }
  return { rho, p: (extreme + 1) / (reps + 1), n: xs.length };
}

let CHILD_EVERYDAY_CACHE = null;
function everydayChildUnacc() {
  if (CHILD_EVERYDAY_CACHE) return CHILD_EVERYDAY_CACHE;
  const films = DATA.films.filter((film) => !isParadeFilm(film)).map((film) => {
    const m = getFilmSubsetMetric(film, () => true, childUnaccNum, childUnaccDen, 0);
    return { year: film.year, num: m.num, den: m.den };
  }).filter((x) => x.den > 0);
  const rand = seededRandom(1955);
  const eras = DATA.summary.children_unacc.eras.map((e) => {
    const pool = films.filter((x) => x.year >= e.start && x.year <= e.end);
    const num = pool.reduce((a, x) => a + x.num, 0);
    const den = pool.reduce((a, x) => a + x.den, 0);
    if (!den) return { era: e.era, start: e.start, end: e.end, rate: null, n_films: 0, total_num: 0, total_den: 0 };
    // Film-cluster bootstrap for the 95% band
    const boots = [];
    for (let r = 0; r < 1000; r++) {
      let bn = 0, bd = 0;
      for (let i = 0; i < pool.length; i++) {
        const pick = pool[Math.floor(rand() * pool.length)];
        bn += pick.num;
        bd += pick.den;
      }
      if (bd) boots.push(bn / bd);
    }
    boots.sort((a, b) => a - b);
    return {
      era: e.era, start: e.start, end: e.end, rate: num / den,
      ci_lo: boots[Math.floor(boots.length * 0.025)], ci_hi: boots[Math.floor(boots.length * 0.975) - 1],
      n_films: pool.length, total_num: num, total_den: den,
    };
  });
  const measured = films.filter((x) => x.den >= 3);
  const trend = spearmanPermutation(measured.map((x) => x.year), measured.map((x) => x.num / x.den));
  CHILD_EVERYDAY_CACHE = { eras, trend };
  return CHILD_EVERYDAY_CACHE;
}

function renderChildrenChart(mode = "unaccompanied") {
  const container = document.getElementById("children-chart");
  const footnote = document.getElementById("children-footnote");
  const unacc = DATA.summary.children_unacc;
  const share = DATA.summary.box_grounded?.children_share;
  if (!container || !unacc || !share) return;
  container.innerHTML = "";

  const isUnacc = mode === "unaccompanied" || mode === "unaccompanied-all";
  const everydayOnly = mode === "unaccompanied";
  const yMax = isUnacc ? 1 : 0.5;
  const f = chartFrame(container, { W: 924, H: 330, M: { top: 26, right: 26, bottom: 48, left: 46 }, yMax }, () => renderChildrenChart(mode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": isUnacc ? "Share of children on the street without an adult, 1888–2024" : "Children as a share of pedestrians, 1888–2024" });
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);

  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f, isUnacc ? {} : { ticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], dashMid: false });

  const color = isUnacc ? "var(--vermilion)" : "var(--teal)";
  const numFn = isUnacc ? (fr) => fr.children_unaccompanied || 0 : (fr) => fr.box_children || 0;
  const denFn = isUnacc
    ? (fr) => (fr.children_unaccompanied || 0) + (fr.children_accompanied || 0)
    : (fr) => (fr.box_men || 0) + (fr.box_women || 0) + (fr.box_children || 0);
  const minDen = isUnacc ? 3 : 5;
  const yearSeen = {};

  DATA.films.forEach((film) => {
    if (everydayOnly && isParadeFilm(film)) return;
    const m = getFilmSubsetMetric(film, () => true, numFn, denFn, minDen);
    if (m.rate === null) return;
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.28;
    const cx = xScale(film.year + jitter);
    const cy = yScale(m.rate);
    const r = Math.min(6.2, Math.max(2.6, 2.2 + Math.sqrt(m.den) * 0.45)) * f.dotScale;
    const dot = svgEl("circle", { cx, cy, r, fill: "var(--c-dot)", "fill-opacity": "0.38", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [
        `${film.city}, ${film.country}`,
        isUnacc ? `Children without an adult: ${m.num}/${m.den} (${pct(m.rate, 0)})` : `Children among pedestrians: ${m.num}/${m.den} (${pct(m.rate, 0)})`,
      ]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.38");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  const series = everydayOnly ? everydayChildUnacc() : isUnacc ? unacc : share;
  drawEraCurve(svg, series.eras, xScale, yScale, color, { labelSize: f.labelSize });

  drawChartLegend(container, svg, [
    { c: color, t: isUnacc ? "Era average, children without an adult (95% band)" : "Era average, children's share of pedestrians (95% band)" },
    { c: "var(--c-dot)", t: compact ? "Each dot is a film; tap to open" : "Each dot is a film; click to open", dot: true },
  ], f);

  const openNote = " Open circles and dashed lines mark 2010–24 films, which follow the 2010–19 collection pause (shaded).";
  if (isUnacc) {
    const all = childEraStats(series.eras, 1888, 2024);
    const late = childEraStats(series.eras, 1955, 2024);
    const modern = childEraStats(series.eras, 2000, 2024);
    const scope = everydayOnly
      ? "Everyday streets only: parade and event films are left out, because organised processions of schoolchildren dominate them and the coding was least reliable there. "
      : "All films, including parades and events. The low 1888–1911 value comes mostly from one school procession in Blackburn (about 55 children walking with teachers). ";
    footnote.textContent = scope + `Share of children seen with no adult visibly with them, from frame-level counts of ${all.den.toLocaleString()} children. Each dot is one film with at least ${minDen} children. Samples after 1955 are small: ${late.den.toLocaleString()} children in all, and ${modern.den} after 2000.` + openNote;
  } else {
    const all = childEraStats(share.eras, 1888, 2024);
    const pre = childShareByTier("metropolis", 1888, 1975);
    const post = childShareByTier("metropolis", 1976, 2024);
    footnote.textContent = `Children as a share of ${all.den.toLocaleString()} individually boxed pedestrians. Each dot is one film with at least ${minDen} boxed figures; films above 50% sit on the top edge. In large cities alone, the share was ${pct(pre, 1)} before 1976 and ${pct(post, 1)} after.` + openNote;
  }
}

function renderChildSpecimens() {
  const row = document.getElementById("children-specimens");
  if (!row) return;
  row.innerHTML = "";
  const boxBtn = document.getElementById("children-spec-box-btn");
  if (boxBtn) {
    boxBtn.textContent = STATE.childSpecBoxes === false ? "Show boxes" : "Hide boxes";
    boxBtn.onclick = () => {
      STATE.childSpecBoxes = STATE.childSpecBoxes === false;
      renderChildSpecimens();
    };
  }
  CHILD_SPECIMENS.forEach((sp) => {
    const film = FILM_MAP[sp.film_id];
    if (!film) return;
    const fr = film.frames[sp.frame_idx] || film.frames[0];
    const entry = BOX_MAP[fr.frame_id];
    const alone = fr.children_unaccompanied || 0;
    const withAdult = fr.children_accompanied || 0;
    const total = alone + withAdult;
    const stat = withAdult === 0 ? `${total} children, none with an adult`
      : alone === 0 ? `${total} children, all with an adult`
      : `${alone} of ${total} children alone`;
    const boxSvg = STATE.childSpecBoxes !== false && entry ? buildSpecimenBoxSvg(entry, "children") : null;
    const mediaWrap = el("div", { class: "specimen-media", style: `aspect-ratio:${fr.width || 800}/${fr.height || 600}` }, [
      el("img", { src: fr.rel_path, alt: `${film.city} (${film.year})`, loading: "lazy" }),
      boxSvg,
    ]);
    row.appendChild(
      el("div", {
        class: "specimen",
        onClick: () => {
          STATE.overlays = { figures: true, hats: false, social: false, motion: false, signs: false };
          openInspector(film.film_id, sp.frame_idx);
        },
      }, [
        el("div", { class: "specimen-frame" }, [mediaWrap]),
        el("div", { class: "specimen-head" }, [
          el("span", { class: "specimen-place", text: `${film.city}, ${film.year}` }),
          el("span", { class: `specimen-stat ${sp.cls}`, text: stat }),
        ]),
        el("p", { class: "specimen-cap", text: sp.cap }),
      ])
    );
  });
}

function renderChildrenControls() {
  const strip = document.getElementById("children-method-stats");
  const unacc = DATA.summary.children_unacc;
  const reg = DATA.summary.box_grounded?.regressions?.children_post1975;
  if (!strip || !unacc) return;
  strip.innerHTML = "";
  const t = unacc.trend;
  const ev = everydayChildUnacc().trend;
  const post = reg?.coefficients?.find((c) => c.term === "post1975");
  const metro = reg?.coefficients?.find((c) => c.term === "metropolis");
  const items = [
    {
      name: "Trend in children without an adult, everyday streets",
      val: `Spearman ρ = ${ev.rho.toFixed(2)} (permutation p = ${ev.p.toFixed(3)})`,
      sub: `Film-level rates across ${ev.n} non-parade films with at least 3 children. Including parade films: ρ = ${t.spearman_rho.toFixed(2)} (p = ${t.spearman_p.toFixed(4)}, ${t.n_films} films).`,
    },
    {
      name: "Blind hand check of the coding",
      val: "27 of 34 frames agree",
      sub: "A reviewer who did not see the coded values judged 37 sampled frames (34 had children). In 6 of the 7 disagreements the coding said a child was with an adult where the reviewer saw no adult, usually children at the front of parade crowds. This is why the main series leaves parades out.",
    },
  ];
  if (post && metro) {
    items.push({
      name: "Children among pedestrians after 1975",
      val: `OR = ${post.odds_ratio.toFixed(2)} (p = ${post.p_value.toFixed(2)})`,
      sub: `${reg.total_obs.toLocaleString()} boxed pedestrians in ${reg.n_films} films, controlling for parades, handheld cameras, city size and region. Once city size is controlled for, the post-1975 drop is at the edge of statistical significance. City size itself matters a great deal: children were much rarer in large cities (OR = ${metro.odds_ratio.toFixed(2)}, ${fmtP(metro.p_value)}).`,
    });
  }
  items.forEach((c) => {
    strip.appendChild(
      el("div", { class: "drawer-stat-item" }, [
        el("dt", { text: c.name }),
        el("dd", {}, [c.val, el("span", { class: "drawer-stat-sub", text: c.sub })]),
      ])
    );
  });
}

function renderHatChart(mode = "all") {
  const container = document.getElementById("hat-chart");
  const footnote = document.getElementById("hat-footnote");
  container.innerHTML = "";

  const f = chartFrame(container, { W: 924, H: 326, M: { top: 24, right: 26, bottom: 48, left: 46 } }, () => renderHatChart(mode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const pauseNote = compact ? PAUSE_NOTE : "";

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Men wearing hats outdoors over time" });
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);

  // Subtle pre-JFK highlight band (1955–1961)
  const preX1 = xScale(1955);
  const preX2 = xScale(1961);
  svg.appendChild(svgEl("rect", { x: preX1, y: M.top, width: preX2 - preX1, height: ih, fill: "var(--vermilion)", opacity: "0.055" }));
  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f);

  // JFK reference line
  const jfkX = xScale(1961);
  svg.appendChild(svgEl("line", { x1: jfkX, x2: jfkX, y1: M.top, y2: M.top + ih, stroke: "var(--vermilion)", "stroke-width": 1.1, "stroke-dasharray": "3 3" }));
  svg.appendChild(svgEl("text", { x: jfkX + 5, y: compact ? M.top - 8 : M.top + 11, fill: "var(--vermilion)", "font-family": "Overpass Mono, monospace", "font-size": compact ? f.annotSize : 9.5 }, compact ? "JFK, 1961" : "JFK (Jan 1961)"));

  const isBoxed = mode === "boxed";
  const pred = mode === "everyday"
    ? (fr) => fr.scene_type !== "parade_or_event"
    : isBoxed
      ? (fr) => (fr.box_count || 0) > 0
      : () => true;
  const numFn = isBoxed ? (fr) => (fr.box_men_hatted || 0) : (fr) => fr.men_hatted;
  const denFn = isBoxed ? (fr) => (fr.box_men_hatted || 0) + (fr.box_men_bareheaded || 0) : (fr) => fr.men_hatted + fr.men_bareheaded;
  const minDen = isBoxed ? 3 : 4;
  const yearSeen = {};

  DATA.films.forEach((film) => {
    const m = getFilmSubsetMetric(film, pred, numFn, denFn, minDen, !isBoxed);
    if (m.rate === null) return;
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.22;
    const cx = xScale(film.year + jitter);
    const cy = yScale(m.rate);
    const r = Math.min(6.2, Math.max(2.6, 2.2 + Math.sqrt(m.den) * 0.4)) * f.dotScale;
    const fill = mode === "region"
      ? (film.region_group === "USA" ? "var(--teal)" : "var(--vermilion)")
      : (m.rate < 0.5 ? "var(--c-red)" : "var(--c-grey)");

    const dot = svgEl("circle", { cx, cy, r, fill, "fill-opacity": "0.28", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [`${film.city}, ${film.country}`, `${isBoxed ? "Box-verified hatted" : "Hatted"}: ${m.num}/${m.den} (${pct(m.rate, 0)})`]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.28");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  const ls = f.labelSize;
  if (mode === "region") {
    drawEraCurve(svg, DATA.summary.hat_usa.eras, xScale, yScale, "var(--teal)", { offsetX: -2, labelDy: -11, labelSize: ls });
    drawEraCurve(svg, DATA.summary.hat_intl.eras, xScale, yScale, "var(--c-red)", { offsetX: 2, dash: "5 4", labelDy: 16, labelSize: ls });
  } else if (isBoxed && DATA.summary.box_grounded) {
    drawEraCurve(svg, DATA.summary.box_grounded.hat_all.eras, xScale, yScale, "var(--teal)", { labelSize: ls });
  } else {
    const series = mode === "everyday" ? DATA.summary.hat_everyday : DATA.summary.hat_all;
    drawEraCurve(svg, series.eras, xScale, yScale, "var(--teal)", { labelSize: ls });
  }

  drawChartLegend(container, svg, mode === "region"
    ? [{ c: "var(--teal)", t: "United States" }, { c: "var(--c-red)", t: `International (${intlHatCountries()} countries)`, dash: true }]
    : [{ c: "var(--teal)", t: "Era average, 95% band" }, { c: "var(--c-grey)", t: compact ? "Each dot is a film; tap to open" : "Each dot is a film; click to open", dot: true }], f);

  if (mode === "region") {
    const eraOf = (series, era) => series?.eras?.find((x) => x.era === era);
    const us = eraOf(DATA.summary.hat_usa, "1955–1960"), intl = eraOf(DATA.summary.hat_intl, "1955–1960");
    const overlap = us && intl && us.ci_lo <= intl.ci_hi && intl.ci_lo <= us.ci_hi;
    const lead = overlap
      ? `In 1955–1960 U.S. and international streets were about level (${eraPct(DATA.summary.hat_usa, "1955–1960")} of men hatted in the U.S., ${eraPct(DATA.summary.hat_intl, "1955–1960")} elsewhere; the confidence bands overlap).`
      : `In 1955–1960 ${us.rate < intl.rate ? "U.S." : "international"} streets had dropped hats further (${eraPct(DATA.summary.hat_usa, "1955–1960")} of men hatted in the U.S., ${eraPct(DATA.summary.hat_intl, "1955–1960")} elsewhere).`;
    footnote.textContent = `${lead} Outside the U.S., ${eraPct(DATA.summary.hat_intl, "1961–1975")} of men still wore hats in 1961–1975, falling to ${eraPct(DATA.summary.hat_intl, "1976–1999")} in 1976–1999.` + pauseNote;
  } else if (isBoxed && DATA.summary.box_grounded) {
    const boxHatReg = DATA.summary.box_grounded.regressions.hat_post1954;
    footnote.textContent = `Counted strictly inside individually verified pixel boxes (${boxHatReg.total_obs.toLocaleString()} adult men across ${boxHatReg.n_films} films). In 1955–1960, only ${eraPct(DATA.summary.box_grounded.hat_all, "1955–1960", 1)} wore hats.` + pauseNote;
  } else if (mode === "everyday") {
    footnote.textContent = "Everyday non-parade streets only, excluding military parades and civic ceremonies." + pauseNote;
  } else {
    footnote.textContent = "Share of adult men wearing outdoor hats or caps across 1888–2024. The shaded band marks 1955–1961, just before JFK's inauguration." + pauseNote;
  }
}

function renderHatSpecimens() {
  const row = document.getElementById("hat-compare");
  row.innerHTML = "";

  const boxBtn = document.getElementById("hat-spec-box-btn");
  if (boxBtn) {
    boxBtn.textContent = STATE.hatSpecBoxes ? "Hide boxes" : "Show boxes";
    boxBtn.onclick = () => {
      STATE.hatSpecBoxes = !STATE.hatSpecBoxes;
      renderHatSpecimens();
    };
  }

  HAT_SPECIMENS.forEach((sp) => {
    const film = FILM_MAP[sp.film_id];
    if (!film) return;
    const fr = film.frames[sp.frame_idx] || film.frames[0];
    const entry = BOX_MAP[fr.frame_id];
    const boxSvg = STATE.hatSpecBoxes && entry ? buildSpecimenBoxSvg(entry, "hats") : null;
    const mediaWrap = el("div", { class: "specimen-media", style: `aspect-ratio:${fr.width || 800}/${fr.height || 600}` }, [
      el("img", { src: fr.rel_path, alt: `${film.city} (${film.year})`, loading: "lazy" }),
      boxSvg,
    ]);

    row.appendChild(
      el("div", {
        class: "specimen",
        onClick: () => {
          STATE.overlays = { figures: true, hats: true, social: false, motion: false, signs: true };
          openInspector(film.film_id, sp.frame_idx);
        },
      }, [
        el("div", { class: "specimen-frame" }, [mediaWrap]),
        el("div", { class: "specimen-head" }, [
          el("span", { class: "specimen-place", text: `${film.city}, ${film.year}` }),
          el("span", { class: `specimen-stat ${sp.cls}`, text: sp.stat }),
        ]),
        el("p", { class: "specimen-cap", text: sp.cap }),
      ])
    );
  });
}

/* ==================== THE GREAT CASUALIZATION & WARDROBE CATALOG ==================== */
function renderCasualizationChart(mode = "formal-vs-casual") {
  const container = document.getElementById("casual-chart");
  const footnote = document.getElementById("casual-footnote");
  const cas = DATA.summary.casualization;
  if (!container || !cas) return;
  container.innerHTML = "";

  const f = chartFrame(container, { W: 924, H: 330, M: { top: 26, right: 26, bottom: 48, left: 46 } }, () => renderCasualizationChart(mode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const ls = f.labelSize;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "The Great Casualization: formal vs. casual dress, hat styles, and carried objects (1888–2024)" });
  container.appendChild(svg);
  attachCrosshair(svg, M, W, H, ih);

  // Subtle shaded lag band: 1955–1975 (hats gone, formal dress holding until 1970s)
  if (mode === "formal-vs-casual") {
    const x1 = xScale(1955);
    const x2 = xScale(1975);
    svg.appendChild(svgEl("rect", { x: x1, y: M.top, width: x2 - x1, height: ih, fill: "var(--vermilion)", opacity: "0.055" }));
    svg.appendChild(svgEl("text", { x: (x1 + x2) / 2, y: compact ? M.top - 8 : M.top + 12, "text-anchor": "middle", fill: "var(--vermilion)", opacity: "0.85", "font-family": "Overpass Mono, monospace", "font-size": compact ? f.annotSize : 9 }, compact ? "lag" : "Lag (1955–1975)"));
  }
  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f);

  let legItems = [];

  if (mode === "formal-vs-casual") {
    // Draw men's boxed hats as a quiet dashed reference curve so the 20-year lag is unmistakable!
    if (DATA.summary.box_grounded?.hat_all) {
      drawEraCurve(svg, DATA.summary.box_grounded.hat_all.eras, xScale, yScale, "var(--ink-3)", { showCI: false, showLabels: false, dash: "4 4" });
    }
    drawEraCurve(svg, cas.formal_all.eras, xScale, yScale, "var(--teal)", { labelDy: -10, labelSize: ls });
    drawEraCurve(svg, cas.casual_all.eras, xScale, yScale, "var(--vermilion)", { labelDy: 15, labelSize: ls });
    legItems = [
      { c: "var(--teal)", t: "Formal street dress (suits, coats, dresses)" },
      { c: "var(--vermilion)", t: "Casual wear (T-shirts, jeans, shorts)" },
      { c: "var(--ink-3)", t: "Men's hats (dashed reference)", dash: true },
    ];
    footnote.textContent = `Hats collapsed in 1955–1960 (dashed grey line), yet formal street attire held at ${eraPct(cas.formal_all, "1955–1960")} before plunging to ${eraPct(cas.formal_all, "1976–1999")} in 1976–1999 and ${eraPct(cas.formal_all, "2010–2024")} in 2010–2024, as casual wear rose from ${eraPct(cas.casual_all, "1955–1960")} to ${eraPct(cas.casual_all, "1976–1999")}. Uniforms are left out of both shares.`;
  } else if (mode === "gender") {
    drawEraCurve(svg, cas.formal_men.eras, xScale, yScale, "var(--teal)", { offsetX: -3, labelDy: -10, labelSize: ls });
    drawEraCurve(svg, cas.formal_women.eras, xScale, yScale, "var(--c-gold)", { offsetX: 3, dash: "5 3", labelDy: 15, labelSize: ls });
    legItems = [
      { c: "var(--teal)", t: "Men in formal dress (suits, overcoats, ties)" },
      { c: "var(--c-gold)", t: "Women in formal dress (tailored dresses, coats, suits)", dash: true },
    ];
    footnote.textContent = `Formal dress fell steeply for both sexes from the 1960s. Women fell first, to ${eraPct(cas.formal_women, "1955–1975")} in 1955–1975; by 1976–1999 the share was ${eraPct(cas.formal_men, "1976–1999")} for men and ${eraPct(cas.formal_women, "1976–1999")} for women, and under 6% for both after 2000.`;
  } else if (mode === "hat-types") {
    drawEraCurve(svg, cas.hat_bowler.eras, xScale, yScale, "var(--teal)", { showCI: false, labelDy: -9, labelSize: ls, peakLabelsOnly: compact });
    drawEraCurve(svg, cas.hat_fedora.eras, xScale, yScale, "var(--c-gold)", { showCI: false, labelDy: -9, labelSize: ls, peakLabelsOnly: compact });
    drawEraCurve(svg, cas.hat_flatcap.eras, xScale, yScale, "var(--c-label)", { showCI: false, dash: "4 3", labelDy: 14, labelSize: ls, peakLabelsOnly: compact });
    drawEraCurve(svg, cas.hat_baseball.eras, xScale, yScale, "var(--vermilion)", { showCI: false, labelDy: -9, labelSize: ls, peakLabelsOnly: compact });
    legItems = [
      { c: "var(--teal)", t: "Bowlers, top hats & boaters" },
      { c: "var(--c-gold)", t: "Fedoras & trilbies" },
      { c: "var(--c-label)", t: "Flat caps", dash: true },
      { c: "var(--vermilion)", t: "Baseball caps & beanies" },
    ];
    footnote.textContent = "Share of pedestrians wearing each hat style: rigid Edwardian bowlers, boaters, and top hats gave way to fedoras by mid-century, and then to baseball caps and beanies after 1975.";
  } else {
    drawEraCurve(svg, cas.carry_classic.eras, xScale, yScale, "var(--teal)", { showCI: false, labelDy: -10, labelSize: ls });
    drawEraCurve(svg, cas.carry_backpack.eras, xScale, yScale, "var(--vermilion)", { showCI: false, labelDy: 14, labelSize: ls });
    legItems = [
      { c: "var(--teal)", t: "Walking canes, umbrellas & briefcases" },
      { c: "var(--vermilion)", t: "Backpacks & rucksacks" },
    ];
    footnote.textContent = "Share of all verified pedestrians visibly carrying classic street accessories (canes, umbrellas, briefcases) versus backpacks.";
  }

  drawChartLegend(container, svg, legItems, f, { spacing: 5.65, gap: 24 });
  if (compact) footnote.textContent += PAUSE_NOTE;
}

function renderCasualizationControls() {
  const strip = document.getElementById("casual-method-stats");
  const regs = DATA.summary.casualization?.regressions;
  if (!strip || !regs) return;
  strip.innerHTML = "";
  const cas = DATA.summary.casualization;
  const f75 = regs.formal_post1975?.coefficients?.find((c) => c.term === "post1975");
  const c75 = regs.casual_post1975?.coefficients?.find((c) => c.term === "post1975");
  const f60 = regs.formal_post1960?.coefficients?.find((c) => c.term === "post1960");
  const eraRate = (series, lbl) => {
    const e = series?.eras?.find((x) => x.era === lbl);
    return e && e.rate !== null ? pct(e.rate, 1) : "—";
  };
  [
    {
      name: "Post-1975 collapse of formal dress",
      val: f75 ? `OR = ${f75.odds_ratio.toFixed(3)} (${fmtP(f75.p_value)})` : "OR = 0.060 (p < 0.0001)",
      sub: `${(regs.formal_post1975?.total_obs || 3980).toLocaleString()} pedestrians across ${regs.formal_post1975?.n_films || 362} films, controlling for parades, city size, region, and winter weather.`,
    },
    {
      name: "Post-1975 surge in casual wear",
      val: c75 ? `OR = ${c75.odds_ratio.toFixed(1)} (${fmtP(c75.p_value)})` : "OR = 31.8 (p < 0.0001)",
      sub: `Casual attire (T-shirts, jeans, shorts, hoodies) jumped from 0% (1888–1919) and ${eraRate(cas.casual_all, "1955–1960")} (1955–1960) to ${eraRate(cas.casual_all, "1976–1999")} in 1976–1999 and ${eraRate(cas.casual_all, "2000–2009")} in 2000–2009.`,
    },
    {
      name: "Post-1960 transition window",
      val: f60 ? `OR = ${f60.odds_ratio.toFixed(3)} (${fmtP(f60.p_value)})` : "OR = 0.062 (p < 0.0001)",
      sub: `Formal dress fell from ${eraRate(cas.formal_all, "1955–1960")} (1955–1960) to ${eraRate(cas.formal_all, "1961–1975")} in 1961–1975 before dropping to ${eraRate(cas.formal_all, "1976–1999")} in 1976–1999 and ${eraRate(cas.formal_all, "2000–2009")} in 2000–2009.`,
    },
  ].forEach((c) => {
    strip.appendChild(
      el("div", { class: "drawer-stat-item" }, [
        el("dt", { text: c.name }),
        el("dd", {}, [c.val, el("span", { class: "drawer-stat-sub", text: c.sub })]),
      ])
    );
  });
}

function buildSparklineSvg(spark) {
  const W = 180;
  const H = 22;
  const svg = svgEl("svg", { class: "w-spark", viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
  const maxC = Math.max(1, ...spark.map((s) => s.count));
  const bw = (W - (spark.length - 1) * 3) / spark.length;
  spark.forEach((s, i) => {
    const bh = s.count > 0 ? Math.max(2.5, (s.count / maxC) * (H - 3)) : 1;
    const x = i * (bw + 3);
    const y = H - bh;
    svg.appendChild(svgEl("rect", {
      x: x.toFixed(1), y: y.toFixed(1), width: bw.toFixed(1), height: bh.toFixed(1), rx: 1,
      fill: s.count > 0 ? "var(--teal)" : "var(--c-empty)",
      opacity: s.count > 0 ? "0.82" : "0.7",
    }));
  });
  return svg;
}

function buildDetailTimelineSvg(insts) {
  const eras = [
    ["1888", 1888, 1903], ["1904", 1904, 1911], ["1912", 1912, 1919], ["1920", 1920, 1932],
    ["1933", 1933, 1945], ["1946", 1946, 1954], ["1955", 1955, 1960], ["1961", 1961, 1975],
    ["1976", 1976, 1999], ["2000", 2000, 2009], ["2010", 2010, 2024],
  ];
  const counts = eras.map(([lbl, lo, hi]) => ({
    lbl, lo, hi, n: insts.filter((x) => x.y >= lo && x.y <= hi).length,
  }));
  const maxN = Math.max(1, ...counts.map((c) => c.n));
  const W = 420;
  const H = 112;
  const padL = 8;
  const padR = 8;
  const padT = 18;
  const padB = 22;
  const plotH = H - padT - padB;
  const gap = 5;
  const bw = (W - padL - padR - gap * (counts.length - 1)) / counts.length;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, style: "width:100%;display:block;" });
  svg.appendChild(svgEl("text", { x: padL, y: 11, fill: "var(--ink-3)", "font-family": "Overpass Mono, monospace", "font-size": 9 }, "INSTANCES BY ERA (1888–2024)"));
  counts.forEach((c, i) => {
    const x = padL + i * (bw + gap);
    const bh = c.n > 0 ? Math.max(3, (c.n / maxN) * plotH) : 1.5;
    const y = padT + plotH - bh;
    svg.appendChild(svgEl("rect", {
      x: x.toFixed(1), y: y.toFixed(1), width: bw.toFixed(1), height: bh.toFixed(1), rx: 1.5,
      fill: c.n > 0 ? "var(--teal)" : "var(--c-empty)",
    }));
    if (c.n > 0) {
      svg.appendChild(svgEl("text", {
        x: (x + bw / 2).toFixed(1), y: Math.max(padT + 8, y - 3).toFixed(1),
        "text-anchor": "middle", fill: "var(--ink)", "font-family": "Overpass Mono, monospace", "font-size": 8.5,
      }, String(c.n)));
    }
    if (i % 2 === 0 || i === counts.length - 1) {
      svg.appendChild(svgEl("text", {
        x: (x + bw / 2).toFixed(1), y: H - 6, "text-anchor": "middle",
        fill: "var(--ink-3)", "font-family": "Overpass Mono, monospace", "font-size": 8.2,
      }, c.lbl));
    }
  });
  return svg;
}

function buildHoverSamples(insts, maxN = 12) {
  if (!insts || !insts.length) return [];
  const out = [insts[0]];
  const seenFilms = new Set([insts[0].film]);
  // Prioritize 1 distinct high-quality specimen per film, then fill remaining if < maxN
  const rest = insts.slice(1).sort((a, b) => (a.fo ?? 0) - (b.fo ?? 0) || b.sc - a.sc || a.y - b.y);
  for (const x of rest) {
    if (out.length >= maxN) break;
    if (!seenFilms.has(x.film)) {
      seenFilms.add(x.film);
      out.push(x);
    }
  }
  if (out.length < Math.min(maxN, insts.length)) {
    const usedIds = new Set(out.map((x) => `${x.fid}_${x.bid}`));
    for (const x of rest) {
      if (out.length >= maxN) break;
      const k = `${x.fid}_${x.bid}`;
      if (!usedIds.has(k)) {
        usedIds.add(k);
        out.push(x);
      }
    }
  }
  return out;
}

function attachWardrobeHoverCycle(card, imgEl, badgeEl, counterEl, barFillEl, samples, label) {
  if (!samples || samples.length <= 1) return;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  let timer = null;
  let preloaded = false;
  let idx = 0;

  const show = (i, cycling) => {
    const s = samples[i];
    imgEl.src = s.img;
    imgEl.alt = `${label} — ${s.y} ${s.c}`;
    badgeEl.textContent = `${s.y} · ${s.c}`;
    if (counterEl) {
      counterEl.textContent = `${i + 1}/${samples.length}`;
      counterEl.classList.toggle("is-visible", cycling);
    }
    if (barFillEl) {
      barFillEl.style.width = cycling ? `${((i + 1) / samples.length) * 100}%` : "0%";
    }
  };

  const start = () => {
    if (timer) return;
    if (!preloaded) {
      preloaded = true;
      samples.slice(1).forEach((s) => {
        const pre = new Image();
        pre.src = s.img;
      });
    }
    card.classList.add("is-cycling");
    // Quick first flip so hover feels immediately alive, then steady 520ms flipbook cadence
    timer = setTimeout(() => {
      idx = 1 % samples.length;
      show(idx, true);
      timer = setInterval(() => {
        idx = (idx + 1) % samples.length;
        show(idx, true);
      }, 520);
    }, 240);
  };

  const stop = () => {
    if (timer) {
      clearTimeout(timer);
      clearInterval(timer);
      timer = null;
    }
    card.classList.remove("is-cycling");
    idx = 0;
    show(0, false);
  };

  card.addEventListener("mouseenter", start);
  card.addEventListener("mouseleave", stop);
  card.addEventListener("focus", start);
  card.addEventListener("blur", stop);
}

function renderWardrobePreview() {
  const row = document.getElementById("wardrobe-preview");
  if (!row || !WARDROBE) return;
  row.innerHTML = "";
  const featuredKeys = ["bowler_or_derby", "top_hat", "fedora_or_trilby", "long_skirt_or_dress", "t_shirt", "jeans_or_denim"];
  featuredKeys.forEach((k) => {
    const it = WARDROBE_MAP[k];
    if (!it) return;
    const samples = buildHoverSamples(it.instances, 12);
    const imgEl = el("img", { src: it.hero.img, alt: `${it.label} (${it.hero.y} ${it.hero.c})`, loading: "lazy" });
    const badgeEl = el("span", { class: "w-plate-badge", text: `${it.hero.y} · ${it.hero.c}` });
    const counterEl = el("span", { class: "w-plate-cycle-idx", text: `1/${samples.length}` });
    const barFillEl = el("span", { class: "w-plate-progress-fill" });
    const card = el("button", {
      type: "button",
      class: "w-card",
      onClick: () => {
        setView("wardrobe", false);
        openWardrobeItem(it.key, true);
      },
    }, [
      el("div", { class: "w-card-plate is-compact" }, [
        imgEl,
        counterEl,
        badgeEl,
        el("span", { class: "w-plate-progress" }, [barFillEl]),
      ]),
      el("div", { class: "w-card-head" }, [
        el("span", { class: "w-card-title", text: it.label.replace(/ & .*/, "") }),
        el("span", { class: "w-card-count", text: String(it.count) }),
      ]),
      el("p", { class: "w-card-meta", text: `${it.year_min}–${it.year_max}` }),
    ]);
    attachWardrobeHoverCycle(card, imgEl, badgeEl, counterEl, barFillEl, samples, it.label);
    row.appendChild(card);
  });
}

function getWardrobeFilterValues() {
  return {
    q: (document.getElementById("w-filter-query")?.value || "").trim().toLowerCase(),
    gender: document.getElementById("w-filter-gender")?.value || "all",
    region: document.getElementById("w-filter-region")?.value || "all",
    era: document.getElementById("w-filter-era")?.value || "all",
    sort: document.getElementById("w-sort")?.value || "count",
  };
}

function filterWardrobeInstances(insts, f) {
  let lo = 0, hi = 9999;
  if (f.era !== "all") {
    const [a, b] = f.era.split("-").map(Number);
    lo = a; hi = b;
  }
  return insts.filter((x) => {
    if (f.gender !== "all" && x.g !== f.gender) return false;
    if (f.region !== "all" && x.r !== f.region) return false;
    if (x.y < lo || x.y > hi) return false;
    return true;
  });
}

function renderWardrobeCatalog() {
  const grid = document.getElementById("wardrobe-grid");
  const meta = document.getElementById("wardrobe-meta");
  const resetBtn = document.getElementById("w-reset-btn");
  if (!grid || !WARDROBE) return;

  const f = getWardrobeFilterValues();
  const hasFilter = STATE.wardrobeCat !== "all" || f.q || f.gender !== "all" || f.region !== "all" || f.era !== "all";
  if (resetBtn) resetBtn.hidden = !hasFilter;

  const rows = [];
  WARDROBE.items.forEach((it) => {
    if (STATE.wardrobeCat !== "all" && it.category !== STATE.wardrobeCat) return;
    if (f.q && !it.label.toLowerCase().includes(f.q) && !it.description.toLowerCase().includes(f.q) && !it.key.includes(f.q)) return;
    const matched = filterWardrobeInstances(it.instances, f);
    if (!matched.length) return;
    const yrs = matched.map((x) => x.y).sort((a, b) => a - b);
    const med = yrs[Math.floor(yrs.length / 2)];
    const spark = it.sparkline.map((s) => ({
      ...s,
      count: matched.filter((x) => x.y >= s.start && x.y <= s.end).length,
    }));
    rows.push({
      item: it,
      matched,
      count: matched.length,
      hero: matched[0],
      yMin: yrs[0],
      yMax: yrs[yrs.length - 1],
      yMed: med,
      nFilms: new Set(matched.map((x) => x.film)).size,
      nCountries: new Set(matched.map((x) => x.co).filter(Boolean)).size,
      spark,
    });
  });

  if (f.sort === "count") rows.sort((a, b) => b.count - a.count || a.yMed - b.yMed);
  else if (f.sort === "earliest") rows.sort((a, b) => a.yMed - b.yMed || b.count - a.count);
  else if (f.sort === "latest") rows.sort((a, b) => b.yMed - a.yMed || b.count - a.count);
  else if (f.sort === "span") rows.sort((a, b) => (b.yMax - b.yMin) - (a.yMax - a.yMin) || b.count - a.count);
  else if (f.sort === "alpha") rows.sort((a, b) => a.item.label.localeCompare(b.item.label));

  const totTags = rows.reduce((s, r) => s + r.count, 0);
  if (meta) {
    meta.textContent = `${rows.length} clothing and object types, ${totTags.toLocaleString()} tags. Click a card to see every example.`;
  }

  grid.innerHTML = "";
  if (!rows.length) {
    grid.appendChild(el("p", { class: "view-sub", text: "No clothing items match the current filters." }));
    return;
  }

  rows.forEach((r) => {
    const it = r.item;
    const catLabel = it.category === "headwear" ? "Headwear" : it.category === "garment" ? "Garment" : "Accessory";
    const samples = buildHoverSamples(r.matched, 12);
    const imgEl = el("img", { src: r.hero.img, alt: `${it.label} — ${r.hero.y} ${r.hero.c}`, loading: "lazy" });
    const badgeEl = el("span", { class: "w-plate-badge", text: `${r.hero.y} · ${r.hero.c}` });
    const counterEl = el("span", { class: "w-plate-cycle-idx", text: `1/${samples.length}` });
    const barFillEl = el("span", { class: "w-plate-progress-fill" });
    const card = el("button", {
      type: "button",
      class: "w-card",
      onClick: () => openWardrobeItem(it.key, true),
    }, [
      el("div", { class: "w-card-plate" }, [
        imgEl,
        counterEl,
        el("span", { class: "w-plate-cat", text: catLabel }),
        badgeEl,
        el("span", { class: "w-plate-progress" }, [barFillEl]),
      ]),
      el("div", { class: "w-card-head" }, [
        el("span", { class: "w-card-title", text: it.label }),
        el("span", { class: "w-card-count", text: String(r.count) }),
      ]),
      el("p", { class: "w-card-meta", text: `${r.yMin}–${r.yMax} · med ${r.yMed} · ${r.nFilms} films` }),
      buildSparklineSvg(r.spark),
      el("p", { class: "w-card-sub", text: `${r.nCountries} countries · Click to inspect all ${r.count} crops →` }),
    ]);
    attachWardrobeHoverCycle(card, imgEl, badgeEl, counterEl, barFillEl, samples, it.label);
    grid.appendChild(card);
  });
}

function openWardrobeItem(key, pushHash = true) {
  if (!WARDROBE_MAP[key]) return;
  STATE.wardrobeItemKey = key;
  document.getElementById("wardrobe-catalog-panel").hidden = true;
  document.getElementById("wardrobe-detail-panel").hidden = false;
  if (pushHash) history.replaceState(null, "", `#wardrobe/${encodeURIComponent(key)}`);
  renderWardrobeDetail();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeWardrobeItem(pushHash = true) {
  STATE.wardrobeItemKey = null;
  const catP = document.getElementById("wardrobe-catalog-panel");
  const detP = document.getElementById("wardrobe-detail-panel");
  if (catP) catP.hidden = false;
  if (detP) detP.hidden = true;
  if (pushHash && STATE.view === "wardrobe") history.replaceState(null, "", "#wardrobe");
}

function renderWardrobeDetail() {
  const it = WARDROBE_MAP[STATE.wardrobeItemKey];
  if (!it) return;
  const f = getWardrobeFilterValues();
  const matched = filterWardrobeInstances(it.instances, f);
  const sortMode = document.getElementById("w-detail-sort")?.value || "best";

  // Stats and timeline reflect all matching crops; gallery respects 1-per-film deduplication
  const allMatched = [...matched];
  const yrs = allMatched.map((x) => x.y).sort((a, b) => a - b);
  const menN = allMatched.filter((x) => x.g === "man").length;
  const womN = allMatched.filter((x) => x.g === "woman").length;
  const chN = allMatched.filter((x) => x.g === "child").length;
  const usN = allMatched.filter((x) => x.r === "US").length;
  const intlN = allMatched.length - usN;
  const filmsN = new Set(allMatched.map((x) => x.film)).size;

  // Deduplicate to 1 best crop per distinct film when "one_per_film" is active
  let list;
  if (STATE.wardrobeDedupe === "one_per_film") {
    const byFilm = new Map();
    const ranked = [...allMatched].sort((a, b) => (a.fo ?? 0) - (b.fo ?? 0) || b.sc - a.sc || a.y - b.y);
    ranked.forEach((x) => {
      if (!byFilm.has(x.film)) byFilm.set(x.film, x);
    });
    list = [...byFilm.values()];
  } else {
    list = [...allMatched];
  }

  if (sortMode === "earliest") list.sort((a, b) => a.y - b.y || b.sc - a.sc);
  else if (sortMode === "latest") list.sort((a, b) => b.y - a.y || b.sc - a.sc);
  else if (STATE.wardrobeDedupe === "all") list.sort((a, b) => (a.fo ?? 0) - (b.fo ?? 0) || b.sc - a.sc || a.y - b.y);
  else list.sort((a, b) => b.sc - a.sc || a.y - b.y);

  // Sync dedupe pill counts & active state
  document.querySelectorAll("#w-detail-dedupe-controls .tab-link").forEach((btn) => {
    const mode = btn.dataset.dedupe;
    btn.classList.toggle("active", mode === STATE.wardrobeDedupe);
    if (mode === "one_per_film") btn.textContent = `1 per film (${filmsN})`;
    else btn.textContent = `All crops (${allMatched.length})`;
  });

  document.getElementById("w-detail-kicker").textContent =
    `${it.category.toUpperCase()} · ${allMatched.length} TAGGED CROPS ACROSS ${filmsN} FILMS${allMatched.length !== it.count ? ` (FILTERED FROM ${it.count})` : ""}`;
  document.getElementById("w-detail-title").textContent = `${allMatched.length.toLocaleString()} ${it.label}`;
  document.getElementById("w-detail-desc").textContent = it.description;

  const statsEl = document.getElementById("w-detail-stats");
  statsEl.innerHTML = "";
  [
    ["Span", yrs.length ? `${yrs[0]}–${yrs[yrs.length - 1]} (med ${yrs[Math.floor(yrs.length / 2)]})` : "—"],
    ["Unique films", String(filmsN)],
    ["Gender", `${menN}M · ${womN}W · ${chN}C`],
    ["Geography", `${usN} U.S. · ${intlN} International`],
  ].forEach(([k, v]) => {
    statsEl.appendChild(el("span", {}, [`${k}: `, el("strong", { text: v })]));
  });

  const chartBox = document.getElementById("w-detail-chart");
  chartBox.innerHTML = "";
  chartBox.appendChild(buildDetailTimelineSvg(allMatched));

  document.getElementById("w-detail-wall-count").textContent =
    STATE.wardrobeDedupe === "one_per_film"
      ? `${list.length} films, one crop each. Click a crop to open its frame.`
      : `${list.length} crops from ${filmsN} films. Click a crop to open its frame.`;

  const wall = document.getElementById("w-specimen-wall");
  wall.innerHTML = "";
  const isHead = it.crop_mode === "head";
  list.forEach((inst) => {
    const btn = el("button", {
      type: "button",
      class: "w-grab",
      title: `${inst.y} ${inst.c}, ${inst.co} — Box #${inst.bid} (click to open full film still)`,
      onClick: () => {
        const film = FILM_MAP[inst.film];
        if (!film) return;
        const fIdx = Math.max(0, film.frames.findIndex((fr) => fr.frame_id === inst.fid));
        STATE.highlightBoxId = inst.bid;
        STATE.overlays = { figures: true, hats: it.category === "headwear", social: false, motion: false };
        openInspector(inst.film, fIdx >= 0 ? fIdx : 0);
      },
    }, [
      el("div", { class: `w-grab-frame${isHead ? " is-head" : ""}` }, [
        el("img", { src: inst.img, alt: `${it.label} in ${inst.c} (${inst.y})`, loading: "lazy" }),
      ]),
      el("span", { class: "w-grab-yr", text: String(inst.y) }),
      el("span", { class: "w-grab-place", text: `${inst.c}, ${inst.co}` }),
    ]);
    wall.appendChild(btn);
  });
}

function initWardrobeControls() {
  document.querySelectorAll("#wardrobe-cat-pills .tab-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#wardrobe-cat-pills .tab-link").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      STATE.wardrobeCat = btn.dataset.wcat;
      renderWardrobeCatalog();
    });
  });
  ["w-filter-query", "w-filter-gender", "w-filter-region", "w-filter-era", "w-sort"].forEach((id) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.addEventListener(id === "w-filter-query" ? "input" : "change", () => {
      renderWardrobeCatalog();
      if (STATE.wardrobeItemKey) renderWardrobeDetail();
    });
  });
  const resetBtn = document.getElementById("w-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      STATE.wardrobeCat = "all";
      document.querySelectorAll("#wardrobe-cat-pills .tab-link").forEach((b) => b.classList.toggle("active", b.dataset.wcat === "all"));
      document.getElementById("w-filter-query").value = "";
      document.getElementById("w-filter-gender").value = "all";
      document.getElementById("w-filter-region").value = "all";
      document.getElementById("w-filter-era").value = "all";
      renderWardrobeCatalog();
    });
  }
  const backBtn = document.getElementById("w-back-btn");
  if (backBtn) backBtn.addEventListener("click", () => closeWardrobeItem(true));
  const detailSort = document.getElementById("w-detail-sort");
  if (detailSort) detailSort.addEventListener("change", renderWardrobeDetail);
  initGarmentStudio();
  document.querySelectorAll("#w-detail-dedupe-controls .tab-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      STATE.wardrobeDedupe = btn.dataset.dedupe;
      renderWardrobeDetail();
    });
  });

  const shareItemBtn = document.getElementById("w-share-item-btn");
  if (shareItemBtn) {
    shareItemBtn.addEventListener("click", () => {
      if (!STATE.wardrobeItemKey) return;
      const hash = `#wardrobe/${encodeURIComponent(STATE.wardrobeItemKey)}`;
      history.replaceState(null, "", hash);
      shareLink({ url: `${location.origin}/${hash}`, title: "Sidewalk Archive wardrobe" }, shareItemBtn, "Copy link to this item");
    });
  }
}

function renderGazeChart(mode = "all") {
  const container = document.getElementById("gaze-chart");
  const footnote = document.getElementById("gaze-footnote");
  container.innerHTML = "";

  const f = chartFrame(container, { W: 924, H: 316, M: { top: 22, right: 26, bottom: 48, left: 46 } }, () => renderGazeChart(mode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const ls = f.labelSize;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Direct camera gaze over time" });
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);
  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f, { dashMid: false });

  const pred = mode === "stationary" ? (fr) => fr.camera_setup === "stationary_eye" : () => true;
  const numFn = mode === "ack" ? (fr) => fr.acknowledgment_gestures : (fr) => fr.direct_camera_gaze;
  const yearSeen = {};

  DATA.films.forEach((film) => {
    const m = getFilmSubsetMetric(film, pred, numFn, (fr) => fr.visible_faces, 5);
    if (m.rate === null) return;
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.22;
    const cx = xScale(film.year + jitter);
    const cy = yScale(m.rate);
    const r = Math.min(6, Math.max(2.6, 2.2 + Math.sqrt(m.den) * 0.38)) * f.dotScale;
    const fill = film.city_tier === "regional" ? "var(--c-red)" : "var(--teal)";

    const dot = svgEl("circle", { cx, cy, r, fill, "fill-opacity": "0.26", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [`${film.city}, ${film.country} · ${film.city_tier}`, `${mode === "ack" ? "Gestures" : "Direct gaze"}: ${m.num}/${m.den} (${pct(m.rate, 0)})`]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.26");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  if (mode === "tier") {
    drawEraCurve(svg, DATA.summary.gaze_regional.eras, xScale, yScale, "var(--c-red)", { offsetX: -2, labelDy: -11, labelSize: ls });
    drawEraCurve(svg, DATA.summary.gaze_metropolis.eras, xScale, yScale, "var(--teal)", { offsetX: 2, dash: "5 4", labelDy: 16, labelSize: ls });
  } else {
    const s = mode === "stationary" ? DATA.summary.gaze_stationary : mode === "ack" ? DATA.summary.ack_all : DATA.summary.gaze_all;
    drawEraCurve(svg, s.eras, xScale, yScale, mode === "ack" ? "var(--c-gold)" : "var(--c-red)", { labelSize: ls });
  }

  drawChartLegend(container, svg, mode === "tier"
    ? [{ c: "var(--c-red)", t: "Regional towns" }, { c: "var(--teal)", t: "Big cities", dash: true }]
    : [{ c: mode === "ack" ? "var(--c-gold)" : "var(--c-red)", t: "Era average, 95% band" }, { c: "var(--teal)", t: "Big-city film", dot: true }, { c: "var(--c-red)", t: "Regional town film", dot: true }], f, { spacing: 5.7 });

  if (mode === "stationary") {
    footnote.textContent = "Stationary tripod-level cameras only, excluding moving vehicles and elevated views.";
  } else if (mode === "tier") {
    footnote.textContent = `Small-town viewers stared into the early lens far more often (${eraPct(DATA.summary.gaze_regional, "1888–1903")} in 1888–1903) than big-city pedestrians (${eraPct(DATA.summary.gaze_metropolis, "1888–1903")}).`;
  } else if (mode === "ack") {
    footnote.textContent = "Overt waves, hat-tips, and smiles directed straight at the camera operator.";
  } else {
    footnote.textContent = "Share of foreground passersby looking directly into the camera lens. Each dot is one film.";
  }
  if (compact) footnote.textContent += PAUSE_NOTE;
}

function renderDistanceControl() {
  const strip = document.getElementById("distance-strip");
  if (!strip) return;
  strip.innerHTML = "";
  const d = DATA.summary.gaze_by_distance || {};
  [
    { key: "close", name: "Close lens (<5m)", sub: "Handheld proximity still draws glances" },
    { key: "medium", name: "Medium distance (5–15m)", sub: "Full-figure street shots mostly ignored" },
    { key: "distant", name: "Distant vantage (>15m)", sub: "Zero direct glances across wide avenues" },
  ].forEach((c) => {
    const info = d[c.key] || { total_num: 0, total_den: 0, rate: 0, n_films: 0 };
    const r = info.rate || 0;
    strip.appendChild(
      el("div", { class: "drawer-stat-item" }, [
        el("dt", { text: c.name }),
        el("dd", {}, [
          `${pct(r, 1)} (${info.total_num}/${info.total_den})`,
          el("span", { class: "drawer-stat-sub", text: `${info.n_films} films · ${c.sub}` }),
        ]),
      ])
    );
  });
}

function drawMotorLegend(container, svg, series, left, height, compact) {
  if (!compact) {
    let x = left;
    for (const item of series) {
      svg.appendChild(svgEl("circle", { cx: x + 3.5, cy: height - 11, r: 3.5, fill: item.color }));
      svg.appendChild(svgEl("text", { x: x + 11, y: height - 8, fill: "var(--c-label)", "font-family": "Overpass, sans-serif", "font-size": 10.5 }, item.label));
      x += item.label.length * 6.3 + 28;
    }
    return;
  }
  const legend = el("div", { class: "motor-legend" });
  legend.classList.toggle("has-values", !!series[0].eras);
  for (const item of series) {
    const key = el("span", { class: "motor-legend-item", text: item.label });
    key.style.setProperty("--series-color", item.color);
    key.classList.toggle("is-dashed", !!item.dash);
    key.classList.toggle("is-dot", !!item.dot);
    if (item.eras) key.append(el("b"));
    legend.append(key);
  }
  container.append(legend);
  return legend;
}

function bindMotorEras(svg, legend, series, xScale, crosshair) {
  const eras = series[0].eras;
  if (!eras.length) return;
  const positions = eras.map(era => xScale(era.mid_year ?? (era.start + era.end) / 2));
  const values = legend.querySelectorAll("b");
  const period = el("strong");
  legend.before(el("div", { class: "motor-era" }, [period, el("span", { text: "Tap the plot to explore" })]));
  svg.setAttribute("role", "slider");
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("aria-label", "Vehicle shares by era");
  svg.setAttribute("aria-valuemin", "1");
  svg.setAttribute("aria-valuemax", String(eras.length));
  let selected;
  function select(index) {
    selected = Math.max(0, Math.min(index, eras.length - 1));
    const era = eras[selected].era;
    STATE.motorEra = era;
    period.textContent = era;
    crosshair.moveTo(positions[selected]);
    const summary = series.map((item, i) => {
      const rate = item.eras.find(point => point.era === era)?.rate;
      values[i].textContent = pct(rate, 1);
      return item.label + " " + values[i].textContent;
    });
    svg.setAttribute("aria-valuenow", String(selected + 1));
    svg.setAttribute("aria-valuetext", [era, ...summary].join(", "));
  }
  function selectAt(event) {
    const rect = svg.getBoundingClientRect();
    const x = (event.clientX - rect.left) * svg.viewBox.baseVal.width / rect.width;
    const nearest = positions.reduce((best, pos, i) => Math.abs(pos - x) < Math.abs(positions[best] - x) ? i : best, 0);
    if (selected !== nearest) select(nearest);
  }
  svg.addEventListener("click", selectAt);
  svg.addEventListener("pointermove", event => { if (event.buttons === 1) selectAt(event); });
  svg.addEventListener("keydown", event => {
    const keys = { ArrowRight: selected + 1, ArrowUp: selected + 1, ArrowLeft: selected - 1, ArrowDown: selected - 1, Home: 0, End: eras.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  });
  select(eras.findIndex(era => era.era === STATE.motorEra));
}

function renderMotorChart(mode = "three") {
  const container = document.getElementById("motor-chart");
  const footnote = document.getElementById("motor-footnote");
  container.innerHTML = "";

  const compact = matchMedia("(max-width: 760px)").matches;
  const W = compact ? container.clientWidth : 924;
  if (!W) return; // The Findings panel is hidden. Its resize observer redraws it when shown.
  const H = compact ? 296 : 316;
  const M = compact
    ? { top: 38, right: mode === "three" ? 18 : 44, bottom: 28, left: 42 }
    : { top: 22, right: mode === "three" ? 26 : 54, bottom: 48, left: 46 };
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const xScale = (yr) => M.left + ((yr - X_MIN) / (X_MAX - X_MIN)) * iw;
  const yScale = (r) => M.top + (1 - Math.min(1, Math.max(0, r))) * ih;
  const yReg = (k) => M.top + (1 - Math.min(1, k / 300000)) * ih;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Urban transit modes over time" });
  const crosshair = attachCrosshair(svg, M, W, H, ih);
  drawPrivacyPauseBand(svg, xScale, M, ih, false, !compact);
  const sparseNote = compact ? PAUSE_NOTE : "";
  const axisText = { fill: compact ? "var(--ink-2)" : "var(--ink-3)", "font-family": "Overpass Mono, monospace", "font-size": compact ? 12 : 10 };
  const yearTicks = compact ? YEAR_TICKS.filter((_, i) => i % 3 === 0 || i === YEAR_TICKS.length - 1) : YEAR_TICKS;
  container.append(svg);

  [0, 0.25, 0.5, 0.75, 1.0].forEach((v) => {
    const y = yScale(v);
    svg.appendChild(svgEl("line", { x1: M.left, x2: W - M.right, y1: y, y2: y, stroke: v === 0.5 ? "var(--c-grid-mid)" : "var(--c-grid)", "stroke-dasharray": v === 0.5 ? "3 4" : "" }));
    svg.appendChild(svgEl("text", { x: M.left - 10, y: y + 3.5, "text-anchor": "end", ...axisText }, `${Math.round(v * 100)}%`));
  });

  yearTicks.forEach((yr) => {
    const x = xScale(yr);
    svg.appendChild(svgEl("line", { x1: x, x2: x, y1: M.top + ih, y2: M.top + ih + 4, stroke: "var(--c-tick)" }));
    svg.appendChild(svgEl("text", { x, y: M.top + ih + 18, "text-anchor": "middle", ...axisText }, String(yr)));
  });

  const crossoverYear = DATA.summary.motor_crossover_year;
  if (Number.isFinite(crossoverYear) && (compact || mode !== "three")) {
    const cx = xScale(crossoverYear);
    svg.appendChild(svgEl("line", { x1: cx, x2: cx, y1: compact ? 23 : M.top, y2: mode === "three" ? yScale(.5) : M.top + ih,
      stroke: "var(--teal)", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: ".7" }));
    svg.appendChild(svgEl("text", { x: cx + 5, y: compact ? 19 : M.top + 12, fill: "var(--teal)", "font-family": "Overpass, sans-serif", "font-size": compact ? 12 : 10 },
      compact ? `c. ${Math.round(crossoverYear)} · Autos overtake horses` : `50% (~${crossoverYear})`));
  }

  if (mode === "three") {
    const series = [
      { color: "var(--vermilion)", label: "Horse-drawn", eras: DATA.summary.transit_horse.eras },
      { color: "var(--ochre)", label: "Streetcar", eras: DATA.summary.transit_streetcar.eras, dash: "5 3" },
      { color: "var(--teal)", label: "Automobile", eras: DATA.summary.transit_auto.eras },
    ];
    series.forEach(item => drawEraCurve(svg, item.eras, xScale, yScale, item.color, {
      showCI: false, showLabels: !compact, dash: item.dash, labelDy: item.dash ? 14 : -8,
    }));
    const legend = drawMotorLegend(container, svg, series, M.left, H, compact);
    if (compact) bindMotorEras(svg, legend, series, xScale, crosshair);
    const totVeh = DATA.totals.automobiles + DATA.totals.horse_vehicles + DATA.totals.streetcars;
    footnote.textContent = `Share of all ${totVeh.toLocaleString()} counted road and rail vehicles (1888–2024). The final working horse-drawn vehicle in the corpus is a 1957 cart in Beijing, China.` + sparseNote;
    return;
  }

  [0, 75, 150, 225, 300].forEach((mVal) => {
    const y = yReg(mVal * 1000);
    svg.appendChild(svgEl("text", { x: W - M.right + 8, y: y + 3.5, "text-anchor": "start", ...axisText }, `${mVal}M`));
  });

  const regPts = DATA.fhwa_us_registrations.map((d) => ({ x: xScale(d.year), y: yReg(d.vehicles_k) }));
  svg.appendChild(svgEl("path", { d: monotoneSplinePath(regPts), fill: "none", stroke: "var(--ink-3)", "stroke-width": 1.6, "stroke-dasharray": "4 4" }));

  const pred = mode === "everyday" ? (fr) => fr.scene_type !== "parade_or_event" : () => true;
  const yearSeen = {};
  DATA.films.forEach((film) => {
    const frs = film.frames.filter((fr) => fr.usable_outdoor_street && fr.sampling !== "dense" && pred(fr));
    const av = frs.reduce((s, fr) => s + fr.automobiles, 0);
    const hv = frs.reduce((s, fr) => s + fr.horse_vehicles, 0);
    if (av + hv < 1) return;
    const rate = av / (av + hv);
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.22;
    const cx = xScale(film.year + jitter);
    const cy = yScale(rate);
    const r = Math.min(6, Math.max(2.6, 2.2 + Math.sqrt(av + hv) * 0.48));
    const dot = svgEl("circle", { cx, cy, r, fill: rate >= 0.5 ? "var(--teal)" : "var(--c-red)", "fill-opacity": "0.28", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [`${film.city}, ${film.country}`, `Autos: ${av} · Horse: ${hv} (${pct(rate, 0)} auto)`]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.28");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  const series = mode === "everyday" ? DATA.summary.motor_everyday : DATA.summary.motor_all;
  drawEraCurve(svg, series.eras, xScale, yScale, "var(--teal)", { showCI: false, showLabels: !compact });
  drawMotorLegend(container, svg, [
    { color: "var(--teal)", label: "Auto share per film & era" },
    { color: "var(--c-red)", label: "Horse-majority film", dot: true },
    { color: "var(--ink-3)", label: "U.S. registrations (right axis)", dash: "4 4" },
  ], M.left, H, compact);

  const trE = DATA.summary.motor_everyday.trend;
  const trA = DATA.summary.motor_all.trend;
  footnote.textContent = (mode === "everyday"
    ? `Everyday streets only (${trE.n_films} films, Spearman ρ = ${trE.spearman_rho}, ${fmtP(trE.spearman_p)}).`
    : `All ${trA.n_films} films with road vehicles (${DATA.totals.automobiles} autos, ${DATA.totals.horse_vehicles} horse vehicles).`) + sparseNote;
}

function initMotorChart() {
  const container = document.getElementById("motor-chart");
  const picker = document.getElementById("motor-mode");
  const tabs = document.querySelectorAll("#motor-mode-controls .tab-link");
  function chooseMode(mode) {
    picker.value = mode;
    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
      tab.setAttribute("aria-pressed", String(tab.dataset.mode === mode));
    });
    renderMotorChart(mode);
  }
  tabs.forEach(tab => {
    picker.add(new Option(tab.textContent, tab.dataset.mode));
    tab.addEventListener("click", () => chooseMode(tab.dataset.mode));
  });
  picker.addEventListener("change", () => chooseMode(picker.value));
  chooseMode("three");
  function redrawAtCurrentWidth() {
    if (!container.clientWidth) return;
    const width = matchMedia("(max-width: 760px)").matches ? container.clientWidth : 924;
    if (container.querySelector("svg")?.viewBox.baseVal.width !== width) renderMotorChart(picker.value);
  }
  new ResizeObserver(() => requestAnimationFrame(redrawAtCurrentWidth)).observe(container);
}

// Fills the women's-share figures in the prose from the data, so the text
// stays right when new films are added.
function fillWomenFigures() {
  const set = (id, text) => { const node = document.getElementById(id); if (node && text) node.textContent = text; };
  const pc = (r) => `${Math.round(r * 100)}%`;
  const range = (eras) => {
    const rates = eras.filter((e) => e && e.rate !== null && e.rate !== undefined).map((e) => Math.round(e.rate * 100));
    if (!rates.length) return "";
    const lo = Math.min(...rates), hi = Math.max(...rates);
    return lo === hi ? `${lo}%` : `${lo}%–${hi}%`;
  };
  const box = DATA.summary.box_grounded?.female_share?.eras || [];
  const byStart = (eras, a, b) => eras.filter((e) => e.start >= a && e.start <= b);
  if (box.length) {
    set("fem-box-total", box.reduce((n, e) => n + (e.total_den || 0), 0).toLocaleString());
    set("fem-box-early", range(byStart(box, 1888, 1932)));
    set("fem-box-mid", range(byStart(box, 1933, 1999)));
    const e2000 = box.find((e) => e.start === 2000);
    const e2010 = box.find((e) => e.start === 2010);
    if (e2000) { set("fem-box-2000", pc(e2000.rate)); set("fem-lead-2000", pc(e2000.rate)); }
    if (e2010) { set("fem-box-2010", pc(e2010.rate)); set("fem-lead-2010", pc(e2010.rate)); }
  }
  const all = DATA.summary.female_all.eras;
  set("fem-all-early", range(byStart(all, 1888, 1932)));
  set("fem-all-mid", range(byStart(all, 1933, 1999)));
  set("fem-all-late", range(byStart(all, 2000, 2030)));
}

// Fills the roadway finding's method notes from DATA.summary.roadway.
function fillRoadwayFigures() {
  const R = DATA.summary.roadway;
  if (!R) return;
  const set = (id, text) => { const node = document.getElementById(id); if (node && text) node.textContent = text; };
  const pc = (r) => `${Math.round(r * 100)}%`;
  const p = (v) => (v < 0.001 ? "p < 0.001" : `p = ${(Math.round(v * 1000 + 1e-6) / 1000).toFixed(3)}`);
  const or = (x) => x.odds_ratio.toFixed(2);
  set("road-coded", R.n_people_coded.toLocaleString());
  if (R.n_workers_excluded !== undefined) set("road-workers", R.n_workers_excluded.toLocaleString());
  if (R.n_vehicle_excluded !== undefined) set("road-vehicle", R.n_vehicle_excluded.toLocaleString());
  const e = (name) => R.all.eras.find((x) => x.era === name);
  if (e("1888–1911")) set("road-e1", pc(e("1888–1911").rate));
  if (e("1912–1932")) set("road-e2", pc(e("1912–1932").rate));
  const reg = R.regression_1888_1932;
  set("road-or", or(reg.controlled));
  set("road-or-ci", `95% CI ${reg.controlled.or_ci_lo.toFixed(2)}–${reg.controlled.or_ci_hi.toFixed(2)}`);
  set("road-or-p", p(reg.controlled.p_value));
  set("road-or-us", `OR ${or(reg.us_only)}, ${p(reg.us_only.p_value)}`);
  set("road-or-eu", `OR ${or(reg.europe_only)}, ${p(reg.europe_only.p_value)}`);
  set("road-or-row", `OR ${or(reg.elsewhere_only)}, ${p(reg.elsewhere_only.p_value)}`);
  set("road-or-row-late", `OR ${or(reg.elsewhere_after_1932)}, ${p(reg.elsewhere_after_1932.p_value)}`);
  set("road-audit-frames", String(R.audit.frames));
  set("road-audit-e1", pc(R.audit.eras["1888–1911"].agreement));
  set("road-audit-e2", pc(R.audit.eras["1912–1932"].agreement));
}

const ROADWAY_REGIONS = {
  usa: { label: "United States", color: "var(--c-usa)", dot: "var(--c-usa-dot)" },
  europe: { label: "Europe", color: "var(--c-europe)", dot: "var(--c-europe-dot)" },
  elsewhere: { label: "Rest of the world", color: "var(--c-else)", dot: "var(--c-else-dot)" },
};
let roadwayMode = "all";

function renderRoadwayChart(mode = roadwayMode) {
  roadwayMode = mode;
  const container = document.getElementById("roadway-chart");
  const footnote = document.getElementById("roadway-footnote");
  const R = DATA.summary.roadway;
  if (!container || !R) return;
  container.innerHTML = "";
  const f = chartFrame(container, { W: 924, H: 316, M: { top: 22, right: 26, bottom: 48, left: 46 }, yMax: 1 }, () => renderRoadwayChart(roadwayMode));
  const { W, H, M, ih, xScale, yScale, compact } = f;
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Share of pedestrians in the roadway on everyday streets, 1888–1975" });
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);
  drawPercentAxes(svg, f, { ticks: [0, 0.25, 0.5, 0.75, 1], dashMid: true });

  const single = mode !== "compare";
  const allColor = "var(--c-europe)";
  const pts = R.film_points.filter((pt) => mode === "all" || mode === "compare" || pt.region === mode);
  const yearSeen = {};
  pts.forEach((pt) => {
    const film = FILM_MAP[pt.film_id];
    if (!film || pt.total < 1) return;
    const k = yearSeen[pt.year] || 0;
    yearSeen[pt.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.22;
    const cx = xScale(pt.year + jitter);
    const cy = yScale(pt.road / pt.total);
    // Area grows with the number of people placed, so one- and two-person dots stay small.
    const r = Math.min(10, 1.4 + Math.sqrt(pt.total) * 1.15) * f.dotScale;
    const fill = mode === "all" ? allColor : ROADWAY_REGIONS[pt.region].color;
    const base = mode === "compare" ? "0.18" : "0.26";
    const dot = svgEl("circle", { cx, cy, r, fill, "fill-opacity": base, stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)"; dot.setAttribute("stroke-width", "1.4"); dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [`${film.city}, ${film.country}`, `In roadway: ${pt.road} of ${pt.total} ${pt.total === 1 ? "person" : "people"} (${pct(pt.road / pt.total, 0)})`, "Click to open the frame with the most people placed"]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = ""; dot.setAttribute("fill-opacity", base);
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id, pt.frame_idx ?? null));
    svg.appendChild(dot);
  });

  const tap = compact ? "tap a dot to inspect" : "click any dot to inspect";
  if (single) {
    const color = mode === "all" ? allColor : ROADWAY_REGIONS[mode].color;
    const dotColor = mode === "all" ? "var(--c-europe-dot)" : ROADWAY_REGIONS[mode].dot;
    drawEraCurve(svg, R[mode].eras, xScale, yScale, color, { labelDy: -11, labelSize: f.labelSize });
    drawChartLegend(container, svg, [
      { c: color, t: "Period average + 95% confidence band (films resampled)" },
      { c: dotColor, t: `Individual films, sized by people placed (${tap})`, dot: true },
    ], f);
  } else {
    Object.entries(ROADWAY_REGIONS).forEach(([key, reg]) => {
      drawEraCurve(svg, R[key].eras, xScale, yScale, reg.color, { showCI: false, showLabels: false });
    });
    drawChartLegend(container, svg, Object.values(ROADWAY_REGIONS).map((reg) => ({ c: reg.color, t: reg.label })), f);
  }

  if (footnote) {
    const reg = R.regression_1888_1932;
    const fp = (v) => (v < 0.001 ? "p < 0.001" : `p = ${(Math.round(v * 1000 + 1e-6) / 1000).toFixed(3)}`);
    const orTxt = (x) => `odds ratio ${x.odds_ratio.toFixed(2)}, ${fp(x.p_value)}`;
    const nFilms = (key) => R[key].eras.reduce((n, e) => n + e.n_films, 0);
    const notes = {
      all: "People in the roadway or at a crossing, as a share of everyone in the roadway or on the sidewalk, on everyday streets. Locations coded by Claude and checked blind against a historian's labels.",
      compare: "Period averages for each region, without confidence bands. Switch to a single region to see its bands and films.",
      usa: `${nFilms("usa")} American films. 1912–1932 against 1888–1911: ${orTxt(reg.us_only)}.`,
      europe: `${nFilms("europe")} European films, Russia included. 1912–1932 against 1888–1911: ${orTxt(reg.europe_only)}.`,
      elsewhere: `${nFilms("elsewhere")} films from Asia, the Middle East, Africa, Latin America, Canada and Australia. 1912–1932 against 1888–1911: ${orTxt(reg.elsewhere_only)}; 1933–1975 against 1888–1932: ${orTxt(reg.elsewhere_after_1932)}.`,
    };
    footnote.textContent = notes[mode] + " Films after 1975 are left out because too few people in them could be placed.";
  }
}

function initRoadwayChart() {
  const picker = document.getElementById("roadway-mode");
  const tabs = document.querySelectorAll("#roadway-mode-controls .tab-link");
  if (!picker || !DATA.summary.roadway) return;
  function chooseMode(mode) {
    picker.value = mode;
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
      tab.setAttribute("aria-pressed", String(tab.dataset.mode === mode));
    });
    renderRoadwayChart(mode);
  }
  tabs.forEach((tab) => {
    picker.add(new Option(tab.textContent, tab.dataset.mode));
    tab.addEventListener("click", () => chooseMode(tab.dataset.mode));
  });
  picker.addEventListener("change", () => chooseMode(picker.value));
  chooseMode("all");
}

function renderWomenChart() {
  const container = document.getElementById("female-chart");
  const footnote = document.getElementById("female-footnote");
  if (!container) return;
  container.innerHTML = "";

  const f = chartFrame(container, { W: 924, H: 316, M: { top: 22, right: 26, bottom: 48, left: 46 }, yMax: 0.8 }, renderWomenChart);
  const { W, H, M, ih, xScale, yScale, compact } = f;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Women's share of adults on the street over time" });
  container.appendChild(svg);
  const crosshair = attachCrosshair(svg, M, W, H, ih);
  drawPrivacyPauseBand(svg, xScale, M, ih, compact, !compact);
  drawPercentAxes(svg, f, { ticks: [0, 0.25, 0.5, 0.75], dashMid: true });

  const yearSeen = {};
  DATA.films.forEach((film) => {
    if (film.metrics.female_share === null) return;
    const k = yearSeen[film.year] || 0;
    yearSeen[film.year] = k + 1;
    const jitter = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.22;
    const cx = xScale(film.year + jitter);
    const cy = yScale(film.metrics.female_share);
    const total = film.counts.men_visible + film.counts.women_visible;
    const r = Math.min(6, Math.max(2.6, 2.2 + Math.sqrt(total) * 0.38)) * f.dotScale;
    const dot = svgEl("circle", { cx, cy, r, fill: "var(--c-gold)", "fill-opacity": "0.26", stroke: "none", style: "cursor:pointer" });
    dot.addEventListener("mouseenter", (evt) => {
      crosshair.moveTo(cx);
      dot.style.stroke = "var(--ink)";
      dot.setAttribute("stroke-width", "1.4");
      dot.setAttribute("fill-opacity", "0.95");
      showTooltip(evt, `${film.title} (${film.year})`, [`${film.city}, ${film.country}`, `Women: ${film.counts.women_visible}/${total} (${pct(film.metrics.female_share, 0)})`]);
    });
    dot.addEventListener("mouseleave", () => {
      crosshair.hide();
      dot.style.stroke = "";
      dot.setAttribute("fill-opacity", "0.26");
      hideTooltip();
    });
    dot.addEventListener("click", () => openInspector(film.film_id));
    svg.appendChild(dot);
  });

  const series = DATA.summary.box_grounded ? DATA.summary.box_grounded.female_share : DATA.summary.female_all;
  drawEraCurve(svg, series.eras, xScale, yScale, "var(--c-gold)", { labelDy: -11, labelSize: f.labelSize });
  drawChartLegend(container, svg, [
    { c: "var(--c-gold)", t: "Era average among box-verified adults + 95% confidence band" },
    { c: "var(--c-gold-soft)", t: compact ? "Each dot is a film; tap to open" : "Each dot is a film; click to open", dot: true },
  ], f);
  if (footnote) {
    footnote.textContent = "Women as a share of adults whose sex could be identified. The line uses individually boxed adults; each dot is one film's full-frame count." + (compact ? PAUSE_NOTE : "");
  }
}

// Median shot length by era, drawn on the Method page. Recent walking-tour videos
// mostly run without a cut, so their bar is drawn past a break in the axis.
function renderAslChart() {
  const container = document.getElementById("asl-chart");
  if (!container) return;
  container.innerHTML = "";
  const compact = matchMedia(COMPACT_CHART_QUERY).matches;
  const fullW = 680;
  const W = compact ? Math.max(300, Math.round(container.clientWidth || 340)) : fullW;
  registerResponsiveChart(container, fullW, renderAslChart);
  const H = compact ? 250 : 260;
  const M = compact ? { top: 30, right: 8, bottom: 34, left: 36 } : { top: 30, right: 16, bottom: 40, left: 44 };
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const axisMax = 45;
  const breakTop = M.top + 10;
  const y = (sec) => M.top + (1 - Math.min(1, sec / axisMax)) * (ih - 10) + 10;
  const fs = compact ? 11 : 10;
  const mono = { "font-family": "Overpass Mono, monospace" };

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Median shot length by era" });
  container.appendChild(svg);

  [0, 15, 30, 45].forEach((sec) => {
    const yy = y(sec);
    svg.appendChild(svgEl("line", { x1: M.left, x2: W - M.right, y1: yy, y2: yy, stroke: "var(--c-grid)" }));
    svg.appendChild(svgEl("text", { x: M.left - 6, y: yy + 3.5, "text-anchor": "end", fill: compact ? "var(--ink-2)" : "var(--ink-3)", "font-size": fs, ...mono }, `${sec}s`));
  });

  const eras = DATA.summary.asl.eras;
  const step = iw / eras.length;
  const barW = Math.max(10, step * 0.52);
  eras.forEach((e, i) => {
    if (e.median_asl === null) return;
    const cx = M.left + (i + 0.5) * step;
    const capped = e.median_asl > axisMax;
    const top = capped ? breakTop : y(e.median_asl);
    const rect = svgEl("rect", { x: cx - barW / 2, y: top, width: barW, height: M.top + ih - top, rx: 2, fill: capped ? "var(--c-bar-capped)" : "var(--c-bar)", opacity: "0.85", style: "cursor:default" });
    rect.addEventListener("mouseenter", (evt) => {
      rect.setAttribute("opacity", "1");
      showTooltip(evt, e.era, [`Median shot: ${e.median_asl}s`, `Mean: ${e.mean_asl}s across ${e.n_films} films`]);
    });
    rect.addEventListener("mouseleave", () => { rect.setAttribute("opacity", "0.85"); hideTooltip(); });
    svg.appendChild(rect);
    if (capped) {
      // Zig-zag break across the bar to show it runs off the scale
      const by = y(axisMax) - 2;
      const half = barW / 2 + 2;
      svg.appendChild(svgEl("path", { d: `M${cx - half} ${by + 3} L${cx - half / 3} ${by - 2} L${cx + half / 3} ${by + 3} L${cx + half} ${by - 2}`, stroke: "var(--paper)", "stroke-width": 3, fill: "none" }));
    }
    svg.appendChild(svgEl("text", { x: cx, y: top - 6, "text-anchor": "middle", fill: "var(--c-bar-label)", "font-size": compact ? 10 : 9.5, ...mono }, capped ? `${Math.round(e.median_asl)}s+` : `${Math.round(e.median_asl)}s`));
    const label = compact ? `'${String(e.start).slice(2)}` : String(e.start);
    svg.appendChild(svgEl("text", { x: cx, y: M.top + ih + 16, "text-anchor": "middle", fill: compact ? "var(--ink-2)" : "var(--ink-3)", "font-size": compact ? 10 : 9.5, ...mono }, label));
  });
  svg.appendChild(svgEl("text", { x: M.left, y: H - 4, fill: "var(--ink-3)", "font-size": compact ? 9.5 : 9, ...mono }, "Era start year · median shot length per film"));
}

/* ==================== ARCHIVE WORKBENCH ==================== */
function populateEraFilter() {
  const sel = document.getElementById("filter-era");
  const eras = [...new Set(DATA.films.map((f) => f.era))];
  sel.innerHTML = `<option value="all">All eras</option>`;
  eras.forEach((era) => {
    sel.appendChild(el("option", { value: era, text: era }));
  });
}

function getFilteredFilms() {
  const era = document.getElementById("filter-era").value;
  const region = document.getElementById("filter-region").value;
  const cam = document.getElementById("filter-camera").value;
  const preset = document.getElementById("filter-preset").value;
  const q = document.getElementById("filter-query").value.trim().toLowerCase();

  const city = STATE.archiveCity;
  const chip = document.getElementById("filter-city");
  chip.hidden = !city;
  if (city) {
    chip.textContent = city.city + ", " + city.country + " ×";
    chip.setAttribute("aria-label", "Remove location filter for " + city.city + ", " + city.country);
  }
  const hasFilters = !!city || era !== "all" || region !== "all" || cam !== "all" || preset !== "all" || q !== "";
  document.getElementById("reset-filters-btn").hidden = !hasFilters;

  return DATA.films.filter((f) => {
    if (city && (f.city !== city.city || f.country !== city.country || !f.usable_frames)) return false;
    if (era !== "all" && f.era !== era) return false;
    if (region === "USA" && f.region_group !== "USA") return false;
    if (region === "International" && f.region_group === "USA") return false;
    if (cam !== "all" && f.dominant_camera !== cam) return false;
    if (preset === "has-boxes" && !f.frames.some((fr) => BOX_MAP[fr.frame_id])) return false;
    if (preset === "usable" && f.usable_frames === 0) return false;
    if (preset === "has-clip" && !f.clip_rel) return false;
    if (preset === "bareheaded" && (f.metrics.hat_rate === null || f.metrics.hat_rate >= 0.5)) return false;
    if (preset === "high-gaze" && (f.metrics.gaze_rate === null || f.metrics.gaze_rate < 0.35)) return false;
    if (preset === "has-signs" && !f.frames.some((fr) => fr.readable_signs.length > 0)) return false;
    if (q) {
      const hay = [
        f.title,
        f.city,
        f.country,
        String(f.year),
        f.film_note,
        ...f.frames.flatMap((fr) => fr.readable_signs.map((s) => s.text)),
      ].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function sortFilms(films) {
  const k = STATE.sortKey;
  const dir = STATE.sortDir;
  const getter = (f) => {
    if (["hat_rate", "gaze_rate", "auto_share", "female_share", "solo_share", "lingering_share"].includes(k)) {
      return f.metrics[k] ?? -1;
    }
    return f[k] ?? "";
  };
  return [...films].sort((a, b) => {
    const va = getter(a);
    const vb = getter(b);
    if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
    return String(va).localeCompare(String(vb)) * dir;
  });
}

function renderArchive() {
  const films = sortFilms(getFilteredFilms());
  STATE.filteredFilms = films;
  const usableCount = films.reduce((s, f) => s + f.usable_frames, 0);
  document.getElementById("explorer-meta").textContent =
    `${films.length} of ${DATA.films.length} films · ${usableCount} usable street frames`;

  renderArchiveGrid(films);
  renderArchiveTable(films);
  if (STATE.archiveMode === "map") renderWorldMap();
}

function renderArchiveGrid(films) {
  const grid = document.getElementById("film-grid");
  grid.innerHTML = "";
  films.forEach((f) => {
    const repFrame = f.frames.find((fr) => fr.usable_outdoor_street) || f.frames[0];
    const thumb = el("div", { class: "film-thumb" }, [
      el("img", { src: repFrame.rel_path, alt: `${f.title} (${f.year})`, loading: "lazy" }),
    ]);

    let hoverVid = null;
    const parts = [];
    if (f.metrics.hat_rate !== null) parts.push(`Hat ${pct(f.metrics.hat_rate)}`);
    if (f.metrics.gaze_rate !== null) parts.push(`Gaze ${pct(f.metrics.gaze_rate)}`);
    if (f.metrics.auto_share !== null) parts.push(`Auto ${pct(f.metrics.auto_share)}`);
    if (!parts.length) parts.push(f.usable_frames === 0 ? "No outdoor street frames" : `${f.usable_frames}/5 street frames`);

    const card = el(
      "article",
      {
        class: `film-card${f.usable_frames === 0 ? " is-excluded" : ""}`,
        onClick: () => openInspector(f.film_id),
        onMouseenter: () => {
          if (!f.clip_rel) return;
          if (!hoverVid) {
            hoverVid = el("video", { src: f.clip_rel, muted: "", loop: "", playsinline: "" });
            hoverVid.muted = true;
            thumb.appendChild(hoverVid);
          }
          hoverVid.play().catch(() => {});
        },
        onMouseleave: () => {
          if (hoverVid) {
            hoverVid.pause();
            hoverVid.currentTime = 0;
          }
        },
      },
      [
        thumb,
        el("div", { class: "film-meta-top" }, [
          el("span", {}, [
            f.clip_rel ? el("span", { class: "clip-dot", title: "Has video loop" }) : null,
            `${f.year} · ${f.city}`,
          ]),
          el("span", { text: `${f.usable_frames}/5` }),
        ]),
        el("h3", { class: "film-title", text: f.title }),
        el("div", { class: "film-datum", text: parts.join(" · ") }),
      ]
    );
    grid.appendChild(card);
  });
}

function renderArchiveTable(films) {
  const tbody = document.querySelector("#corpus-table tbody");
  tbody.innerHTML = "";
  document.querySelectorAll("#corpus-table th[data-sort]").forEach((th) => {
    th.classList.remove("sort-asc", "sort-desc");
    if (th.dataset.sort === STATE.sortKey) {
      th.classList.add(STATE.sortDir === 1 ? "sort-asc" : "sort-desc");
    }
  });

  films.forEach((f) => {
    tbody.appendChild(
      el("tr", { class: "clickable-row", onClick: () => openInspector(f.film_id) }, [
        el("td", { class: "mono-cell", text: String(f.year) }),
        el("td", { class: "cell-title", text: f.title }),
        el("td", { text: f.city }),
        el("td", { text: f.country }),
        el("td", { class: "num", text: `${f.usable_frames}/5` }),
        el("td", { class: "num", text: pct(f.metrics.solo_share) }),
        el("td", { class: "num", text: pct(f.metrics.lingering_share) }),
        el("td", { class: "num", text: pct(f.metrics.hat_rate) }),
        el("td", { class: "num", text: pct(f.metrics.gaze_rate) }),
        el("td", { class: "num", text: pct(f.metrics.auto_share) }),
        el("td", { class: "num", text: f.asl_s ? `${f.asl_s}s` : "—" }),
      ])
    );
  });
}

function renderWorldMap() {
  if (!archiveAtlas) {
    archiveAtlas = createFilmAtlas(document.getElementById("archive-panel-map"), DATA.city_map, city => {
      STATE.archiveCity = city;
      setArchiveMode("grid");
      renderArchive();
      document.getElementById("filter-city").focus({ preventScroll: true });
    });
  }
  archiveAtlas.update(STATE.filteredFilms);
}

const SIGN_CAT_NAMES = {
  storefront: "Storefront",
  billboard_ad: "Billboard / Ad",
  street_or_traffic: "Street / Traffic",
  transit_or_vehicle: "Transit",
  theater_or_cinema: "Theater / Cinema",
  banner_or_protest: "Banner / Protest",
  civic_or_clock: "Civic / Clock",
  other: "Other",
};

function renderSigns() {
  const gal = document.getElementById("sign-gallery");
  const pillsWrap = document.getElementById("sign-cat-pills");
  const wallCount = document.getElementById("sign-wall-count");
  if (!gal) return;

  const items = SIGNS_DATA?.items || [];
  const nSigns = (items.length || DATA.signs.length).toLocaleString("en-US");
  document.getElementById("nav-signs-count").textContent = nSigns;
  document.getElementById("sign-table-count").textContent = nSigns;
  const signsMeta = document.getElementById("signs-meta");
  if (signsMeta && SIGNS_DATA) {
    const nf = (v) => v.toLocaleString("en-US");
    signsMeta.textContent = `${nf(SIGNS_DATA.n_signs)} legible signs from ${nf(SIGNS_DATA.n_frames)} frames in ${nf(SIGNS_DATA.n_films)} films, read by Claude Opus 5.5 without knowing the film, city or year. Another ${nf(SIGNS_DATA.n_all_signs - SIGNS_DATA.n_signs)} signs were too small or blurred to read; they are boxed in the film stills but not shown here.`;
  }

  if (pillsWrap && SIGNS_DATA && !pillsWrap.dataset.built) {
    pillsWrap.dataset.built = "1";
    const cats = [{ key: "all", label: `All signs (${items.length})` }, ...SIGNS_DATA.categories.map((c) => ({ key: c.key, label: `${c.label} (${c.count})` }))];
    cats.forEach((c) => {
      const btn = el("button", {
        type: "button",
        class: `tab-link${STATE.signCat === c.key ? " active" : ""}`,
        "data-scat": c.key,
        text: c.label,
        onClick: () => {
          STATE.signCat = c.key;
          pillsWrap.querySelectorAll(".tab-link").forEach((b) => b.classList.toggle("active", b.dataset.scat === c.key));
          drawSignsView();
        },
      });
      pillsWrap.appendChild(btn);
    });
  }

  const drawSignsView = () => {
    const q = (document.getElementById("sign-search")?.value || "").trim().toLowerCase();
    const eraVal = document.getElementById("sign-era-filter")?.value || "all";
    const sortVal = document.getElementById("sign-sort")?.value || "best";
    let lo = 0, hi = 9999;
    if (eraVal !== "all") {
      const [a, b] = eraVal.split("-").map(Number);
      lo = a; hi = b;
    }

    const filtered = items.filter((s) => {
      if (STATE.signCat !== "all" && s.cat !== STATE.signCat) return false;
      if (s.y < lo || s.y > hi) return false;
      if (q && !`${s.y} ${s.c} ${s.co} ${s.text} ${SIGN_CAT_NAMES[s.cat] || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sortVal === "earliest") filtered.sort((a, b) => a.y - b.y || b.sc - a.sc);
    else if (sortVal === "latest") filtered.sort((a, b) => b.y - a.y || b.sc - a.sc);
    else filtered.sort((a, b) => b.sc - a.sc || a.y - b.y);

    const nFilms = new Set(filtered.map((s) => s.film)).size;
    if (wallCount) {
      wallCount.textContent = `${filtered.length} signs from ${nFilms} films. Click a sign to open its frame. “…” marks letters that could not be read.`;
    }

    gal.innerHTML = "";
    if (!filtered.length) {
      gal.appendChild(el("p", { class: "view-sub", text: "No street signs match the current filters." }));
    } else {
      filtered.forEach((sg) => {
        const film = FILM_MAP[sg.film];
        const fIdx = film ? Math.max(0, film.frames.findIndex((fr) => fr.frame_id === sg.fid)) : 0;
        gal.appendChild(
          el("button", {
            type: "button",
            class: "sign-card",
            onClick: () => {
              STATE.highlightBoxId = null;
  STATE.highlightSignId = null;
              STATE.highlightSignId = sg.sid;
              STATE.overlays = { figures: false, hats: false, social: false, motion: false, signs: true };
              openInspector(sg.film, fIdx);
            },
          }, [
            el("div", { class: "sign-crop" }, [
              el("img", { src: sg.img, alt: `${sg.text} (${sg.y}, ${sg.c})`, loading: "lazy" }),
              el("span", { class: "sign-cat-badge", text: SIGN_CAT_NAMES[sg.cat] || sg.cat }),
            ]),
            el("div", { class: "sign-meta", text: `${sg.y} · ${sg.c}, ${sg.co}` }),
            el("h3", { class: "sign-text", text: sg.text }),
          ])
        );
      });
    }

    const tbody = document.querySelector("#signs-table tbody");
    if (tbody) {
      tbody.innerHTML = "";
      filtered.forEach((sg) => {
        const film = FILM_MAP[sg.film];
        const fIdx = film ? Math.max(0, film.frames.findIndex((fr) => fr.frame_id === sg.fid)) : 0;
        tbody.appendChild(
          el("tr", {
            class: "clickable-row",
            onClick: () => {
              STATE.highlightBoxId = null;
  STATE.highlightSignId = null;
              STATE.highlightSignId = sg.sid;
              STATE.overlays = { figures: false, hats: false, social: false, motion: false, signs: true };
              openInspector(sg.film, fIdx);
            },
          }, [
            el("td", { text: String(sg.y) }),
            el("td", { text: sg.c }),
            el("td", { class: "cell-title", text: sg.text }),
            el("td", { text: SIGN_CAT_NAMES[sg.cat] || sg.cat }),
            el("td", { class: "num", text: `f${sg.fn}` }),
          ])
        );
      });
    }
  };

  drawSignsView();
  if (!gal.dataset.bound) {
    gal.dataset.bound = "1";
    document.getElementById("sign-search")?.addEventListener("input", drawSignsView);
    document.getElementById("sign-era-filter")?.addEventListener("change", drawSignsView);
    document.getElementById("sign-sort")?.addEventListener("change", drawSignsView);
  }
}

/* ==================== COMPARE LIGHT TABLE ==================== */
function renderComparePane(side, filmId) {
  const film = FILM_MAP[filmId];
  if (!film) return;
  const stage = document.getElementById(`stage-comp-${side}`);
  const cap = document.getElementById(`cap-comp-${side}`);
  stage.innerHTML = "";
  cap.innerHTML = "";

  const poster = (film.frames.find((fr) => fr.usable_outdoor_street) || film.frames[0]).rel_path;
  if (film.clip_rel) {
    const vid = el("video", { src: film.clip_rel, poster, muted: "", loop: "", playsinline: "", controls: "" });
    vid.muted = true;
    if (STATE.comparePlaying) vid.autoplay = true;
    stage.appendChild(vid);
  } else {
    stage.appendChild(el("img", { src: poster, alt: film.title }));
  }

  cap.appendChild(el("span", { text: `${film.city}, ${film.country} (${film.year})` }));
  cap.appendChild(
    el("button", { type: "button", class: "text-action", text: "Inspect frames →", onClick: () => openInspector(film.film_id) })
  );
  updateCompareLedger();
}

function updateCompareLedger() {
  const fL = FILM_MAP[document.getElementById("select-comp-left").value];
  const fR = FILM_MAP[document.getElementById("select-comp-right").value];
  if (!fL || !fR) return;

  document.getElementById("comp-th-left").textContent = `${fL.year} · ${fL.city}`;
  document.getElementById("comp-th-right").textContent = `${fR.year} · ${fR.city}`;

  const fmtHat = (f) => {
    const d = f.counts.men_hatted + f.counts.men_bareheaded;
    return d ? `${pct(f.counts.men_hatted / d)} (${f.counts.men_hatted}/${d} men)` : "—";
  };
  const fmtGaze = (f) => (f.counts.visible_faces ? `${pct(f.counts.direct_camera_gaze / f.counts.visible_faces)} (${f.counts.direct_camera_gaze}/${f.counts.visible_faces})` : "—");
  const fmtAuto = (f) => {
    const d = f.counts.automobiles + f.counts.horse_vehicles;
    return d ? `${pct(f.counts.automobiles / d)} (${f.counts.automobiles} auto, ${f.counts.horse_vehicles} horse)` : "—";
  };

  const fmtSolo = (f) => {
    const d = (f.counts.ped_solo || 0) + (f.counts.ped_group || 0);
    return d ? `${pct(f.counts.ped_solo / d)} (${f.counts.ped_solo}/${d})` : "—";
  };
  const fmtLing = (f) => {
    const d = (f.counts.ped_lingering || 0) + (f.counts.ped_moving || 0);
    return d ? `${pct(f.counts.ped_lingering / d)} (${f.counts.ped_lingering}/${d})` : "—";
  };

  const rows = [
    ["Usable street frames", `${fL.usable_frames} of ${fL.total_frames}`, `${fR.usable_frames} of ${fR.total_frames}`],
    ["Solo pedestrians", fmtSolo(fL), fmtSolo(fR)],
    ["Lingering pedestrians", fmtLing(fL), fmtLing(fR)],
    ["Men wearing hats", fmtHat(fL), fmtHat(fR)],
    ["Direct camera gaze", fmtGaze(fL), fmtGaze(fR)],
    ["Automobile share", fmtAuto(fL), fmtAuto(fR)],
    ["Average shot length", fL.asl_s ? `${fL.asl_s}s` : "—", fR.asl_s ? `${fR.asl_s}s` : "—"],
  ];

  const tbody = document.querySelector("#comp-ledger tbody");
  tbody.innerHTML = "";
  rows.forEach(([lbl, a, b]) => {
    tbody.appendChild(
      el("tr", {}, [
        el("td", { text: lbl }),
        el("td", { text: a }),
        el("td", { text: b }),
      ])
    );
  });
}

function initComparator() {
  const clips = DATA.films.filter((f) => f.clip_rel && f.usable_frames > 0);
  const selL = document.getElementById("select-comp-left");
  const selR = document.getElementById("select-comp-right");
  selL.innerHTML = "";
  selR.innerHTML = "";
  clips.forEach((f) => {
    const txt = `${f.year} · ${f.city} — ${f.title}`;
    selL.appendChild(el("option", { value: f.film_id, text: txt }));
    selR.appendChild(el("option", { value: f.film_id, text: txt }));
  });

  selL.value = FILM_MAP["1896_london_westminster"] ? "1896_london_westminster" : clips[0].film_id;
  selR.value = FILM_MAP["2023_london_streets"] ? "2023_london_streets" : clips[clips.length - 1].film_id;

  renderComparePane("left", selL.value);
  renderComparePane("right", selR.value);

  selL.addEventListener("change", () => renderComparePane("left", selL.value));
  selR.addEventListener("change", () => renderComparePane("right", selR.value));

  document.querySelectorAll("#compare-presets .preset-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#compare-presets .preset-link").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selL.value = btn.dataset.left;
      selR.value = btn.dataset.right;
      renderComparePane("left", selL.value);
      renderComparePane("right", selR.value);
    });
  });

  const playBtn = document.getElementById("comp-play-both");
  playBtn.addEventListener("click", () => {
    STATE.comparePlaying = !STATE.comparePlaying;
    playBtn.textContent = STATE.comparePlaying ? "Pause both" : "Play both";
    document.querySelectorAll("#view-compare video").forEach((v) => {
      if (STATE.comparePlaying) v.play().catch(() => {});
      else v.pause();
    });
  });

  document.getElementById("comp-sync-reset").addEventListener("click", () => {
    document.querySelectorAll("#side-by-side-panel video").forEach((v) => {
      v.currentTime = 0;
      if (STATE.comparePlaying) v.play().catch(() => {});
    });
  });

  initTimeMachine();
}

/* ==================== CITY TIME MACHINE ==================== */
const TIME_MACHINE_CITIES = [
  {
    id: "london", name: "London", country: "United Kingdom",
    stops: [
      { id: "1889_london_hyde_park_fg", caption: "Hyde Park Corner — horse carriages and top hats on Friese-Greene's early celluloid." },
      { id: "1890_london_trafalgar_donisthorpe", caption: "Trafalgar Square — Wordsworth Donisthorpe's 1890 Kinesigraph street test." },
      { id: "1920_london_seeing", caption: "Post-WWI London — double-decker motor buses alongside bowlers and flat caps." },
      { id: "1943_london_ww2_plate", caption: "1943 — wartime London process plate catching uniformed bands and civilian crowds outside Buckingham Palace." },
      { id: "1945_london_proud_city", caption: "1945 — postwar London sidewalks still dressed in overcoats, suits, and felt hats." },
      { id: "1967_london_summer_streets", caption: "Summer 1967 — Swinging London sidewalks: miniskirts, bare heads, and Coca-Cola signage." },
      { id: "1969_london_savile_row", caption: "January 1969 — bareheaded crowds gathering outside Apple Corps on Savile Row." },
      { id: "2023_london_streets", caption: "2023 — contemporary London sidewalks in puffer jackets, trainers, and backpacks." },
    ],
  },
  {
    id: "nyc", name: "New York", country: "USA",
    stops: [
      { id: "1902_nyc_lower_broadway", caption: "Lower Broadway — wall-to-wall derbies, boaters, and horse-drawn drays." },
      { id: "1919_nyc_77th_division_parade", caption: "Fifth Avenue, 1919 — homecoming crowds beneath the Victory Arch." },
      { id: "1927_nyc_lindbergh_crowd", caption: "June 1927 — Roaring Twenties City Hall plaza crowds welcoming Charles Lindbergh home." },
      { id: "1939_nyc_the_city_p2", caption: "1939 — Ralph Steiner & Willard Van Dyke's The City: dense Midtown commuters, push-carts, and fedoras." },
      { id: "1940_nyc_around_world", caption: "1940 — fedoras and tailored suits across mid-century Manhattan neighborhoods." },
      { id: "1957_nyc_city_of_magic", caption: "1957 — Prelinger's City of Magic capturing late-1950s New York street culture." },
      { id: "1960_nyc_greenwich_village", caption: "1960 — Greenwich Village on the cusp of bareheaded street culture." },
      { id: "1970_nyc_stonewall_march", caption: "June 1970 — T-shirts, open collars, and bare heads on Christopher Street." },
      { id: "1993_nyc_hd_dvhs_1080p", caption: "1993 — early 1080p Sony HDVS footage of Midtown sneakers, hoodies, and denim." },
      { id: "2023_nyc_brooklyn_streets", caption: "2023 — solo walkers, headphones, and casual streetwear in Brooklyn." },
    ],
  },
  {
    id: "paris", name: "Paris", country: "France",
    stops: [
      { id: "1898_paris_late1890s_tour", caption: "Late 1890s — Belle Époque boulevards of carriages, top hats, and long skirts." },
      { id: "1919_paris_bd_italiens_kahn", caption: "1919 — Albert Kahn's Archive of the Planet along Boulevard des Italiens." },
      { id: "1920_paris_boulevards", caption: "1920 — straw boaters, brisk café sidewalks, and early Parisian motor traffic." },
      { id: "1944_paris_liberation_streets", caption: "August 1944 — jubilant, mostly bareheaded crowds during the Liberation of Paris." },
      { id: "1950_paris_europe_window", caption: "1950 — Prelinger travelogue catching postwar Parisian sidewalk cafés under striped umbrellas." },
      { id: "1958_paris_iicadom_1er", caption: "1958 — candid 8mm amateur footage of Paris's 1st arrondissement at the late-1950s hat crossover." },
      { id: "1961_paris_ketcham_europe", caption: "1961 — candid Kodachrome home-movie street corners, motorbikes, and bareheaded passersby." },
      { id: "1987_paris_super8", caption: "1987 — Super 8 home-movie sidewalks in casual jackets and denim." },
      { id: "2022_paris_streets", caption: "2022 — contemporary Parisian streets with backpacks, trainers, and smartphones." },
    ],
  },
  {
    id: "amsterdam", name: "Amsterdam", country: "Netherlands",
    stops: [
      { id: "1913_amsterdam_suffrage", caption: "1913 — Edwardian canal-side avenues packed with bowlers, caps, and bonnets." },
      { id: "1927_amsterdam_rijbewijs", caption: "1927 — Polygoon Dutch street traffic test catching interwar cyclists, autos, and flat caps." },
      { id: "1929_amsterdam_regen_ivens", caption: "1929 — Joris Ivens's Regen (Rain): wet Amsterdam cobblestones, umbrellas, and overcoats." },
      { id: "1948_amsterdam_verkeersles", caption: "1948 — postwar Amsterdam cyclists and pedestrians receiving street-safety lessons (Open Beelden)." },
      { id: "1949_amsterdam_amstelveld_market", caption: "1949 — Amstelveld open-air street market on Polygoon newsreel stock." },
      { id: "1957_amsterdam_tram", caption: "1957 — cyclists, pedestrians, sedans, and trams sharing late-1950s Amsterdam avenues." },
      { id: "1959_amsterdam_family", caption: "1959 — early archival color view of an Amsterdam outdoor textile market ('SIENWOLFF. TEXTIEL')." },
      { id: "1966_amsterdam_relletjes", caption: "1966 — bareheaded youth and bicycles transforming postwar Dutch streets." },
      { id: "1975_amsterdam_700th_streets", caption: "1975 — Amsterdam's 700th anniversary in full 1970s casual attire." },
      { id: "1998_amsterdam_visit", caption: "1998 — late-90s camcorder stroll past cyclists and canal cafés." },
      { id: "2023_amsterdam_streets", caption: "2023 — contemporary Amsterdam sidewalks with zero formal hats." },
    ],
  },
  {
    id: "tokyo", name: "Tokyo", country: "Japan",
    stops: [
      { id: "1900_tokyo_cairo_armat", caption: "1900 — Thomas Armat actuality capturing Meiji-era Japanese street crowds in kimonos and traditional dress." },
      { id: "1928_tokyo_home_movie", caption: "1928 — kimonos walking beside Western suits and bowlers in interwar Tokyo." },
      { id: "1930_japan_upenn", caption: "1930 — UPenn Museum 16mm travelogue catching everyday Japanese street lanes and festival crowds." },
      { id: "1940_japan_city_streets", caption: "1940 — brisk pre-war avenues blending traditional robes and tailored coats." },
      { id: "1946_tokyo_japan_today", caption: "1946 — postwar Tokyo street markets and reconstruction avenues one year after WWII." },
      { id: "1957_tokyo_votek", caption: "1957 — Kodachrome home movie of postwar Tokyo streets already largely bareheaded." },
      { id: "1964_tokyo_streets", caption: "1964 — Olympic-year Tokyo modernizing at breakneck speed." },
      { id: "1992_tokyo_everyday_hd", caption: "1992 — early high-definition street crossings in 1990s commuter fashion." },
      { id: "2022_tokyo_shibuya_rush", caption: "2022 — Shibuya rush hour in contemporary casual wear and backpacks." },
    ],
  },
  {
    id: "sf", name: "San Francisco", country: "USA",
    stops: [
      { id: "1906_sf_market_street", caption: "April 1906 — Market Street days before the earthquake: cable cars, horses, and 100% hats." },
      { id: "1914_sf_kearny_street", caption: "1914 — Kearny Street on the Barbary Coast: theater signs ('SEE MOTION PICTURES') and bowler hats." },
      { id: "1915_sf_fillmore_street_parade", caption: "1915 — Fillmore Street during the Panama-Pacific Exposition year." },
      { id: "1939_sf_ggie_koda", caption: "1939 — vivid early Kodachrome promenades at the Golden Gate International Exposition." },
      { id: "1944_sf_la_process_plate", caption: "1944 — moving-camera process plate rolling past Chinatown storefronts at Grant Ave & Washington St." },
      { id: "1945_sf_vj_day_streets", caption: "August 1945 — V-J Day crowds filling downtown San Francisco." },
      { id: "1960_sf_mood_of_sf", caption: "ca. 1960 — Prelinger's Mood of San Francisco: hilltop streets, flower stalls, and Muni buses." },
      { id: "1967_sf_antiwar_march_hm", caption: "1967 — 8mm Prelinger home movie of anti-war marchers near Golden Gate Park." },
      { id: "1973_sf_visit_8mm", caption: "1973 — 8mm street scenes of jeans, long hair, and casual California dress." },
      { id: "1996_sf_farmers_market", caption: "1996 — UN Plaza Farmers' Market in tees, windbreakers, and canvas totes." },
      { id: "2007_sf_pillow_fight_plaza", caption: "2007 — Justin Herman Plaza in hoodies, sneakers, and early digital cameras." },
    ],
  },
  {
    id: "chicago", name: "Chicago", country: "USA",
    stops: [
      { id: "1897_chicago_madison", caption: "1897 — Corner of Madison & State Streets: cable cars, horse wagons, and 100% hats." },
      { id: "1931_chicago_loop", caption: "1931 — Depression-era Chicago Loop in fedoras, overcoats, and streetcars." },
      { id: "1936_chicago_city_prelinger", caption: "1936 — Prelinger downtown Chicago street life and mid-1930s traffic." },
      { id: "1942_chicago_to_market", caption: "1942 — wartime Chicago sidewalks and outdoor signage (Prelinger Archives)." },
      { id: "1956_chicago_transit_hm", caption: "1956 — mid-century transit avenues as postwar sedans take over the Loop." },
      { id: "1969_chicago_apollo11_parade", caption: "August 1969 — 16mm Kodachrome crowds cheering the Apollo 11 astronauts down State Street." },
      { id: "1978_chicago_maxwell_st", caption: "1978 — Maxwell Street open-air market in T-shirts, denim, and hoodies." },
    ],
  },
  {
    id: "moscow", name: "Moscow", country: "Russia",
    stops: [
      { id: "1896_moscow_tverskaya_lumiere", caption: "Tverskaya Street, 1896 — Lumière camera capturing imperial Moscow's grand thoroughfare." },
      { id: "1908_moscow_clad_in_snow", caption: "1908 — horse-drawn sledges and fur-hatted winter market crowds (Pathé)." },
      { id: "1918_moscow_sukharevskaya", caption: "1918 — revolutionary-era Sukharevskaya Square in overcoats and caps." },
      { id: "1947_moscow_city", caption: "1947 — postwar Moscow's 800th anniversary avenues and pedestrians." },
      { id: "1958_moscow_may_day_crowds", caption: "May 1958 — Khrushchev-era Red Square and Moscow boulevards packed with spring crowds." },
      { id: "1985_moscow_visit_1985", caption: "1985 — late-Soviet street crowds in transitional 1980s everyday dress." },
      { id: "2008_moscow_tverskaya_street", caption: "Tverskaya Street, 2008 — the exact same avenue 112 years after the Lumière brothers." },
    ],
  },
  {
    id: "la", name: "Los Angeles", country: "USA",
    stops: [
      { id: "1898_la_spring_st", caption: "1898 — South Spring Street before the automobile: horse buggies and streetcars." },
      { id: "1933_la_griffith_park_demo", caption: "1933 — Depression-era relief workers gathering in Griffith Park (Prelinger)." },
      { id: "1945_la_socal_color", caption: "1945 — early Kodachrome street market scenes along Olvera Street in Los Angeles." },
      { id: "1946_la_downtown_color", caption: "1946 — Kodachrome downtown Los Angeles in fedoras, suits, and postwar sedans." },
      { id: "1952_la_sunset_blvd", caption: "1952 — Sunset Boulevard at the height of mid-century car culture." },
      { id: "1972_la_broadway_downtown", caption: "1972 — Downtown Broadway bustling with bareheaded 1970s shoppers." },
      { id: "1995_la_venice_beach_hv", caption: "1995 — Venice Beach boardwalk in T-shirts, shorts, and sunglasses." },
    ],
  },
  {
    id: "berlin", name: "Berlin", country: "Germany",
    stops: [
      { id: "1961_berlin_east_west_life", caption: "1961 — everyday street life across divided East and West Berlin (USIA)." },
      { id: "1961_berlin_wall_aug", caption: "August 1961 — crowds and uniformed guards gathering as the Berlin Wall goes up." },
      { id: "1984_berlin_hubbard", caption: "1984 — Jim Hubbard's Super 8 street portraits of 1980s West Berlin sidewalks." },
      { id: "1988_germany_half_city", caption: "1988 — late Cold War street scenes in Halbstadt (Half City)." },
      { id: "1989_east_berlin_oct7", caption: "October 1989 — East Berlin street crowds one month before the Wall falls." },
    ],
  },
];

const TM_STATE = {
  mode: "timemachine",
  cityId: "nyc",
  stopIdx: 0,
  showBoxes: false,
  auto: false,
  timer: null,
  raf: null,
  stepStart: 0,
  stepMs: 5000,
};

function getActiveTmCity() {
  const raw = TIME_MACHINE_CITIES.find((c) => c.id === TM_STATE.cityId) || TIME_MACHINE_CITIES[0];
  return {
    ...raw,
    stops: raw.stops.filter((s) => FILM_MAP[s.id]).map((s) => ({ ...s, film: FILM_MAP[s.id] })),
  };
}

function bestBoxFrameForFilm(film) {
  const usable = film.frames.filter((fr) => fr.usable_outdoor_street);
  if (!usable.length) return film.frames[0];
  let best = usable[0];
  let bestN = -1;
  usable.forEach((fr) => {
    const entry = BOX_MAP[fr.frame_id];
    const n = entry ? entry.boxes.filter((b) => b.valid_person !== false).length : 0;
    if (n > bestN) { bestN = n; best = fr; }
  });
  return best;
}

function stopTimeMachineAuto() {
  TM_STATE.auto = false;
  if (TM_STATE.timer) { clearTimeout(TM_STATE.timer); TM_STATE.timer = null; }
  if (TM_STATE.raf) { cancelAnimationFrame(TM_STATE.raf); TM_STATE.raf = null; }
  const btn = document.getElementById("tm-autoplay-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = "&#9654; Ride through time";
  }
  const bar = document.getElementById("tm-progress-bar");
  if (bar) bar.style.width = "0%";
}

function startTimeMachineAuto() {
  stopTimeMachineAuto();
  TM_STATE.auto = true;
  const btn = document.getElementById("tm-autoplay-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", "true");
    btn.innerHTML = "&#9646;&#9646; Riding through time";
  }
  const bar = document.getElementById("tm-progress-bar");
  const scheduleNext = () => {
    if (!TM_STATE.auto) return;
    TM_STATE.stepStart = performance.now();
    const tick = (now) => {
      if (!TM_STATE.auto) return;
      const frac = Math.min(1, (now - TM_STATE.stepStart) / TM_STATE.stepMs);
      if (bar) bar.style.width = `${(frac * 100).toFixed(1)}%`;
      if (frac < 1) TM_STATE.raf = requestAnimationFrame(tick);
    };
    TM_STATE.raf = requestAnimationFrame(tick);
    TM_STATE.timer = setTimeout(() => {
      if (!TM_STATE.auto) return;
      const city = getActiveTmCity();
      TM_STATE.stopIdx = (TM_STATE.stopIdx + 1) % city.stops.length;
      renderTimeMachine(true);
      scheduleNext();
    }, TM_STATE.stepMs);
  };
  scheduleNext();
}

function stepTimeMachine(delta) {
  stopTimeMachineAuto();
  const city = getActiveTmCity();
  if (!city.stops.length) return;
  TM_STATE.stopIdx = (TM_STATE.stopIdx + delta + city.stops.length) % city.stops.length;
  renderTimeMachine(true);
}

function filmDressSplit(film) {
  let formal = 0, casual = 0, tot = 0;
  film.frames.forEach((fr) => {
    const entry = BOX_MAP[fr.frame_id];
    if (!entry) return;
    entry.boxes.forEach((b) => {
      if (b.valid_person === false) return;
      if (["formal", "smart_casual", "casual", "traditional_or_work"].includes(b.formality)) {
        tot += 1;
        if (b.formality === "formal") formal += 1;
        if (b.formality === "casual") casual += 1;
      }
    });
  });
  return { formal, casual, tot };
}

function renderTimeMachine(withFlash = false) {
  const city = getActiveTmCity();
  if (!city.stops.length) return;
  if (TM_STATE.stopIdx >= city.stops.length) TM_STATE.stopIdx = 0;

  const stop = city.stops[TM_STATE.stopIdx];
  const film = stop.film;
  const firstYear = city.stops[0].film.year;
  const lastYear = city.stops[city.stops.length - 1].film.year;
  const span = Math.max(1, lastYear - firstYear);
  const deltaY = film.year - firstYear;

  // Update city pills
  document.querySelectorAll("#tm-city-strip .tm-city-pill").forEach((b) => {
    const active = b.dataset.tmcity === city.id;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });

  // Header & year stamp
  document.getElementById("tm-edge-code").textContent = `${city.name.toUpperCase()} · ${firstYear}–${lastYear} · ${span} YEARS`;
  document.getElementById("tm-stop-pill").textContent = `Stop ${TM_STATE.stopIdx + 1} of ${city.stops.length}`;
  document.getElementById("tm-year-big").textContent = String(film.year);
  document.getElementById("tm-year-delta").textContent = deltaY === 0 ? "Opening reel" : `+${deltaY} years later`;

  if (withFlash) {
    const sh = document.getElementById("tm-shutter");
    if (sh) {
      sh.classList.add("flash");
      requestAnimationFrame(() => setTimeout(() => sh.classList.remove("flash"), 70));
    }
  }

  // Main media slot (video clip vs box-annotated still)
  const slot = document.getElementById("tm-media-slot");
  slot.innerHTML = "";
  const bestFr = bestBoxFrameForFilm(film);
  const boxEntry = BOX_MAP[bestFr.frame_id];
  const hasBoxes = !!(boxEntry && boxEntry.boxes.some((b) => b.valid_person !== false));

  const boxesBtn = document.getElementById("tm-boxes-btn");
  boxesBtn.disabled = !hasBoxes;
  boxesBtn.setAttribute("aria-pressed", TM_STATE.showBoxes && hasBoxes ? "true" : "false");
  boxesBtn.textContent = hasBoxes ? (TM_STATE.showBoxes ? "Boxes: ON" : "Boxes") : "No boxes";

  const inner = el("div", { class: "tm-media-inner" });
  if (film.clip_rel && !(TM_STATE.showBoxes && hasBoxes)) {
    const vid = el("video", { src: film.clip_rel, poster: bestFr.rel_path, muted: "", loop: "", playsinline: "", autoplay: "" });
    vid.muted = true;
    inner.appendChild(vid);
    vid.play().catch(() => {});
  } else {
    const img = el("img", { src: bestFr.rel_path, alt: `${film.city}, ${film.year} — ${film.title}` });
    inner.appendChild(img);
    if (TM_STATE.showBoxes && hasBoxes) {
      const svg = svgEl("svg", { viewBox: "0 0 1000 1000", preserveAspectRatio: "none" });
      boxEntry.boxes.forEach((b) => {
        if (b.valid_person === false) return;
        const [x1, y1, x2, y2] = b.box;
        svg.appendChild(svgEl("rect", {
          x: x1 * 1000, y: y1 * 1000, width: (x2 - x1) * 1000, height: (y2 - y1) * 1000,
          fill: "rgba(45,212,191,0.08)", stroke: "#2dd4bf", "stroke-width": 2.2, "vector-effect": "non-scaling-stroke",
        }));
        if (b.headwear === "hatted" && b.hat_box) {
          const [hx1, hy1, hx2, hy2] = b.hat_box;
          svg.appendChild(svgEl("rect", {
            x: hx1 * 1000, y: hy1 * 1000, width: (hx2 - hx1) * 1000, height: (hy2 - hy1) * 1000,
            fill: "none", stroke: "#e84892", "stroke-width": 2.4, "vector-effect": "non-scaling-stroke",
          }));
        }
      });
      inner.appendChild(svg);
    }
  }
  slot.appendChild(inner);

  // Proportional chronological scrubber
  const track = document.getElementById("tm-track");
  track.innerHTML = "";
  const curPct = ((film.year - firstYear) / span) * 100;
  track.appendChild(el("div", { class: "tm-track-rail" }));
  track.appendChild(el("div", { class: "tm-track-fill", style: `width:${curPct.toFixed(1)}%` }));

  // Avoid colliding year labels when stops are 1 year apart (e.g. London 1889 & 1890)
  let prevLabelPct = -20;
  city.stops.forEach((st, idx) => {
    const p = ((st.film.year - firstYear) / span) * 100;
    const hideLbl = idx > 0 && idx !== TM_STATE.stopIdx && (p - prevLabelPct < 7.5);
    if (!hideLbl) prevLabelPct = p;
    const node = el("button", {
      type: "button",
      class: `tm-node${idx === TM_STATE.stopIdx ? " active" : ""}`,
      style: `left:${p.toFixed(2)}%`,
      title: `${st.film.year} — ${st.film.title}`,
      onClick: () => { stopTimeMachineAuto(); TM_STATE.stopIdx = idx; renderTimeMachine(true); },
    }, [
      el("span", { class: "tm-node-dot" }),
      hideLbl ? null : el("span", { class: "tm-node-yr", text: String(st.film.year) }),
    ]);
    track.appendChild(node);
  });

  const axis = document.getElementById("tm-axis-labels");
  axis.innerHTML = "";
  axis.appendChild(el("span", { text: `${firstYear} (start)` }));
  axis.appendChild(el("span", { text: `Proportional timeline · ${span} years` }));
  axis.appendChild(el("span", { text: `${lastYear} (latest)` }));

  // Telemetry strip
  const tel = document.getElementById("tm-telemetry");
  tel.innerHTML = "";
  const hatD = film.counts.men_hatted + film.counts.men_bareheaded;
  const hatVal = hatD ? pct(film.counts.men_hatted / hatD, 0) : "—";
  const hatSub = hatD ? `${film.counts.men_hatted}/${hatD} coded men` : "too distant";

  const dress = filmDressSplit(film);
  const dressVal = dress.tot ? `${Math.round((dress.formal / dress.tot) * 100)}% formal` : "—";
  const dressSub = dress.tot ? `${Math.round((dress.casual / dress.tot) * 100)}% casual (n=${dress.tot})` : "no boxed figures";

  const autoD = film.counts.automobiles + film.counts.horse_vehicles;
  const vehVal = autoD ? (film.counts.horse_vehicles > film.counts.automobiles ? `${film.counts.horse_vehicles} horse` : `${film.counts.automobiles} auto`) : (film.counts.streetcars ? `${film.counts.streetcars} tram` : "Pedestrian");
  const vehSub = autoD ? `${pct(film.counts.automobiles / autoD, 0)} motorized` : "car-free / sidewalk";

  const paceVal = film.asl_s ? `${film.asl_s}s` : "—";
  const paceSub = film.box_valid_figures ? `${film.box_valid_figures} boxed people` : `${film.usable_frames} street frames`;

  tel.appendChild(el("div", { class: "tm-tel-desc" }, [
    el("h3", { text: `${film.year} · ${film.title}` }),
    el("p", { text: stop.caption }),
    el("button", { type: "button", class: "tm-inspect-link", text: "Open full reel in Inspector →", onClick: () => { stopTimeMachineAuto(); openInspector(film.film_id, bestFr.frame_num - 1); } }),
  ]));
  tel.appendChild(el("div", { class: "tm-tel-stats" }, [
    el("div", { class: "tm-stat" }, [el("span", { class: "tm-stat-k", text: "Men's hats" }), el("span", { class: "tm-stat-v", text: hatVal }), el("span", { class: "tm-stat-sub", text: hatSub })]),
    el("div", { class: "tm-stat" }, [el("span", { class: "tm-stat-k", text: "Street dress" }), el("span", { class: "tm-stat-v", text: dressVal }), el("span", { class: "tm-stat-sub", text: dressSub })]),
    el("div", { class: "tm-stat" }, [el("span", { class: "tm-stat-k", text: "Road traffic" }), el("span", { class: "tm-stat-v", text: vehVal }), el("span", { class: "tm-stat-sub", text: vehSub })]),
    el("div", { class: "tm-stat" }, [el("span", { class: "tm-stat-k", text: "Shot length" }), el("span", { class: "tm-stat-v", text: paceVal }), el("span", { class: "tm-stat-sub", text: paceSub })]),
  ]));

  // Contact-sheet filmstrip
  const strip = document.getElementById("tm-filmstrip");
  strip.innerHTML = "";
  city.stops.forEach((st, idx) => {
    const sf = st.film;
    const sfr = bestBoxFrameForFilm(sf);
    const hd = sf.counts.men_hatted + sf.counts.men_bareheaded;
    const subBits = [];
    if (hd) subBits.push(`${Math.round((sf.counts.men_hatted / hd) * 100)}% hats`);
    if (sf.counts.horse_vehicles) subBits.push(`${sf.counts.horse_vehicles} horse`);
    else if (sf.counts.automobiles) subBits.push(`${sf.counts.automobiles} auto`);
    if (!subBits.length) subBits.push(`${sf.usable_frames} frames`);

    strip.appendChild(el("button", {
      type: "button",
      class: `tm-card${idx === TM_STATE.stopIdx ? " active" : ""}`,
      onClick: () => { stopTimeMachineAuto(); TM_STATE.stopIdx = idx; renderTimeMachine(true); },
    }, [
      el("div", { class: "tm-card-img" }, [
        el("img", { src: sfr.rel_path, alt: `${sf.city} ${sf.year}`, loading: "lazy" }),
        el("span", { class: "tm-card-yr", text: String(sf.year) }),
        sf.clip_rel ? el("span", { class: "tm-card-clip", text: "LOOP" }) : null,
      ]),
      el("div", { class: "tm-card-body" }, [
        el("span", { class: "tm-card-title", text: sf.title }),
        el("span", { class: "tm-card-sub", text: subBits.join(" · ") }),
      ]),
    ]));
  });
}

function setCompareMode(mode) {
  TM_STATE.mode = mode;
  if (mode !== "timemachine") stopTimeMachineAuto();
  document.querySelectorAll("#compare-mode-tabs .tab-link").forEach((b) => {
    b.classList.toggle("active", b.dataset.cmode === mode);
  });
  document.getElementById("time-machine-panel").hidden = mode !== "timemachine";
  document.getElementById("side-by-side-panel").hidden = mode !== "sidebyside";
  document.getElementById("comp-ab-transport").hidden = mode !== "sidebyside";
}

function initTimeMachine() {
  const strip = document.getElementById("tm-city-strip");
  if (!strip) return;
  strip.innerHTML = "";
  TIME_MACHINE_CITIES.forEach((raw) => {
    const valid = raw.stops.filter((s) => FILM_MAP[s.id]);
    if (valid.length < 2) return;
    const lo = FILM_MAP[valid[0].id].year;
    const hi = FILM_MAP[valid[valid.length - 1].id].year;
    strip.appendChild(el("button", {
      type: "button",
      class: "tm-city-pill",
      "data-tmcity": raw.id,
      onClick: () => {
        stopTimeMachineAuto();
        TM_STATE.cityId = raw.id;
        TM_STATE.stopIdx = 0;
        renderTimeMachine(true);
      },
    }, [
      raw.name,
      el("span", { text: `${lo}–${hi}` }),
    ]));
  });

  document.querySelectorAll("#compare-mode-tabs .tab-link").forEach((btn) => {
    btn.addEventListener("click", () => setCompareMode(btn.dataset.cmode));
  });

  document.getElementById("tm-prev-btn")?.addEventListener("click", () => stepTimeMachine(-1));
  document.getElementById("tm-next-btn")?.addEventListener("click", () => stepTimeMachine(1));
  document.getElementById("tm-autoplay-btn")?.addEventListener("click", () => {
    if (TM_STATE.auto) stopTimeMachineAuto();
    else startTimeMachineAuto();
  });
  document.getElementById("tm-boxes-btn")?.addEventListener("click", () => {
    stopTimeMachineAuto();
    TM_STATE.showBoxes = !TM_STATE.showBoxes;
    renderTimeMachine(false);
  });
  document.getElementById("tm-compare-ab-btn")?.addEventListener("click", () => {
    const city = getActiveTmCity();
    if (city.stops.length < 2) return;
    const first = city.stops[0].film;
    const cur = city.stops[TM_STATE.stopIdx === 0 ? city.stops.length - 1 : TM_STATE.stopIdx].film;
    const selL = document.getElementById("select-comp-left");
    const selR = document.getElementById("select-comp-right");
    const ensureOpt = (sel, f) => {
      if (![...sel.options].some((o) => o.value === f.film_id)) {
        sel.appendChild(el("option", { value: f.film_id, text: `${f.year} · ${f.city} — ${f.title}` }));
      }
      sel.value = f.film_id;
    };
    ensureOpt(selL, first);
    ensureOpt(selR, cur);
    document.querySelectorAll("#compare-presets .preset-link").forEach((b) => b.classList.remove("active"));
    renderComparePane("left", first.film_id);
    renderComparePane("right", cur.film_id);
    setCompareMode("sidebyside");
  });

  setCompareMode("timemachine");
  renderTimeMachine(false);
}

/* ==================== INTERACTIVE GARMENT COMPARISON STUDIO ==================== */
const GS_PALETTE = ["var(--teal)", "var(--vermilion)", "var(--c-gold)", "var(--c-slate)"];
const GS_PRESETS = {
  hats: ["bowler_or_derby", "fedora_or_trilby", "baseball_cap"],
  casual: ["suit_jacket", "overcoat_or_trench", "t_shirt", "jeans_or_denim"],
  carry: ["walking_cane", "briefcase_or_satchel", "backpack"],
  skirts: ["long_skirt_or_dress", "short_skirt_or_dress", "shorts"],
  women_head: ["wide_brim_or_bonnet", "headscarf_or_veil"],
};
const GS_STATE = { selected: [...GS_PRESETS.hats], eraTotals: null };

function computeGarmentEraTotals() {
  if (GS_STATE.eraTotals) return GS_STATE.eraTotals;
  const eras = (DATA.summary?.casualization?.formal_all?.eras || DATA.summary?.hat_all?.eras || []).map((e) => ({
    era: e.era, start: e.start, end: e.end, total: 0,
  }));
  Object.values(BOX_MAP).forEach((fr) => {
    const validN = (fr.boxes || []).filter((b) => b.valid_person !== false).length;
    const eb = eras.find((e) => fr.year >= e.start && fr.year <= e.end);
    if (eb) eb.total += validN;
  });
  GS_STATE.eraTotals = eras;
  return eras;
}

function renderGarmentStudio() {
  if (!WARDROBE || !WARDROBE.items) return;
  const chipsWrap = document.getElementById("gs-chips");
  const chartWrap = document.getElementById("gs-chart-wrap");
  const specWrap = document.getElementById("gs-specimen-row");
  const sel = document.getElementById("gs-add-select");
  if (!chipsWrap || !chartWrap || !specWrap) return;

  const validKeys = GS_STATE.selected.filter((k) => WARDROBE_MAP[k]);
  GS_STATE.selected = validKeys;

  // Render chips
  chipsWrap.innerHTML = "";
  validKeys.forEach((k, idx) => {
    const it = WARDROBE_MAP[k];
    const col = GS_PALETTE[idx % GS_PALETTE.length];
    chipsWrap.appendChild(el("span", { class: "gs-chip" }, [
      el("span", { class: "gs-swatch", style: `background:${col}` }),
      it.label,
      validKeys.length > 1 ? el("button", {
        type: "button", class: "gs-chip-x", "aria-label": `Remove ${it.label}`, text: "×",
        onClick: () => {
          GS_STATE.selected = GS_STATE.selected.filter((x) => x !== k);
          document.querySelectorAll("#gs-presets .preset-link").forEach((b) => b.classList.remove("active"));
          renderGarmentStudio();
        },
      }) : null,
    ]));
  });

  if (sel) {
    sel.disabled = validKeys.length >= 4;
    sel.value = "";
  }

  // Compute per-era prevalence (% of verified pedestrians wearing/carrying item)
  const eraTotals = computeGarmentEraTotals();
  const seriesList = validKeys.map((k, idx) => {
    const it = WARDROBE_MAP[k];
    const color = GS_PALETTE[idx % GS_PALETTE.length];
    const eras = eraTotals.map((et) => {
      const sp = (it.sparkline || []).find((s) => s.start === et.start && s.end === et.end);
      const cnt = sp ? sp.count : (it.instances || []).filter((x) => x.y >= et.start && x.y <= et.end).length;
      return {
        era: et.era, start: et.start, end: et.end,
        rate: et.total > 0 ? cnt / et.total : null,
        total_num: cnt, total_den: et.total,
      };
    });
    const peak = eras.reduce((best, e) => (!best || (e.rate || 0) > (best.rate || 0) ? e : best), null);
    return { key: k, item: it, color, eras, peak };
  });

  const maxRate = Math.max(0.12, ...seriesList.flatMap((s) => s.eras.map((e) => e.rate || 0)));
  const yMax = Math.min(1.0, Math.ceil((maxRate * 1.18) * 20) / 20);

  // Draw crisp SVG chart sharing our exact Sidewalk Archive geometry & 2010-2019 privacy pause
  chartWrap.innerHTML = "";
  const W = 820, H = 268;
  const M = { top: 24, right: 24, bottom: 32, left: 46 };
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const xScale = (yr) => M.left + ((yr - 1888) / (2024 - 1888)) * iw;
  const yScale = (v) => M.top + ih - (Math.min(yMax, Math.max(0, v)) / yMax) * ih;

  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Share of verified pedestrians wearing selected garments across 1888–2024" });

  // Horizontal grid + y labels
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const val = (yMax * i) / ticks;
    const y = yScale(val);
    svg.appendChild(svgEl("line", { x1: M.left, x2: W - M.right, y1: y, y2: y, stroke: i === 0 ? "var(--c-grid-mid)" : "var(--c-grid)", "stroke-width": 1 }));
    svg.appendChild(svgEl("text", {
      x: M.left - 8, y: y + 3.5, "text-anchor": "end", fill: "var(--c-label)",
      "font-family": "Overpass Mono, monospace", "font-size": 10.5,
    }, `${Math.round(val * 100)}%`));
  }

  // Year axis ticks
  [1890, 1910, 1930, 1950, 1970, 1990, 2010, 2024].forEach((yr) => {
    const x = xScale(yr);
    svg.appendChild(svgEl("line", { x1: x, x2: x, y1: M.top + ih, y2: M.top + ih + 4, stroke: "var(--c-tick)" }));
    svg.appendChild(svgEl("text", {
      x, y: M.top + ih + 17, "text-anchor": "middle", fill: "var(--c-label)",
      "font-family": "Overpass Mono, monospace", "font-size": 10.5,
    }, String(yr)));
  });

  drawPrivacyPauseBand(svg, xScale, M, ih);

  // Draw curves using drawEraCurve (solid 1888–2009 + dashed 2010–2024!)
  seriesList.forEach((s) => {
    drawEraCurve(svg, s.eras, xScale, yScale, s.color, { showCI: false, showLabels: false });
    // Add interactive hover targets on each era node
    s.eras.forEach((e) => {
      if (e.rate === null) return;
      const mid = (e.start + e.end) / 2;
      const cx = xScale(mid);
      const cy = yScale(e.rate);
      const hit = svgEl("circle", { cx, cy, r: 9, fill: "transparent", style: "cursor:pointer" });
      hit.addEventListener("mouseenter", (evt) => {
        showTooltip(evt, `${s.item.label} · ${e.era}`, [
          `Share of verified pedestrians: ${(e.rate * 100).toFixed(1)}%`,
          `Sightings: ${e.total_num} of ${e.total_den} boxed figures`,
        ]);
      });
      hit.addEventListener("mouseleave", hideTooltip);
      hit.addEventListener("click", () => openWardrobeItem(s.key, true));
      svg.appendChild(hit);
    });
  });

  // Subtle y-axis unit caption
  svg.appendChild(svgEl("text", {
    x: M.left + 4, y: M.top - 9, fill: "var(--c-label)",
    "font-family": "Overpass Mono, monospace", "font-size": 9.8,
  }, "% OF VERIFIED PEDESTRIANS IN EACH ERA"));

  chartWrap.appendChild(svg);

  // Specimen summary cards below chart (click to open full Wardrobe item gallery)
  specWrap.innerHTML = "";
  seriesList.forEach((s) => {
    const it = s.item;
    const peakTxt = s.peak && s.peak.rate !== null
      ? `Peak: ${s.peak.era} (${(s.peak.rate * 100).toFixed(1)}%)`
      : `Median year: ${it.year_median}`;
    specWrap.appendChild(el("button", {
      type: "button",
      class: "gs-spec-card",
      style: `--gs-col:${s.color}`,
      onClick: () => openWardrobeItem(s.key, true),
    }, [
      el("img", { src: it.hero?.img || it.hero?.body || "", alt: it.label, loading: "lazy" }),
      el("div", { class: "gs-spec-info" }, [
        el("strong", { text: it.label }),
        el("span", { text: peakTxt }),
        el("span", { text: `${it.count} sightings · ${it.year_min}–${it.year_max} · View crops →` }),
      ]),
    ]));
  });
}

function initGarmentStudio() {
  if (!WARDROBE || !WARDROBE.items) return;
  const sel = document.getElementById("gs-add-select");
  if (sel) {
    sel.innerHTML = `<option value="">+ Add garment (up to 4)...</option>`;
    [...WARDROBE.items].sort((a, b) => a.label.localeCompare(b.label)).forEach((it) => {
      sel.appendChild(el("option", { value: it.key, text: `${it.label} (${it.count})` }));
    });
    sel.addEventListener("change", () => {
      const k = sel.value;
      if (!k || GS_STATE.selected.includes(k) || GS_STATE.selected.length >= 4) { sel.value = ""; return; }
      GS_STATE.selected.push(k);
      document.querySelectorAll("#gs-presets .preset-link").forEach((b) => b.classList.remove("active"));
      renderGarmentStudio();
    });
  }
  document.querySelectorAll("#gs-presets .preset-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const keys = GS_PRESETS[btn.dataset.gpreset];
      if (!keys) return;
      document.querySelectorAll("#gs-presets .preset-link").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      GS_STATE.selected = [...keys];
      renderGarmentStudio();
    });
  });
  renderGarmentStudio();
}

/* ==================== METHOD & AUDIT ==================== */
function renderCoverageChart() {
  const rob = DATA.summary?.robustness;
  const densWrap = document.getElementById("method-density-chart");
  if (!rob) return;

  // 1. 5-year archival coverage histogram
  if (densWrap && rob.density_5yr?.length) {
    densWrap.innerHTML = "";
    const bins = rob.density_5yr;
    const W = 720;
    const H = 155;
    const M = { top: 29, right: 16, bottom: 30, left: 32 };
    const iw = W - M.left - M.right;
    const ih = H - M.top - M.bottom;
    const maxN = Math.max(22, ...bins.map((b) => b.usable_films));
    const step = iw / bins.length;
    const bw = Math.max(6, step - 4);
    const yScale = (n) => M.top + ih - (n / maxN) * ih;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Films with usable street footage by period" });

    // Subtle shaded privacy pause across 2010-2019 bins
    const pStartIdx = bins.findIndex((b) => b.sparse_privacy_pause);
    const pEndIdx = bins.reduce((acc, b, i) => (b.sparse_privacy_pause ? i : acc), -1);
    if (pStartIdx >= 0 && pEndIdx >= pStartIdx) {
      const px1 = M.left + pStartIdx * step - 2;
      const px2 = M.left + (pEndIdx + 1) * step + 2;
      svg.appendChild(svgEl("rect", { x: px1, y: M.top - 4, width: px2 - px1, height: ih + 4, fill: "var(--c-band)", opacity: "0.28", rx: 2 }));
      svg.appendChild(svgEl("text", { x: (px1 + px2) / 2, y: M.top + 8, "text-anchor": "middle", fill: "var(--c-band-text)", "font-family": "Overpass Mono, monospace", "font-size": 10.5 }, "2010–19"));
    }

    [0, 10, 20].forEach((v) => {
      const y = yScale(v);
      svg.appendChild(svgEl("line", { x1: M.left, x2: W - M.right, y1: y, y2: y, stroke: v === 0 ? "var(--c-grid-mid)" : "var(--c-grid)" }));
      svg.appendChild(svgEl("text", { x: M.left - 6, y: y + 3, "text-anchor": "end", fill: "var(--ink-2)", "font-family": "Overpass Mono, monospace", "font-size": 11 }, String(v)));
    });

    bins.forEach((b, i) => {
      const x = M.left + i * step + (step - bw) / 2;
      const y = yScale(b.usable_films);
      const h = Math.max(1.5, M.top + ih - y);
      const fill = b.sparse_privacy_pause ? "var(--c-dot)" : (b.start >= 2020 ? "var(--c-teal-muted)" : "var(--teal)");
      const bar = svgEl("rect", {
        x, y, width: bw, height: h, rx: 1.5,
        fill, "fill-opacity": b.sparse_privacy_pause ? "0.55" : "0.82",
        style: "cursor:default",
      });
      bar.addEventListener("mouseenter", (evt) => {
        bar.setAttribute("fill-opacity", "1");
        showTooltip(evt, `${b.label}${b.sparse_privacy_pause ? " (privacy pause)" : ""}`, [
          `Films with usable street footage: ${b.usable_films}`,
          `With pedestrian annotations: ${b.box_films} · With a headwear rate: ${b.hat_films}`,
        ]);
      });
      bar.addEventListener("mouseleave", () => {
        bar.setAttribute("fill-opacity", b.sparse_privacy_pause ? "0.55" : "0.82");
        hideTooltip();
      });
      svg.appendChild(bar);

      if (b.usable_films >= 4) {
        svg.appendChild(svgEl("text", {
          x: x + bw / 2, y: Math.max(M.top + 8, y - 3),
          "text-anchor": "middle", fill: "var(--c-label)",
          "font-family": "Overpass Mono, monospace", "font-size": 10.5,
        }, String(b.usable_films)));
      }
      if (i === 0 || b.start % 15 === 0 || b.start === 1995 || b.start === 2020) {
        svg.appendChild(svgEl("text", {
          x: x + bw / 2, y: M.top + ih + 15,
          "text-anchor": "middle", fill: "var(--ink-2)",
          "font-family": "Overpass Mono, monospace", "font-size": 11,
        }, String(b.start)));
      }
    });
    densWrap.appendChild(svg);
  }

}

function methodTable(container, caption, headings, rows) {
  const scroll = el("div", { class: "method-table-scroll", tabindex: "0", role: "region", "aria-label": caption });
  scroll.append(el("table", { class: "method-table" }, [
    el("caption", { text: caption }),
    el("thead", {}, [el("tr", {}, headings.map(text => el("th", { scope: "col", text })))]),
    el("tbody", {}, rows.map(row => el("tr", {}, row.map((value, index) =>
      index === 0 ? el("th", { scope: "row", text: value }) : el("td", { text: value })
    )))),
  ]));
  container.append(scroll);
}

function renderMethodComparisons() {
  const s = DATA.summary;
  const bg = s.box_grounded, dress = s.casualization;
  const pre = s.robustness.archival_pre2010 || s.robustness.archival_pre2000;
  const estimates = document.getElementById("method-robustness-table");
  const odds = model => {
    const c = model.coefficients[1];
    return `${c.odds_ratio} (${c.or_ci_lo}–${c.or_ci_hi}), ${fmtP(c.p_value)}`;
  };
  const periods = [
    ["Alone among classified pedestrians, 1933–75", bg.regressions.solo_1933_1975_trough, pre.box_solo_trough],
    ["Lingering, 1933–75", bg.regressions.lingering_1933_1975_peak, pre.box_lingering_peak],
    ["Men wearing hats, from 1955", bg.regressions.hat_post1954, pre.box_hat_post1954],
    ["Formal dress, from 1976", dress.regressions.formal_post1975, pre.casualization.formal_post1975],
    ["Casual dress, from 1976", dress.regressions.casual_post1975, pre.casualization.casual_post1975],
    ["Children among pedestrians, from 1976", bg.regressions.children_post1975, pre.box_children_post1975],
  ];
  estimates.replaceChildren();
  const periodsHeaders = ["Measure", DATA.span.join("–"), pre.span.join("–")];
  methodTable(estimates, "Adjusted odds in the named period compared with all other years in that sample. Parentheses give the 95% confidence interval.", periodsHeaders,
    periods.map(([label, full, earlier]) => [label, odds(full), odds(earlier)]));
  estimates.append(el("p", { text: `The full sample includes ${DATA.totals.films_with_usable_street} usable films and the earlier sample includes ${pre.usable_films}. Each model uses the films with observations for its particular measure. A small p-value indicates that a difference this large would be unusual under the model if the periods had equal odds.` }));
  const trends = [
    ["Men wearing hats", s.hat_all.trend, pre.hat_all_trend],
    ["Looking at the camera", s.gaze_all.trend, pre.gaze_all_trend],
    ["Motor share of road vehicles", s.motor_all.trend, pre.motor_all_trend],
    ["Formal dress", dress.formal_all.trend, pre.casualization.formal_trend],
    ["Casual dress", dress.casual_all.trend, pre.casualization.casual_trend],
  ];
  const rank = trend => `${trend.spearman_rho} (${trend.n_films} films), ${fmtP(trend.spearman_p)}`;
  methodTable(estimates, "Correlation between a film’s year and its rate (Spearman’s ρ). Negative values mean later films generally had lower rates.", periodsHeaders,
    trends.map(([label, full, earlier]) => [label, rank(full), rank(earlier)]));
  estimates.append(el("p", { text: `The fitted curves put the year when half of men wore hats at ${s.hat_crossover_year} in the full sample and ${pre.hat_crossover_year} in the earlier sample. The corresponding halfway points for motor vehicles versus horse-drawn vehicles are ${s.motor_crossover_year} and ${pre.motor_crossover_year}. These dates are estimates from the films.` }));

  const weights = document.getElementById("method-weight-table");
  weights.replaceChildren();
  const examples = [
    ["Men wearing hats", s.hat_all, "1955–1960"],
    ["Alone among classified pedestrians", bg.solo_all, "1955–1975"],
    ["Lingering", bg.lingering_all, "1933–1954"],
    ["Formal dress", dress.formal_all, "1976–1999"],
    ["Casual dress", dress.casual_all, "1976–1999"],
    ["Looking at the camera", s.gaze_all, "1888–1903"],
    ["Motor vehicles", s.motor_all, "1920–1932"],
  ];
  methodTable(weights, "Two ways to calculate the same period’s rate", ["Measure and period", "Pooled rate", "Film average", "Films in average"],
    examples.map(([label, series, era]) => {
      const row = series.eras.find(item => item.era === era);
      return [`${label}, ${era}`, pct(row?.rate, 1), pct(row?.equal_film_rate, 1), row?.equal_film_n ?? "—"];
    }));
  weights.append(el("p", { text: "For the film average, a film needs at least four observations for men’s headwear, five for camera gaze, one for vehicles and three for walking, lingering or dress." }));
}

function renderAudit() {
  const t = DATA.totals, s = DATA.summary, audit = DATA.audit;
  const boxes = s.box_grounded, a = audit.box_level.combined_29, bench = audit.model_benchmark;
  const bins = s.robustness.density_5yr;
  const nf = value => value.toLocaleString("en-US");
  const stats = {
    ...t, span: DATA.span.join("–"),
    socialResolved: boxes.totals.social_resolved, motionResolved: boxes.totals.motion_resolved,
    proposals: boxes.n_proposals, sparseFilms: bins.filter(b => b.sparse_privacy_pause).reduce((sum, b) => sum + b.usable_films, 0),
    auditFrames: a.n_frames, auditBoxes: a.n_boxes, personAgreement: pct(a.valid_person_match, 0),
    benchFrames: bench.n_frames, benchBoxes: bench.n_gold_boxes,
  };
  document.querySelectorAll("[data-method-value]").forEach(node => {
    node.textContent = nf(stats[node.dataset.methodValue]);
  });

  const frames = Object.values(BOX_MAP);
  if (frames.length) {
    const later = frames.filter(f => f.t1_path && f.delta_s === 1).length;
    const earlier = frames.filter(f => f.t1_path && f.delta_s === -1).length;
    const missing = frames.filter(f => !f.t1_path).length;
    const crowdFrames = frames.filter(f => f.crowd_heads?.some(head => head.valid_person !== false));
    const heads = crowdFrames.reduce((sum, f) => sum + f.crowd_heads.filter(head => head.valid_person !== false).length, 0);
    const reviewedFilms = new Set(frames.map(frame => frame.film_id)).size;
    document.getElementById("method-pair-copy").textContent = `The review covered ${nf(frames.length)} frames from ${nf(reviewedFilms)} films. At least one pedestrian box was accepted in ${t.box_films} films. The archive includes a still taken one second later for ${nf(later)} frames and one second earlier for ${nf(earlier)}. A companion image is missing in ${nf(missing)} cases.`;
    const notes = [`In dense crowds, ${nf(heads)} visible heads were marked separately in ${crowdFrames.length} frames where bodies were obscured.`];
    if (SIGNS_DATA) notes.push(`Claude Opus 5.5 marked ${nf(SIGNS_DATA.n_all_signs)} signs in ${nf(SIGNS_DATA.n_all_frames)} frames, working blind, and could read at least part of ${nf(SIGNS_DATA.n_signs)} of them. The Signs page shows each readable sign with its transcription.`);
    document.getElementById("method-additional-counts").textContent = notes.join(" ");
  }
  if (WARDROBE) {
    const dressCopy = document.getElementById("method-dress-copy");
    dressCopy.textContent = `Clothing was clear enough to classify for ${nf(WARDROBE.n_resolved_formality)} of ${nf(WARDROBE.n_valid_pedestrians)} pedestrian observations. The dress percentages use those observations. The categories are formal, smart casual, casual, and traditional or work clothing.`;
    dressCopy.hidden = false;
  }

  const auditWrap = document.getElementById("audit-kpis");
  auditWrap.replaceChildren();
  methodTable(auditWrap, "Agreement between two readings of the same numbered boxes", ["Judgment", "Boxes compared", "Agreement"], [
    ["Hat or bare head", a.headwear_n, pct(a.headwear_match, 1)],
    ["Apparent sex and age category", a.sex_age_n, pct(a.sex_age_match, 1)],
    ["Moving or staying in place", a.motion_n, pct(a.motion_1s_match, 1)],
    ["Alone, with companions, or uncertain", a.social_n, pct(a.social_3way_match, 1)],
  ]);
  auditWrap.append(el("p", { class: "method-note", text: "The number compared varies. For headwear, for example, a box counts only when both reviews could tell whether the person wore a hat. The companionship check includes uncertain labels." }));
  const benchWrap = document.getElementById("bench-table-wrap");
  benchWrap.replaceChildren();
  methodTable(benchWrap, "Agreement with the reference labels. A dash means that method did not report a result.", ["Model", "Person", "Headwear", "Headwear after 1940", "Sex / age", "Movement", "Companionship"],
    bench.models.map(m => [m.name, ...[m.valid_person, m.headwear, m.headwear_post1940, m.sex_age, m.motion_1s, m.social_3way].map(v => pct(v, 1))]));
  document.getElementById("method-film-audit").textContent = `A separate review repeated the frame counts for ${audit.n_films_audited} films. The two reviews agreed on whether a frame was usable in ${audit.usable_frames_matched} of ${audit.n_frames_audited} frames (${pct(audit.usable_frame_agreement, 1)}). For the ${audit.hat_rate.n_films} films with comparable hat counts, the two estimates differed by ${(100 * audit.hat_rate.mae).toFixed(1)} percentage points on average.`;
  const tbody = document.querySelector("#audit-table tbody");
  tbody.replaceChildren();
  audit.per_film.forEach(pf => {
    const film = FILM_MAP[pf.film_id];
    const index = Math.max(0, film.frames.findIndex(frame => frame.usable_outdoor_street));
    tbody.append(el("tr", {}, [
      el("th", { scope: "row" }, [el("a", { text: `${pf.year} · ${film.city}`, title: pf.title, href: `#film/${encodeURIComponent(pf.film_id)}/${index + 1}` })]),
      ...["gaze", "auto", "hat"].map(k => el("td", { text: `${pct(pf[k + "_primary"], 1)} / ${pct(pf[k + "_audit"], 1)}` })),
    ]));
  });

  const hat = s.hat_all.eras.find(e => e.era === "1955–1960");
  if (hat) document.getElementById("method-hat-example").textContent = `Take men’s hats in ${hat.era}. Across ${hat.n_films} films, ${hat.total_num} of ${hat.total_den} men whose headwear could be judged wore a hat. That gives a pooled rate of ${pct(hat.rate, 1)}. The 95% interval is ${pct(hat.ci_lo, 1)} to ${pct(hat.ci_hi, 1)}, which gives a sense of how much the estimate depends on the films in the sample.`;
  const pilot = s.cadence_pilot;
  document.getElementById("method-null-tests").textContent = `Two questions proved too difficult for these images. A film that ranked high for downward glances in one review could rank low in the other (correlation 0.17). Only ${pilot.measurable_strips} of ${pilot.strips_inspected} short clips showed an uninterrupted stride that could be timed. At 0.30 seconds between images, different walking speeds rounded to about ${pilot.median_spm} steps per minute. Neither measure appears among the findings.`;
  renderCoverageChart();
  const density = document.getElementById("method-density-values");
  density.replaceChildren();
  methodTable(density, "Films available in each period", ["Years", "Usable street films", "Films with pedestrian annotations", "Films with a headwear rate"],
    bins.map(b => [b.label, b.usable_films, b.box_films, b.hat_films]));
  renderMethodComparisons();

  const hg = audit.human_gold;
  const hgWrap = document.getElementById("method-human-table");
  const hgLead = document.getElementById("method-human-lead");
  const hgNotes = document.getElementById("method-human-notes");
  if (hg && hgWrap && hgLead) {
    const c = hg.counts || {};
    hgLead.textContent = `To check the automated labels against a historian’s eye, ${hg.auditor || "Benjamin Breen"} scored an era-stratified blind sample across ${c.boxes_coded || 0} pedestrian boxes (using the same +1.0s blink comparator, with model-rejected false positives mixed in blindly), ${c.signs_coded || 0} street signs, and ${c.frames_coded || 0} full street frames (with excluded frames mixed in blindly). Model labels stayed hidden during coding.`;
    hgWrap.replaceChildren();
    const byId = Object.fromEntries((hg.metrics || []).map(m => [m.id, m]));
    const sem = hg.sign_effective_match;
    const fmtRow = (label, m, customRes = null) => {
      if (!m) return null;
      const res = customRes || (m.type === "numeric"
        ? `MAE ${m.mae.toFixed(2)} (±1: ${pct(m.accuracy, 0)})`
        : pct(m.accuracy, 1));
      const kap = m.kappa !== null && m.kappa !== undefined ? m.kappa.toFixed(2) : "—";
      return [label, String(m.n), res, kap];
    };
    const rows = [
      fmtRow("Frame usability (street vs. excluded)", byId.frame_usable),
      fmtRow("Horse-drawn vehicles per frame", byId.horse_vehicles),
      fmtRow("Streetcars per frame", byId.streetcars),
      fmtRow("Automobiles per frame", byId.automobiles),
      fmtRow("Scene type (everyday vs. parade/event)", byId.scene_type),
      fmtRow("Street sign precision (real sign vs. false positive)", byId.sign_valid),
      byId.sign_text ? [
        "Street sign transcription",
        String(byId.sign_text.n),
        sem ? `${sem.matched}/${sem.n} matched (${pct(sem.clean_char_sim, 1)} char sim)` : `${pct(byId.sign_text.accuracy, 1)} char sim`,
        "—",
      ] : null,
      fmtRow("Pedestrian box valid vs. false positive", byId.valid_person),
      fmtRow("Headwear (post-1940, resolved)", byId.headwear_post1940),
      fmtRow("Headwear (all eras, resolved)", byId.headwear),
      fmtRow("Apparent sex and age category", byId.sex_age),
      fmtRow("Movement over +1.0s (lingering vs. moving)", byId.motion),
      fmtRow("Companionship (alone, group, or ambiguous)", byId.social),
      fmtRow("Direct camera gaze (resolved faces)", byId.gaze),
      fmtRow("Dress formality (formal vs. casual)", byId.formality_binary),
      fmtRow("Dress formality (4-way incl. smart casual & trad/work)", byId.formality),
    ].filter(Boolean);
    methodTable(
      hgWrap,
      "Blind historian labels compared with the deployed pipeline. Cohen’s κ adjusts agreement for chance; dashes indicate counts or free-text measures.",
      ["Measure", "Sample", "Agreement / error", "Cohen’s κ"],
      rows
    );
    if (hgNotes && Array.isArray(hg.notes)) {
      hgNotes.replaceChildren(
        el("p", { class: "method-note", text: "What the disagreements showed:" }),
        el("ul", { class: "method-note-list" }, hg.notes.map(txt => el("li", { text: txt })))
      );
    }
  }

  const citation = document.getElementById("citation-text");
  citation.textContent = `Sidewalk Archive: Street Life in Film, ${stats.span}. Dataset and frame archive. ${nf(t.films_examined)} films, ${nf(t.frames_sampled)} sampled frames, ${nf(t.box_valid_figures)} verified pedestrian observations.`;
  const copy = document.getElementById("copy-cite-btn");
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Text selected";
    }
    setTimeout(() => { copy.textContent = "Copy"; }, 1800);
  };
}

/* ==================== NOTABLE CAMEOS (CURATOR'S CABINET) ==================== */
function openPlateLightbox(item) {
  const lb = document.getElementById("plate-lightbox");
  if (!lb) return;
  document.getElementById("plate-lb-meta").textContent = `${item.date_label} · ${item.city}, ${item.country} · ${item.archive_name}`;
  document.getElementById("plate-lb-title").textContent = `${item.name}: comparison with portraits`;
  const srcLink = document.getElementById("plate-lb-src");
  if (item.source_url) {
    srcLink.href = item.source_url;
    srcLink.hidden = false;
  } else {
    srcLink.hidden = true;
  }
  const img = document.getElementById("plate-lb-img");
  img.src = item.plate_img;
  img.alt = `${item.name} (${item.date_label}) beside reference portraits`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePlateLightbox() {
  const lb = document.getElementById("plate-lightbox");
  if (!lb || lb.hidden) return;
  lb.hidden = true;
  if (!STATE.inspectorFilmId) document.body.style.overflow = "";
}

function renderCameos() {
  if (!CAMEOS) return;
  const discWrap = document.getElementById("cameos-discoveries");
  const corpWrap = document.getElementById("cameos-corpus");
  const negTbody = document.querySelector("#cameos-negatives-table tbody");

  const eraStatStr = (era11) => {
    const hatE = DATA.summary?.hat_all?.eras?.find((e) => e.era === era11);
    const formE = DATA.summary?.casualization?.formal_all?.eras?.find((e) => e.era === era11);
    const casE = DATA.summary?.casualization?.casual_all?.eras?.find((e) => e.era === era11);
    const parts = [];
    if (hatE && hatE.rate !== null) parts.push(`Men's hats ${pct(hatE.rate, 0)}`);
    if (formE && formE.rate !== null) parts.push(`Formal dress ${pct(formE.rate, 0)}`);
    if (casE && casE.rate !== null) parts.push(`Casual ${pct(casE.rate, 0)}`);
    return parts.join(" · ");
  };

  if (discWrap) {
    discWrap.innerHTML = "";
    (CAMEOS.discoveries || []).forEach((item) => {
      let showingAlt = false;
      const heroImg = el("img", {
        src: item.hero_img,
        alt: `${item.name} (${item.date_label}, ${item.city})`,
        loading: "lazy",
        decoding: "async",
      });
      const frameTag = el("span", { class: "cameo-frame-tag", text: `${item.date_label} · ${item.city}` });
      const frameWrap = el("div", {
        class: "cameo-frame-wrap",
        title: "Compare with portraits",
        onClick: () => openPlateLightbox(item),
      }, [heroImg, frameTag]);

      const actionBtns = [
        el("button", {
          type: "button",
          class: "text-action",
          text: "Compare with portraits →",
          onClick: () => openPlateLightbox(item),
        }),
      ];
      if (item.alt_img) {
        const swapBtn = el("button", {
          type: "button",
          class: "text-action",
          text: "Show street crossing still",
          onClick: () => {
            showingAlt = !showingAlt;
            heroImg.src = showingAlt ? item.alt_img : item.hero_img;
            swapBtn.textContent = showingAlt ? "Show ruins still" : "Show street crossing still";
          },
        });
        actionBtns.unshift(swapBtn);
      }

      const mediaCol = el("div", { class: "cameo-media-col" }, [
        frameWrap,
        el("div", { class: "cameo-media-actions" }, actionBtns),
      ]);

      const statLine = eraStatStr(item.era_11);
      const badgeCls = item.status_tone === "probable" ? "cameo-badge cameo-badge-probable" : "cameo-badge cameo-badge-verified";

      const bodyCol = el("div", { class: "cameo-body-col" }, [
        el("div", { class: "cameo-meta-row" }, [
          el("span", { class: badgeCls, text: item.status }),
          el("span", { class: "micro-label", text: `${item.date_label} · ${item.city}, ${item.country}` }),
        ]),
        el("h3", { class: "cameo-title", text: item.name }),
        el("p", { class: "cameo-subtitle", text: item.subtitle }),
        el("p", { class: "cameo-beat", text: item.baseline_beat }),
        el("p", { class: "cameo-summary", text: item.summary }),
        el("div", { class: "cameo-context-box" }, [
          el("div", { class: "cameo-context-head" }, [
            el("strong", { text: `Against our ${item.era_11} street baseline` }),
            statLine ? el("span", { class: "cameo-context-stats", text: statLine }) : null,
          ]),
          el("p", { text: item.street_context }),
        ]),
        el("div", { class: "cameo-prov" }, [
          el("span", { text: `Archive: ${item.archive_name} · ${item.reel_id}` }),
          el("span", { text: `Timestamps: ${item.timestamps}` }),
          item.source_url
            ? el("a", { href: item.source_url, target: "_blank", rel: "noopener", text: "Source record ↗" })
            : null,
        ]),
      ]);

      discWrap.appendChild(el("article", { class: "cameo-card" }, [mediaCol, bodyCol]));
    });
  }

  if (corpWrap) {
    corpWrap.innerHTML = "";
    (CAMEOS.corpus_cameos || []).forEach((c) => {
      const card = el("article", {
        class: "cameo-corpus-card",
        onClick: () => {
          STATE.overlays = { figures: true, hats: true, social: false, motion: false, signs: true };
          openInspector(c.film_id, c.frame_idx);
        },
      }, [
        el("div", { class: "cameo-corpus-thumb" }, [
          el("img", { src: c.img, alt: `${c.name} (${c.date_label})`, loading: "lazy", decoding: "async" }),
          el("span", { class: "cameo-frame-tag", text: `${c.date_label} · ${c.city}` }),
        ]),
        el("h3", { text: c.name }),
        el("p", { text: c.caption }),
      ]);
      corpWrap.appendChild(card);
    });
  }

  if (negTbody) {
    negTbody.innerHTML = "";
    (CAMEOS.negative_audits || []).forEach((n) => {
      negTbody.appendChild(el("tr", {}, [
        el("td", { class: "cell-title", text: n.target }),
        el("td", { text: n.audited }),
        el("td", { text: n.verdict }),
      ]));
    });
  }

  const lb = document.getElementById("plate-lightbox");
  const lbClose = document.getElementById("plate-lb-close");
  if (lb && !lb.dataset.bound) {
    lb.dataset.bound = "1";
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closePlateLightbox();
    });
    if (lbClose) lbClose.addEventListener("click", closePlateLightbox);
  }
}

/* ==================== FILM & FRAME INSPECTOR LIGHTBOX ==================== */
function openInspector(filmId, frameIdx = null, updateHash = true) {
  const film = FILM_MAP[filmId];
  if (!film) return;
  STATE.inspectorFilmId = filmId;
  STATE.inspectorClipMode = false;
  STATE.inspectorShowT1 = false;
  STATE.inspectorZoomed = false;

  if (frameIdx === null || frameIdx === undefined) {
    const firstUsable = film.frames.findIndex((fr) => fr.usable_outdoor_street);
    STATE.inspectorFrameIdx = firstUsable >= 0 ? firstUsable : 0;
  } else {
    STATE.inspectorFrameIdx = Math.max(0, Math.min(film.frames.length - 1, frameIdx));
  }

  document.getElementById("inspector-overlay").hidden = false;
  document.body.style.overflow = "hidden";
  if (updateHash) history.replaceState(null, "", `#film/${encodeURIComponent(filmId)}`);
  renderInspector();
}

function openAboutFrame(link, film, index, overlay, id) {
  aboutSourceLink = link;
  STATE.highlightSignId = overlay === "signs" ? id : null;
  STATE.highlightBoxId = overlay === "figures" ? id : null;
  STATE.overlays = { figures: overlay === "figures", hats: false, social: false, motion: false, signs: overlay === "signs" };
  openInspector(film.film_id, index, false);
  history.replaceState(null, "", link.hash);
  document.getElementById("insp-close").focus({ preventScroll: true });
}

/* Street Work: open a worker's frame with their box highlighted */
const WORK_API = {
  showTooltip: (...a) => showTooltip(...a),
  hideTooltip: () => hideTooltip(),
  openFrame(w) {
    const film = FILM_MAP[w.film];
    if (!film) return;
    const idx = film.frames.findIndex((fr) => fr.frame_id === w.fid);
    STATE.highlightSignId = null;
    STATE.highlightBoxId = w.bid;
    STATE.overlays = { figures: true, hats: false, social: false, motion: false, signs: false };
    openInspector(film.film_id, idx >= 0 ? idx : null, true);
  },
};

function renderColorFinding() {
  const block = document.getElementById("street-color");
  if (!block || !COLORS) { block?.remove(); return; }
  const pct = (v) => `${Math.round(v * 100)}%`;
  const vals = { "colour-films": String(COLORS.colour_films), people: COLORS.people.toLocaleString(),
    early: pct(COLORS.tests.all.early), late: pct(COLORS.tests.all.late) };
  block.querySelectorAll("[data-ch]").forEach((n) => { n.textContent = vals[n.dataset.ch] ?? n.textContent; });
  const stage = document.getElementById("home-color-palette");
  const draw = () => drawPalette(stage, COLORS, WORK_API, { compact: true });
  if (!("IntersectionObserver" in window)) { draw(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); draw(); }
  }, { rootMargin: "600px" });
  io.observe(stage);
}

function renderStreetWorkFinding() {
  const block = document.getElementById("street-work");
  if (!block || !OCC) { block?.remove(); return; }
  const per = (r) => (r >= 10 ? r.toFixed(0) : r.toFixed(1));
  const vals = { people: OCC.people.toLocaleString(), working: OCC.working.toLocaleString(),
    "carry-before": per(OCC.tests.carrying.before), "carry-after": per(OCC.tests.carrying.after) };
  block.querySelectorAll("[data-wh]").forEach((n) => { n.textContent = vals[n.dataset.wh] ?? n.textContent; });
  const stage = document.getElementById("home-work-timeline");
  const draw = () => drawPortraitTimeline(stage, OCC, WORK_API);
  if (!("IntersectionObserver" in window)) { draw(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); draw(); }
  }, { rootMargin: "600px" });
  io.observe(stage);
}

function closeInspector(restoreHash = true) {
  STATE.inspectorFilmId = null;
  STATE.inspectorClipMode = false;
  STATE.inspectorShowT1 = false;
  STATE.inspectorZoomed = false;
  STATE.highlightBoxId = null;
  STATE.highlightSignId = null;
  const vid = document.getElementById("insp-video");
  vid.pause();
  vid.removeAttribute("src");
  document.getElementById("inspector-overlay").hidden = true;
  document.body.style.overflow = "";
  if (aboutSourceLink) {
    if (restoreHash && STATE.view === "about") aboutSourceLink.focus({ preventScroll: true });
    aboutSourceLink = null;
  }
  if (restoreHash) {
    const backHash = STATE.view === "wardrobe" && STATE.wardrobeItemKey
      ? `#wardrobe/${encodeURIComponent(STATE.wardrobeItemKey)}`
      : `#${STATE.view}`;
    history.replaceState(null, "", backHash);
  }
}

function stepInspectorFilm(delta) {
  STATE.highlightBoxId = null;
  STATE.highlightSignId = null;
  const list = STATE.filteredFilms.length ? STATE.filteredFilms : DATA.films;
  const idx = list.findIndex((f) => f.film_id === STATE.inspectorFilmId);
  const nextIdx = (idx + delta + list.length) % list.length;
  openInspector(list[nextIdx].film_id, null, true);
}

function stepInspectorFrame(delta) {
  const film = FILM_MAP[STATE.inspectorFilmId];
  if (!film) return;
  STATE.highlightBoxId = null;
  STATE.highlightSignId = null;
  STATE.inspectorClipMode = false;
  STATE.inspectorShowT1 = false;
  STATE.inspectorZoomed = false;
  STATE.inspectorFrameIdx = (STATE.inspectorFrameIdx + delta + film.frames.length) % film.frames.length;
  renderInspector();
}

function setInspectorZoom(zoomed) {
  STATE.inspectorZoomed = zoomed;
  const vp = document.getElementById("insp-viewport");
  const wrap = document.getElementById("insp-media-wrap");
  vp.classList.toggle("is-zoomed", zoomed);
  document.getElementById("insp-zoom-toggle").classList.toggle("active", zoomed);
  if (!zoomed) wrap.style.transformOrigin = "50% 50%";
}

function renderInspectorOverlays(fr) {
  const bar = document.getElementById("insp-overlay-bar");
  const svg = document.getElementById("insp-box-svg");
  const legend = document.getElementById("insp-overlay-legend");
  const zoomHint = document.getElementById("insp-zoom-hint");
  const t1Btn = document.getElementById("insp-t1-toggle");
  const t1Badge = document.getElementById("insp-t1-badge");
  const entry = BOX_MAP[fr.frame_id];
  const boxes = entry && entry.boxes ? entry.boxes.filter((b) => b.valid_person !== false) : [];
  const crowdHeads = entry && entry.crowd_heads ? entry.crowd_heads.filter((h) => h.valid_person !== false) : [];
  const signEntry = SIGN_BOX_MAP[fr.frame_id];
  const signs = signEntry && signEntry.signs ? signEntry.signs : [];
  const hasT1 = !!(entry && entry.t1_path);
  const hasAnyPeople = boxes.length > 0 || crowdHeads.length > 0;

  if ((!hasAnyPeople && !signs.length) || STATE.inspectorClipMode) {
    bar.hidden = true;
    svg.style.display = "none";
    legend.hidden = true;
    if (t1Btn) t1Btn.hidden = true;
    if (t1Badge) t1Badge.hidden = true;
    return;
  }

  bar.hidden = false;
  document.querySelectorAll("#insp-overlay-bar .ov-btn[data-ov]").forEach((btn) => {
    const k = btn.dataset.ov;
    if (k === "signs") {
      btn.hidden = signs.length === 0;
      const dot = btn.querySelector(".ov-dot");
      btn.innerHTML = "";
      if (dot) btn.appendChild(dot);
      btn.append(`Signs${signs.length ? ` (${signs.length})` : ""}`);
    } else if (k === "social" || k === "motion") {
      btn.hidden = boxes.length === 0;
    } else {
      btn.hidden = !hasAnyPeople;
    }
    btn.classList.toggle("active", !!STATE.overlays[k] && !btn.hidden);
  });
  if (t1Btn) {
    t1Btn.hidden = !hasT1;
    t1Btn.classList.toggle("active", STATE.inspectorShowT1 && hasT1);
    const deltaTxt = entry?.delta_s ? `${entry.delta_s > 0 ? "+" : ""}${entry.delta_s.toFixed(1)}s` : "+1.0s";
    t1Btn.textContent = STATE.inspectorShowT1 ? "Back to t" : deltaTxt;
  }
  if (t1Badge) {
    t1Badge.hidden = !(STATE.inspectorShowT1 && hasT1);
  }
  svg.classList.toggle("is-t1-ghost", STATE.inspectorShowT1 && hasT1);

  const showFig = STATE.overlays.figures && hasAnyPeople;
  const showHat = STATE.overlays.hats && hasAnyPeople;
  const showSoc = STATE.overlays.social && boxes.length > 0;
  const showMot = STATE.overlays.motion && boxes.length > 0;
  const showSigns = STATE.overlays.signs && signs.length > 0;

  const anyOn = showFig || showHat || showSoc || showMot || showSigns;
  svg.style.display = anyOn ? "block" : "none";
  legend.hidden = !anyOn;
  if (zoomHint) zoomHint.hidden = anyOn || STATE.inspectorClipMode;
  if (!anyOn) {
    svg.innerHTML = "";
    return;
  }

  const W = (entry && entry.width) || (signEntry && signEntry.width) || fr.width || 800;
  const H = (entry && entry.height) || (signEntry && signEntry.height) || fr.height || 600;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = "";
  svg.classList.remove("has-focus");

  const boxById = {};
  boxes.forEach((b) => { boxById[b.id] = b; });

  // Draw connecting arcs between paired companions if Social mode is on
  if (showSoc) {
    const drawnPairs = new Set();
    boxes.forEach((b) => {
      if (b.social !== "group" || !b.paired_with) return;
      b.paired_with.forEach((pid) => {
        const other = boxById[pid];
        if (!other) return;
        const key = [Math.min(b.id, pid), Math.max(b.id, pid)].join("-");
        if (drawnPairs.has(key)) return;
        drawnPairs.add(key);
        const x1 = ((b.box[0] + b.box[2]) / 2) * W;
        const y1 = b.box[1] * H;
        const x2 = ((other.box[0] + other.box[2]) / 2) * W;
        const y2 = other.box[1] * H;
        const mx = (x1 + x2) / 2;
        const my = Math.min(y1, y2) - 18;
        svg.appendChild(svgEl("path", {
          d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
          fill: "none",
          stroke: "#f59e0b",
          "stroke-width": 1.8,
          "stroke-dasharray": "4 3",
          opacity: "0.9",
        }));
      });
    });
  }

  boxes.forEach((b) => {
    const g = svgEl("g", { class: "det-group", "data-box-id": String(b.id) });
    const [bx1, by1, bx2, by2] = [b.box[0] * W, b.box[1] * H, b.box[2] * W, b.box[3] * H];

    if (showFig || showSoc || showMot) {
      let stroke = "#c084fc";
      let dash = "";
      if (showSoc) {
        if (b.social === "solo") stroke = "#2dd4bf";
        else if (b.social === "group") stroke = "#f59e0b";
        else { stroke = "#a8a29e"; dash = "5 3"; }
      } else if (showMot) {
        if (b.motion === "lingering") stroke = "#fb923c";
        else if (b.motion === "moving") stroke = "#2dd4bf";
        else { stroke = "#a8a29e"; dash = "5 3"; }
      }

      g.appendChild(svgEl("rect", {
        class: "det-hit",
        x: bx1, y: by1, width: Math.max(4, bx2 - bx1), height: Math.max(4, by2 - by1),
        fill: stroke, "fill-opacity": "0.08",
        stroke, "stroke-width": 2, "stroke-dasharray": dash,
      }));

      if (STATE.highlightBoxId && String(b.id) === String(STATE.highlightBoxId)) {
        g.appendChild(svgEl("rect", {
          class: "det-highlight-ring",
          x: Math.max(1, bx1 - 4), y: Math.max(1, by1 - 4),
          width: Math.max(8, bx2 - bx1 + 8), height: Math.max(8, by2 - by1 + 8),
          fill: "none", stroke: "#facc15", "stroke-width": 3.2, rx: 2,
        }));
      }

      const lbl = String(b.id);
      const tw = lbl.length > 1 ? 22 : 16;
      const ty = Math.max(0, by1 - 15);
      g.appendChild(svgEl("rect", { x: bx1, y: ty, width: tw, height: 15, fill: stroke, rx: 1.5 }));
      g.appendChild(svgEl("text", { x: bx1 + tw / 2, y: ty + 11, "text-anchor": "middle", fill: "#11100e", "font-family": "Overpass Mono, monospace", "font-size": 10, "font-weight": 600 }, lbl));
    }

    // Pink Hat / Dashed Bareheaded boxes (FIX: never draw dashed "bareheaded" box on unclear headwear!)
    if (showHat) {
      const hb = b.hat_box || b.head_box;
      const isHatted = b.headwear === "hatted";
      const isBare = b.headwear === "bareheaded";
      if (hb && (isHatted || isBare)) {
        const [hx1, hy1, hx2, hy2] = [hb[0] * W, hb[1] * H, hb[2] * W, hb[3] * H];
        const hStroke = isHatted ? "#f472b6" : "#94a3b8";
        const hDash = isHatted ? "" : "3 3";
        g.appendChild(svgEl("rect", {
          class: "det-hit",
          x: hx1, y: hy1, width: Math.max(4, hx2 - hx1), height: Math.max(4, hy2 - hy1),
          fill: isHatted ? "#f472b6" : "none", "fill-opacity": isHatted ? "0.18" : "0",
          stroke: hStroke, "stroke-width": isHatted ? 2.2 : 1.5, "stroke-dasharray": hDash,
        }));
        if (!showFig && !showSoc && !showMot) {
          const lbl = String(b.id);
          const tw = lbl.length > 1 ? 20 : 15;
          const ty = Math.max(0, hy1 - 14);
          g.appendChild(svgEl("rect", { x: hx1, y: ty, width: tw, height: 14, fill: hStroke, rx: 1.5 }));
          g.appendChild(svgEl("text", { x: hx1 + tw / 2, y: ty + 10.5, "text-anchor": "middle", fill: "#11100e", "font-family": "Overpass Mono, monospace", "font-size": 9.5, "font-weight": 600 }, lbl));
        }
      }
    }

    g.addEventListener("mouseenter", (evt) => {
      svg.classList.add("has-focus");
      g.classList.add("is-focused");
      const lines = [
        `${b.sex_age} · ${b.headwear} · ${b.motion}`,
        `Social: ${b.social.replaceAll("_", " ")}${b.paired_with?.length ? ` (with #${b.paired_with.join(", #")})` : ""}`,
      ];
      if (b.travel && b.travel !== "on_foot") lines.push(`Travel: ${b.travel.replaceAll("_", " ")}`);
      if (b.activity && b.activity !== "unclear") lines.push(`Activity: ${b.activity.replaceAll("_", " ")}`);
      if (b.formality && b.formality !== "unclear") {
        const wParts = [b.formality.replaceAll("_", " ")];
        if (b.hat_type && b.hat_type !== "none" && b.hat_type !== "other_hat") wParts.push(b.hat_type.replaceAll("_", " "));
        if (b.garments?.length) wParts.push(b.garments.map((x) => x.replaceAll("_", " ")).join(", "));
        if (b.accessories?.length) wParts.push(b.accessories.map((x) => x.replaceAll("_", " ")).join(", "));
        lines.push(`Dress: ${wParts.join(" · ")}`);
      }
      if (b.note) lines.push(b.note);
      showTooltip(evt, `Figure #${b.id}`, lines);
    });
    g.addEventListener("mouseleave", () => {
      svg.classList.remove("has-focus");
      g.classList.remove("is-focused");
      hideTooltip();
    });

    svg.appendChild(g);
  });

  // Dense-crowd foreground head/hat boxes (torso-occluded crowds like 1953 Moscow)
  if (crowdHeads.length && (showFig || showHat)) {
    crowdHeads.forEach((h) => {
      const isHatted = h.headwear === "hatted";
      const isBare = h.headwear === "bareheaded";
      if (!showFig && !isHatted && !isBare) return;
      const g = svgEl("g", { class: "det-group", "data-box-id": String(h.id) });
      const [hx1, hy1, hx2, hy2] = [h.head_box[0] * W, h.head_box[1] * H, h.head_box[2] * W, h.head_box[3] * H];
      const stroke = showHat ? (isHatted ? "#f472b6" : isBare ? "#94a3b8" : "#38bdf8") : "#38bdf8";
      const dash = showHat && isBare ? "3 3" : "";
      g.appendChild(svgEl("rect", {
        class: "det-hit",
        x: hx1, y: hy1, width: Math.max(4, hx2 - hx1), height: Math.max(4, hy2 - hy1),
        fill: stroke, "fill-opacity": isHatted && showHat ? "0.16" : "0.08",
        stroke, "stroke-width": 1.8, "stroke-dasharray": dash,
      }));
      g.addEventListener("mouseenter", (evt) => {
        svg.classList.add("has-focus");
        g.classList.add("is-focused");
        const hatLbl = h.hat_type && h.hat_type !== "none" && h.hat_type !== "other_hat" ? ` (${h.hat_type.replaceAll("_", " ")})` : "";
        const lines = [
          `${h.sex_age} · ${h.headwear}${hatLbl}`,
          `Crowd head detection · Gaze: ${h.gaze}`,
        ];
        if (h.note) lines.push(h.note);
        showTooltip(evt, `Crowd Head #${h.id - 100}`, lines);
      });
      g.addEventListener("mouseleave", () => {
        svg.classList.remove("has-focus");
        g.classList.remove("is-focused");
        hideTooltip();
      });
      svg.appendChild(g);
    });
  }

  // Pixel-grounded Street Sign boxes (warm gold #f59e0b)
  if (showSigns) {
    signs.forEach((sg) => {
      const g = svgEl("g", { class: "det-group det-sign-group", "data-sign-id": String(sg.sid) });
      const [sx1, sy1, sx2, sy2] = [sg.box[0] * W, sg.box[1] * H, sg.box[2] * W, sg.box[3] * H];
      g.appendChild(svgEl("rect", {
        class: "det-hit",
        x: sx1, y: sy1, width: Math.max(6, sx2 - sx1), height: Math.max(6, sy2 - sy1),
        fill: "#f59e0b", "fill-opacity": "0.14",
        stroke: "#f59e0b", "stroke-width": 2.2,
      }));
      if (STATE.highlightSignId && String(sg.sid) === String(STATE.highlightSignId)) {
        g.appendChild(svgEl("rect", {
          class: "det-highlight-ring",
          x: Math.max(1, sx1 - 4), y: Math.max(1, sy1 - 4),
          width: Math.max(10, sx2 - sx1 + 8), height: Math.max(10, sy2 - sy1 + 8),
          fill: "none", stroke: "#fde047", "stroke-width": 3.4, rx: 2,
        }));
      }
      const lbl = `S${sg.sid}`;
      const tw = lbl.length > 2 ? 26 : 20;
      const ty = Math.max(0, sy1 - 15);
      g.appendChild(svgEl("rect", { x: sx1, y: ty, width: tw, height: 15, fill: "#f59e0b", rx: 1.5 }));
      g.appendChild(svgEl("text", { x: sx1 + tw / 2, y: ty + 11, "text-anchor": "middle", fill: "#11100e", "font-family": "Overpass Mono, monospace", "font-size": 9.5, "font-weight": 600 }, lbl));

      g.addEventListener("mouseenter", (evt) => {
        svg.classList.add("has-focus");
        g.classList.add("is-focused");
        showTooltip(evt, sg.text ? `Sign S${sg.sid}: “${sg.text}”` : `Sign S${sg.sid}: unreadable`, [
          `${SIGN_CAT_NAMES[sg.cat] || sg.cat} · ${sg.y} ${sg.c}`,
        ]);
      });
      g.addEventListener("mouseleave", () => {
        svg.classList.remove("has-focus");
        g.classList.remove("is-focused");
        hideTooltip();
      });
      svg.appendChild(g);
    });
  }

  // Compact darkroom legend
  legend.innerHTML = "";
  const legEntries = [];
  if (showFig && !showSoc && !showMot && boxes.length) legEntries.push(["#c084fc", "Detected figure", false]);
  if (crowdHeads.length && (showFig || showHat)) legEntries.push(["#38bdf8", `Crowd head (+${crowdHeads.length})`, false]);
  if (showHat) {
    legEntries.push(["#f472b6", "Verified hat/cap", false]);
    legEntries.push(["#94a3b8", "Bareheaded (dashed)", true]);
  }
  if (showSoc) {
    legEntries.push(["#2dd4bf", "Solo", false]);
    legEntries.push(["#f59e0b", "Paired / group", false]);
    legEntries.push(["#a8a29e", "Queue / ambiguous (dashed)", true]);
  }
  if (showMot) {
    legEntries.push(["#fb923c", "Lingering (1s)", false]);
    legEntries.push(["#2dd4bf", "Moving (1s)", false]);
    legEntries.push(["#a8a29e", "Unclear / scene cut (dashed)", true]);
  }
  if (showSigns) {
    legEntries.push(["#f59e0b", `Street sign (${signs.length})`, false]);
  }
  legEntries.forEach(([col, txt, isDashed]) => {
    legend.appendChild(el("span", { class: "ov-leg-item" }, [
      el("span", { class: `ov-leg-swatch${isDashed ? " is-dashed" : ""}`, style: `color:${col}` }),
      txt,
    ]));
  });
}

function renderInspector() {
  const film = FILM_MAP[STATE.inspectorFilmId];
  if (!film) return;
  const fr = film.frames[STATE.inspectorFrameIdx] || film.frames[0];
  const boxEntry = BOX_MAP[fr.frame_id];

  document.getElementById("insp-meta").textContent =
    `${film.year} · ${film.city}, ${film.country} · ${film.usable_frames}/5 street frames${film.asl_s ? ` · ASL ${film.asl_s}s` : ""}`;
  document.getElementById("insp-title").textContent = film.title;
  document.getElementById("insp-film-note").textContent = film.film_note;
  const srcLink = document.getElementById("insp-source");
  srcLink.href = film.source_url;
  srcLink.textContent = `${sourceLabel(film.source)} ↗`;

  // Preload t+1.0s frame so blink-comparing with T / +1.0s is instant
  if (boxEntry?.t1_path) {
    const pre = new Image();
    pre.src = boxEntry.t1_path;
  }

  // Stage image vs clip
  const img = document.getElementById("insp-img");
  const vid = document.getElementById("insp-video");
  const clipBtn = document.getElementById("insp-clip-toggle");
  const zoomBtn = document.getElementById("insp-zoom-toggle");
  const zoomHint = document.getElementById("insp-zoom-hint");

  clipBtn.hidden = !film.clip_rel;
  clipBtn.classList.toggle("active", STATE.inspectorClipMode);
  clipBtn.textContent = STATE.inspectorClipMode ? "Show frame" : "Play clip";

  if (STATE.inspectorClipMode && film.clip_rel) {
    document.getElementById("insp-media-wrap").hidden = true;
    zoomBtn.hidden = true;
    zoomHint.hidden = true;
    setInspectorZoom(false);
    vid.hidden = false;
    if (vid.getAttribute("src") !== film.clip_rel) vid.src = film.clip_rel;
    vid.play().catch(() => {});
  } else {
    vid.pause();
    vid.hidden = true;
    const wrap = document.getElementById("insp-media-wrap");
    wrap.hidden = false;
    wrap.style.aspectRatio = `${fr.width || 800} / ${fr.height || 600}`;
    zoomBtn.hidden = false;
    zoomHint.hidden = false;
    img.src = (STATE.inspectorShowT1 && boxEntry?.t1_path) ? boxEntry.t1_path : fr.rel_path;
    img.alt = `${film.title} — Frame ${fr.frame_num}${STATE.inspectorShowT1 ? " (+1.0s)" : ""}`;
    setInspectorZoom(STATE.inspectorZoomed);
  }
  renderInspectorOverlays(fr);

  // 5-frame thumbnail strip
  const strip = document.getElementById("insp-strip");
  strip.innerHTML = "";
  const thumb = (fItem, i) => el(
    "button",
    {
      type: "button",
      class: `strip-thumb${i === STATE.inspectorFrameIdx && !STATE.inspectorClipMode ? " active" : ""}`,
      onClick: () => {
        STATE.inspectorClipMode = false;
        STATE.inspectorShowT1 = false;
        STATE.inspectorZoomed = false;
        STATE.inspectorFrameIdx = i;
        renderInspector();
      },
    },
    [
      el("img", { src: fItem.rel_path, alt: fItem.sampling === "dense" ? `Extra frame ${fItem.frame_num - 100}` : `Frame ${fItem.frame_num}` }),
      el("div", { class: "strip-thumb-lbl" }, [
        el("span", { text: fItem.sampling === "dense" ? `+${fItem.frame_num - 100} · ${Math.round(fItem.timestamp_s)}s` : `F${fItem.frame_num} · ${fItem.timestamp_s}s` }),
        el("span", { text: fItem.sampling === "dense" ? "" : fItem.usable_outdoor_street ? "Street" : "Excl." }),
      ]),
    ]
  );
  const dense = [];
  film.frames.forEach((fItem, i) => {
    if (fItem.sampling === "dense") dense.push([fItem, i]);
    else strip.appendChild(thumb(fItem, i));
  });
  if (dense.length) {
    strip.appendChild(el("div", { class: "strip-dense-lbl", text: `${dense.length} extra frame${dense.length === 1 ? "" : "s"} with people, chosen by scanning the whole film (people coded; not used in the frame counts)` }));
    strip.appendChild(el("div", { class: "strip-dense" }, dense.map(([fItem, i]) => thumb(fItem, i))));
  }

  // Right-hand structured coding rail
  const body = document.getElementById("insp-frame-details");
  body.innerHTML = "";
  const vboxes = boxEntry && boxEntry.boxes ? boxEntry.boxes.filter((b) => b.valid_person !== false) : [];
  const hasBoxes = vboxes.length > 0;

  const kv = el("dl", { class: "kv-list" });
  const addKv = (list, k, v) => {
    list.appendChild(el("div", { class: "kv-row" }, [el("dt", { text: k }), el("dd", { text: v })]));
  };

  addKv(kv, "Timestamp", `Frame ${fr.frame_num} (${fr.timestamp_s}s)`);
  addKv(kv, "Status", fr.usable_outdoor_street ? "Usable street frame" : `Excluded (${fr.exclude_reason || "non-street"})`);
  if (fr.usable_outdoor_street) {
    const camTxt = fr.camera_setup.replaceAll("_", " ") + (fr.camera_distance ? ` · ${fr.camera_distance}` : "");
    addKv(kv, "Camera", camTxt);
    addKv(kv, "Scene", fr.scene_type.replaceAll("_", " "));
    if (!hasBoxes) {
      const hatDen = fr.men_hatted + fr.men_bareheaded;
      addKv(kv, "Men hatted", hatDen ? `${fr.men_hatted} / ${hatDen} (${pct(fr.men_hatted / hatDen)})` : "—");
      const socDen = (fr.ped_solo || 0) + (fr.ped_group || 0);
      if (socDen) addKv(kv, "Solo / Group", `${fr.ped_solo} solo · ${fr.ped_group} group (${pct(fr.ped_solo / socDen)})`);
      const lingDen = (fr.ped_lingering || 0) + (fr.ped_moving || 0);
      if (lingDen) addKv(kv, "Lingering", `${fr.ped_lingering} / ${lingDen} (${pct(fr.ped_lingering / lingDen)})`);
      addKv(kv, "Direct gaze", fr.visible_faces ? `${fr.direct_camera_gaze} / ${fr.visible_faces} (${pct(fr.direct_camera_gaze / fr.visible_faces)})` : "—");
      addKv(kv, "Pedestrians", `${fr.men_visible}M · ${fr.women_visible}W · ${fr.children_visible}C`);
      if (fr.season_dress) addKv(kv, "Season dress", fr.season_dress.replaceAll("_", " "));
      addKv(kv, "Vehicles", `${fr.automobiles} auto · ${fr.horse_vehicles} horse · ${fr.streetcars} tram`);
    }
  }
  body.appendChild(kv);

  // Box-grounded per-person audit ledger right at top when available!
  if (hasBoxes) {
    const menHat = vboxes.filter((b) => b.sex_age === "man" && b.headwear === "hatted").length;
    const menDen = vboxes.filter((b) => b.sex_age === "man" && (b.headwear === "hatted" || b.headwear === "bareheaded")).length;
    const soloN = vboxes.filter((b) => b.social === "solo").length;
    const grpN = vboxes.filter((b) => b.social === "group").length;
    const ambN = vboxes.filter((b) => b.social === "queue_or_ambiguous").length;
    const nofN = vboxes.filter((b) => b.social === "not_on_foot").length;
    const lingN = vboxes.filter((b) => b.motion === "lingering").length;
    const movN = vboxes.filter((b) => b.motion === "moving").length;
    const uncMot = vboxes.filter((b) => b.motion !== "lingering" && b.motion !== "moving").length;

    body.appendChild(el("p", { class: "rail-section-label", text: `Box-verified (${vboxes.length} figures · press T for +1.0s)` }));
    const bkv = el("dl", { class: "kv-list" });
    addKv(bkv, "Boxed men hatted", menDen ? `${menHat} / ${menDen} (${pct(menHat / menDen)})` : "—");
    addKv(bkv, "Social (1s pair)", `${soloN} solo · ${grpN} group · ${ambN} ambig.` + (nofN ? ` · ${nofN} not on foot` : ""));
    const bfr = BOX_MAP[fr.frame_id];
    if (bfr && bfr.occasion) addKv(bkv, "Occasion", bfr.occasion.replaceAll("_", " ") + (bfr.conflict && bfr.conflict !== "none" ? ` · conflict: ${bfr.conflict.replaceAll("_", " ")}` : ""));
    const motParts = [`${lingN} lingering`, `${movN} moving`];
    if (uncMot) motParts.push(`${uncMot} unclear`);
    addKv(bkv, "Motion (1s pair)", motParts.join(" · "));
    body.appendChild(bkv);

    const ul = el("ul", { class: "rail-box-list" });
    vboxes.forEach((b) => {
      const hatCls = b.headwear === "hatted" ? "rail-tag-hat" : "";
      const socTxt = b.social === "queue_or_ambiguous" ? "ambig." : b.social === "not_on_foot" ? (b.travel || "not on foot").replaceAll("_", " ") : b.social;
      const motTxt = b.motion === "lingering" ? "linger" : b.motion === "moving" ? "move" : "unclear";
      const li = el(
        "li",
        {
          class: "rail-box-item",
          onMouseenter: () => {
            if (!Object.values(STATE.overlays).some(Boolean)) {
              STATE.overlays.figures = true;
              STATE.overlays.hats = true;
              renderInspectorOverlays(fr);
            }
            const svg = document.getElementById("insp-box-svg");
            svg.classList.add("has-focus");
            svg.querySelectorAll(".det-group").forEach((g) => g.classList.toggle("is-focused", g.dataset.boxId === String(b.id)));
          },
          onMouseleave: () => {
            const svg = document.getElementById("insp-box-svg");
            svg.classList.remove("has-focus");
            svg.querySelectorAll(".det-group").forEach((g) => g.classList.remove("is-focused"));
          },
        },
        [
          el("span", {}, [
            el("span", { class: "rail-box-num", text: `#${b.id}` }),
            b.note || b.sex_age,
          ]),
          el("span", { class: "rail-box-tags" }, [
            el("span", { class: hatCls, text: b.headwear === "hatted" ? "hat" : b.headwear === "bareheaded" ? "bare" : "?" }),
            " · ",
            el("span", { class: b.social === "queue_or_ambiguous" ? "rail-tag-amb" : "", text: socTxt }),
            " · ",
            el("span", { class: b.motion === "unclear" ? "rail-tag-amb" : "", text: motTxt }),
          ]),
        ]
      );
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  const crowdHeads = boxEntry && boxEntry.crowd_heads ? boxEntry.crowd_heads.filter((h) => h.valid_person !== false) : [];
  if (crowdHeads.length) {
    const cHat = crowdHeads.filter((h) => h.headwear === "hatted").length;
    const cDen = crowdHeads.filter((h) => h.headwear === "hatted" || h.headwear === "bareheaded").length;
    body.appendChild(el("p", {
      class: "rail-section-label",
      text: `Crowd heads (+${crowdHeads.length} verified · ${cDen ? `${cHat}/${cDen} hatted` : "torso-occluded crowd"})`,
    }));
    const cul = el("ul", { class: "rail-box-list" });
    crowdHeads.forEach((h) => {
      const hatCls = h.headwear === "hatted" ? "rail-tag-hat" : "";
      cul.appendChild(el("li", {
        class: "rail-box-item",
        onMouseenter: () => {
          if (!STATE.overlays.figures && !STATE.overlays.hats) {
            STATE.overlays.figures = true;
            STATE.overlays.hats = true;
            renderInspectorOverlays(fr);
          }
          const svg = document.getElementById("insp-box-svg");
          svg.classList.add("has-focus");
          svg.querySelectorAll(".det-group").forEach((g) => g.classList.toggle("is-focused", g.dataset.boxId === String(h.id)));
        },
        onMouseleave: () => {
          const svg = document.getElementById("insp-box-svg");
          svg.classList.remove("has-focus");
          svg.querySelectorAll(".det-group").forEach((g) => g.classList.remove("is-focused"));
        },
      }, [
        el("span", {}, [
          el("span", { class: "rail-box-num", text: `C${h.id - 100}` }),
          h.note || h.sex_age,
        ]),
        el("span", { class: "rail-box-tags" }, [
          el("span", { class: hatCls, text: h.headwear === "hatted" ? "hat" : h.headwear === "bareheaded" ? "bare" : "?" }),
        ]),
      ]));
    });
    body.appendChild(cul);
  }

  if (fr.notable_detail) {
    body.appendChild(el("p", { class: "rail-section-label", text: "Observation" }));
    body.appendChild(el("p", { class: "rail-detail", text: fr.notable_detail }));
  }

  // Whole-frame counts (including distant background & vehicles) kept cleanly separate below
  if (hasBoxes && fr.usable_outdoor_street) {
    body.appendChild(el("p", { class: "rail-section-label", text: "Whole-frame context (incl. background)" }));
    const wkv = el("dl", { class: "kv-list" });
    const hatDen = fr.men_hatted + fr.men_bareheaded;
    addKv(wkv, "All men hatted", hatDen ? `${fr.men_hatted} / ${hatDen} (${pct(fr.men_hatted / hatDen)})` : "—");
    addKv(wkv, "Direct gaze", fr.visible_faces ? `${fr.direct_camera_gaze} / ${fr.visible_faces} (${pct(fr.direct_camera_gaze / fr.visible_faces)})` : "—");
    addKv(wkv, "Pedestrians", `${fr.men_visible}M · ${fr.women_visible}W · ${fr.children_visible}C`);
    if (fr.season_dress) addKv(wkv, "Season dress", fr.season_dress.replaceAll("_", " "));
    addKv(wkv, "Vehicles", `${fr.automobiles} auto · ${fr.horse_vehicles} horse · ${fr.streetcars} tram`);
    body.appendChild(wkv);
  }

  const boxedSigns = SIGN_BOX_MAP[fr.frame_id]?.signs || [];
  if (boxedSigns.length) {
    body.appendChild(el("p", { class: "rail-section-label", text: `Street signs (${boxedSigns.length} · press S)` }));
    const ul = el("ul", { class: "rail-signs" });
    boxedSigns.forEach((sg) => {
      const li = el("li", {
        class: "is-boxed",
        onMouseenter: () => {
          if (!STATE.overlays.signs) {
            STATE.overlays.signs = true;
            renderInspectorOverlays(fr);
          }
          const svg = document.getElementById("insp-box-svg");
          svg.classList.add("has-focus");
          svg.querySelectorAll(".det-group").forEach((g) => g.classList.toggle("is-focused", g.dataset.signId === String(sg.sid)));
        },
        onMouseleave: () => {
          const svg = document.getElementById("insp-box-svg");
          svg.classList.remove("has-focus");
          svg.querySelectorAll(".det-group").forEach((g) => g.classList.remove("is-focused"));
        },
      }, [
        el("span", { class: "rail-sign-num", text: `S${sg.sid}` }),
        sg.text || "(unreadable)",
        el("span", { text: SIGN_CAT_NAMES[sg.cat] || sg.cat }),
      ]);
      ul.appendChild(li);
    });
    body.appendChild(ul);
  } else if (fr.readable_signs && fr.readable_signs.length) {
    body.appendChild(el("p", { class: "rail-section-label", text: `Background signage (${fr.readable_signs.length})` }));
    const ul = el("ul", { class: "rail-signs" });
    fr.readable_signs.forEach((sg) => {
      const sub = [sg.location, sg.confidence].filter(Boolean).join(" · ");
      ul.appendChild(el("li", {}, [sg.text, el("span", { text: sub })]));
    });
    body.appendChild(ul);
  }

  const nEven = film.frames.filter((x) => x.sampling !== "dense").length;
  document.getElementById("insp-counter").textContent = fr.sampling === "dense"
    ? `Extra frame ${fr.frame_num - 100} of ${film.frames.length - nEven} · ${Math.round(fr.timestamp_s)}s`
    : `Frame ${fr.frame_num} of ${nEven}`;
}

function initInspectorEvents() {
  document.getElementById("insp-close").addEventListener("click", () => closeInspector());
  document.getElementById("inspector-overlay").addEventListener("click", (e) => {
    if (e.target.id === "inspector-overlay") closeInspector();
  });
  document.getElementById("insp-prev-film").addEventListener("click", () => stepInspectorFilm(-1));
  document.getElementById("insp-next-film").addEventListener("click", () => stepInspectorFilm(1));
  document.getElementById("insp-prev-frame").addEventListener("click", () => stepInspectorFrame(-1));
  document.getElementById("insp-next-frame").addEventListener("click", () => stepInspectorFrame(1));

  document.getElementById("insp-clip-toggle").addEventListener("click", () => {
    STATE.inspectorClipMode = !STATE.inspectorClipMode;
    renderInspector();
  });
  document.getElementById("insp-zoom-toggle").addEventListener("click", () => {
    setInspectorZoom(!STATE.inspectorZoomed);
  });

  const vp = document.getElementById("insp-viewport");
  const wrap = document.getElementById("insp-media-wrap");
  const img = document.getElementById("insp-img");
  img.addEventListener("click", (e) => {
    if (!STATE.inspectorZoomed) {
      const r = wrap.getBoundingClientRect();
      const ox = ((e.clientX - r.left) / r.width) * 100;
      const oy = ((e.clientY - r.top) / r.height) * 100;
      wrap.style.transformOrigin = `${ox.toFixed(1)}% ${oy.toFixed(1)}%`;
      setInspectorZoom(true);
    } else {
      setInspectorZoom(false);
    }
  });
  vp.addEventListener("mousemove", (e) => {
    if (!STATE.inspectorZoomed) return;
    const r = vp.getBoundingClientRect();
    const ox = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const oy = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    wrap.style.transformOrigin = `${ox.toFixed(1)}% ${oy.toFixed(1)}%`;
  });

  // Overlay toggle buttons (Figures & Hats combine freely; Social & Motion switch color encoding cleanly)
  document.querySelectorAll("#insp-overlay-bar .ov-btn[data-ov]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.ov;
      const next = !STATE.overlays[k];
      if (k === "social" && next) STATE.overlays.motion = false;
      if (k === "motion" && next) STATE.overlays.social = false;
      STATE.overlays[k] = next;
      const film = FILM_MAP[STATE.inspectorFilmId];
      if (film) renderInspectorOverlays(film.frames[STATE.inspectorFrameIdx]);
    });
  });

  // Share deep-link button (copies exact film + frame + active overlay URL)
  const shareBtn = document.getElementById("insp-copy-link");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const film = FILM_MAP[STATE.inspectorFilmId];
      if (!film) return;
      const fnum = (film.frames[STATE.inspectorFrameIdx]?.frame_num) || (STATE.inspectorFrameIdx + 1);
      const activeOv = ["social", "motion", "hats", "figures", "signs"].find((k) => STATE.overlays[k]) || "";
      const fid = encodeURIComponent(film.film_id);
      history.replaceState(null, "", activeOv ? `#film/${fid}/${fnum}/${activeOv}` : `#film/${fid}/${fnum}`);
      const params = new URLSearchParams();
      if (fnum > 1 || activeOv) params.set("f", fnum);
      if (activeOv) params.set("ov", activeOv);
      const qs = params.toString();
      shareLink({
        url: `${location.origin}/film/${fid}${qs ? `?${qs}` : ""}`,
        title: `${film.title} (${film.city}, ${film.year})`,
      }, shareBtn, "Share");
    });
  }

  // +1.0s blink-comparator toggle
  const t1Btn = document.getElementById("insp-t1-toggle");
  if (t1Btn) {
    t1Btn.addEventListener("click", () => {
      const film = FILM_MAP[STATE.inspectorFilmId];
      if (!film) return;
      const fr = film.frames[STATE.inspectorFrameIdx];
      if (!BOX_MAP[fr.frame_id]?.t1_path) return;
      STATE.inspectorShowT1 = !STATE.inspectorShowT1;
      const imgEl = document.getElementById("insp-img");
      imgEl.src = STATE.inspectorShowT1 ? BOX_MAP[fr.frame_id].t1_path : fr.rel_path;
      renderInspectorOverlays(fr);
    });
  }
}

/* ==================== GLOBAL EVENTS & KEYBOARD ==================== */
function bindGlobalControls() {
  const toggle = document.getElementById("mobile-menu");
  const header = toggle.closest("header");
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target) || event.target.closest(".header-donate")) closeMobileMenu();
  });
  document.addEventListener("focusin", (event) => {
    if (!header.contains(event.target)) closeMobileMenu();
  });
  matchMedia("(max-width: 760px)").addEventListener("change", closeMobileMenu);
  // Studies dropdown
  const studiesBtn = document.getElementById("nav-studies-btn");
  const studies = document.getElementById("nav-studies");
  studiesBtn.addEventListener("click", () => {
    studiesBtn.setAttribute("aria-expanded", String(studiesBtn.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("click", (event) => { if (!studies.contains(event.target)) closeStudiesMenu(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && studiesBtn.getAttribute("aria-expanded") === "true") {
      closeStudiesMenu();
      studiesBtn.focus({ preventScroll: true });
    }
  });
  studies.addEventListener("focusout", (event) => { if (!studies.contains(event.relatedTarget)) closeStudiesMenu(); });
  // Collapse the tabs into the Menu dropdown whenever they do not fit on one line
  const inner = header.querySelector(".header-inner");
  const fitNav = () => {
    const was = header.classList.contains("is-collapsed");
    header.classList.remove("is-collapsed");
    const over = inner.scrollWidth > inner.clientWidth + 1;
    header.classList.toggle("is-collapsed", over);
    if (was && !over) closeMobileMenu();
  };
  new ResizeObserver(fitNav).observe(inner);
  document.fonts?.ready.then(fitNav);
  fitNav();
  // Top view tabs
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  document.querySelectorAll(".brand, .foot-mark").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      setView("findings");
    });
  });
  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A") e.preventDefault();
      setView(btn.dataset.goto);
      if (btn.dataset.archiveMode) setArchiveMode(btn.dataset.archiveMode);
    });
  });
  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (STATE.view !== "findings") setView("findings", false);
      const target = document.getElementById(link.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Chart mode switchers
  [
    ["#social-mode-controls", renderSocialChart],
    ["#children-mode-controls", renderChildrenChart],
    ["#hat-mode-controls", renderHatChart],
    ["#casual-mode-controls", renderCasualizationChart],
    ["#gaze-mode-controls", renderGazeChart],
  ].forEach(([sel, fn]) => {
    document.querySelectorAll(`${sel} .tab-link`).forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(`${sel} .tab-link`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        btn.scrollIntoView({ block: "nearest", inline: "nearest" });
        fn(btn.dataset.mode);
      });
    });
  });

  // Diptych clicks
  document.querySelectorAll("[data-open-film]").forEach((node) => {
    node.addEventListener("click", () => {
      const fIdx = node.dataset.openFrame !== undefined ? Number(node.dataset.openFrame) : null;
      openInspector(node.dataset.openFilm, fIdx);
    });
  });

  // Archive sub-modes
  document.querySelectorAll("#archive-mode-switch .mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setArchiveMode(btn.dataset.amode));
  });

  // Archive filters
  ["filter-era", "filter-region", "filter-camera", "filter-preset"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderArchive);
  });
  document.getElementById("filter-query").addEventListener("input", renderArchive);
  document.getElementById("filter-city").addEventListener("click", () => {
    STATE.archiveCity = null;
    renderArchive();
    document.getElementById("filter-query").focus({ preventScroll: true });
  });
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    STATE.archiveCity = null;
    document.getElementById("filter-era").value = "all";
    document.getElementById("filter-region").value = "all";
    document.getElementById("filter-camera").value = "all";
    document.getElementById("filter-preset").value = "all";
    document.getElementById("filter-query").value = "";
    renderArchive();
  });

  // Sortable corpus table headers
  document.querySelectorAll("#corpus-table th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (STATE.sortKey === key) STATE.sortDir *= -1;
      else {
        STATE.sortKey = key;
        STATE.sortDir = key === "year" || key === "title" || key === "city" || key === "country" ? 1 : -1;
      }
      renderArchive();
    });
  });

  // Random archival street time-jump (pre-2000 box-grounded reels)
  function openRandomStreet() {
    const pool = DATA.films.filter((f) => f.usable_frames > 0 && f.year <= 1999 && f.box_valid_figures > 0);
    const list = pool.length ? pool : DATA.films.filter((f) => f.usable_frames > 0);
    if (!list.length) return;
    let pick = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && pick.film_id === STATE.inspectorFilmId) {
      pick = list[(list.indexOf(pick) + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length];
    }
    const bestIdx = pick.frames.findIndex((fr) => fr.usable_outdoor_street && (fr.box_count || 0) > 0);
    STATE.overlays = { figures: true, hats: true, social: false, motion: false, signs: true };
    openInspector(pick.film_id, bestIdx >= 0 ? bestIdx : 0);
  }
  const randHeaderBtn = document.getElementById("random-street-btn");
  if (randHeaderBtn) randHeaderBtn.addEventListener("click", openRandomStreet);
  const randInspBtn = document.getElementById("insp-random-film");
  if (randInspBtn) randInspBtn.addEventListener("click", openRandomStreet);

  // Subtle reading-progress hairline along the header bottom
  const progFill = document.getElementById("scroll-progress-fill");
  const updateScrollProgress = () => {
    if (!progFill) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pctScroll = max > 40 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progFill.style.width = `${pctScroll.toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMobileMenu();
      toggle.focus();
      return;
    }
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    const plateLb = document.getElementById("plate-lightbox");
    if (plateLb && !plateLb.hidden) {
      if (e.key === "Escape") { closePlateLightbox(); return; }
      return;
    }

    if (STATE.inspectorFilmId) {
      if (e.key === "Escape") { closeInspector(); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepInspectorFrame(-1); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); stepInspectorFrame(1); return; }
      if (e.key === "[") { stepInspectorFilm(-1); return; }
      if (e.key === "]") { stepInspectorFilm(1); return; }
      if (e.key === "r" || e.key === "R") { openRandomStreet(); return; }
      if (e.key === "z" || e.key === "Z") { setInspectorZoom(!STATE.inspectorZoomed); return; }
      if (e.key === "t" || e.key === "T") {
        const t1Btn = document.getElementById("insp-t1-toggle");
        if (t1Btn && !t1Btn.hidden) t1Btn.click();
        return;
      }
      if (e.key === "b" || e.key === "B") {
        const anyOn = STATE.overlays.figures || STATE.overlays.hats;
        STATE.overlays.figures = !anyOn;
        STATE.overlays.hats = !anyOn;
        const film = FILM_MAP[STATE.inspectorFilmId];
        if (film) renderInspectorOverlays(film.frames[STATE.inspectorFrameIdx]);
        return;
      }
      if (e.key === "s" || e.key === "S") {
        STATE.overlays.signs = !STATE.overlays.signs;
        const film = FILM_MAP[STATE.inspectorFilmId];
        if (film) renderInspectorOverlays(film.frames[STATE.inspectorFrameIdx]);
        return;
      }
      if (e.key >= "1" && e.key <= "5") {
        STATE.inspectorClipMode = false;
        STATE.inspectorZoomed = false;
        STATE.inspectorFrameIdx = Number(e.key) - 1;
        renderInspector();
        return;
      }
      if (e.key === " " && FILM_MAP[STATE.inspectorFilmId]?.clip_rel) {
        e.preventDefault();
        STATE.inspectorClipMode = !STATE.inspectorClipMode;
        renderInspector();
      }
      return;
    }

    if (typing) return;

    if (e.key === "/") {
      e.preventDefault();
      setView("archive");
      document.getElementById("filter-query").focus();
      return;
    }
    if (e.key === "r" || e.key === "R") {
      openRandomStreet();
      return;
    }
    if ((e.key === "d" || e.key === "D") && !e.metaKey && !e.ctrlKey && !e.altKey) {
      toggleTheme();
      return;
    }
    if (e.key === "1") setView("findings");
    else if (e.key === "2") setView("archive");
    else if (e.key === "3") setView("wardrobe");
    else if (e.key === "4") setView("compare");
    else if (e.key === "5") setView("method");
    else if (e.key === "6") setView("about");
    else if (STATE.view === "compare" && TM_STATE.mode === "timemachine") {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepTimeMachine(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepTimeMachine(1); }
      else if (e.key === " ") { e.preventDefault(); document.getElementById("tm-autoplay-btn")?.click(); }
      else if (e.key === "b" || e.key === "B") { document.getElementById("tm-boxes-btn")?.click(); }
    }
    else if (e.key === " " && STATE.view === "compare") {
      e.preventDefault();
      document.getElementById("comp-play-both").click();
    }
  });

  window.addEventListener("hashchange", syncFromHash);
}

/* ==================== FINDINGS CONTENTS & LINKS ==================== */
// Builds the numbered list of findings from the page's own headings, numbers
// each finding, and gives each one a link that opens the page at that finding.
/* Paired stills on the findings page: play a few seconds of the same shot over
   the still. Each clip begins on the still itself, so the picture appears to
   start moving; it then loops through what came after and before.
   With a mouse this happens on hover or keyboard focus. On touch screens it
   happens while the still is well inside the viewport, unless the visitor has
   asked for reduced motion or data saving. Clips come from
   scripts/build_context_clips.py. */
function initContextClips() {
  const frames = document.querySelectorAll(".diptych-frame[data-clip]");
  if (!frames.length) return;
  const noHover = matchMedia("(hover: none)").matches;
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);

  const videoFor = (frame) => {
    let v = frame.querySelector("video");
    if (v) return v;
    v = el("video", { src: frame.dataset.clip, muted: "", loop: "", playsinline: "", preload: "auto", "aria-hidden": "true", tabindex: "-1" });
    v.muted = true;
    /* Reveal the clip only once it is actually moving, so the still never flashes to black. */
    v.addEventListener("playing", () => { if (frame.dataset.clipActive) frame.classList.add("is-playing"); });
    frame.appendChild(v);
    return v;
  };
  const start = (frame) => {
    if (frame.dataset.clipActive) return;
    frame.dataset.clipActive = "1";
    const v = videoFor(frame);
    try { v.currentTime = 0; } catch (e) {}
    v.play().catch(() => {});
  };
  const stop = (frame) => {
    delete frame.dataset.clipActive;
    frame.classList.remove("is-playing");
    const v = frame.querySelector("video");
    if (v) setTimeout(() => { if (!frame.dataset.clipActive) v.pause(); }, 320);
  };

  if (noHover) {
    if (quiet || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.intersectionRatio >= 0.7 ? start(e.target) : stop(e.target)));
    }, { threshold: [0, 0.7] });
    frames.forEach((frame) => io.observe(frame));
    return;
  }

  frames.forEach((frame) => {
    frame.addEventListener("mouseenter", () => start(frame));
    frame.addEventListener("mouseleave", () => stop(frame));
    frame.addEventListener("focus", () => start(frame));
    frame.addEventListener("blur", () => stop(frame));
  });
  /* Fetch each clip shortly before its still scrolls into view, so hover responds at once. */
  if (!quiet && "IntersectionObserver" in window) {
    const warm = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        videoFor(e.target);
        warm.unobserve(e.target);
      });
    }, { rootMargin: "400px" });
    frames.forEach((frame) => warm.observe(frame));
  }
}

function initFindingsContents() {
  const nav = document.getElementById("findings-contents");
  const blocks = [...document.querySelectorAll("#view-findings .finding-block")];
  if (!nav || !blocks.length) return;
  nav.innerHTML = "";
  const list = el("ol", { class: "findings-contents-list" });
  blocks.forEach((block, i) => {
    const num = String(i + 1).padStart(2, "0");
    const h2 = block.querySelector("h2");
    if (!h2) return;
    list.append(el("li", {}, [
      el("a", { href: `#findings/${block.id}`, onClick: (e) => { e.preventDefault(); goToFinding(block.id, true); } }, [
        el("span", { class: "fc-num", text: num }),
        el("span", { class: "fc-title", text: h2.textContent }),
      ]),
    ]));
    h2.before(el("div", { class: "finding-kicker" }, [
      el("span", { class: "finding-num", text: num }),
      el("button", { type: "button", class: "finding-link-btn", "aria-label": `Copy a link to finding ${num}`, text: "Copy link", onClick: (e) => copyFindingLink(block.id, e.currentTarget) }),
    ]));
  });
  nav.append(el("span", { class: "micro-label", text: `${blocks.length} findings` }), list);
}

function goToFinding(id, smooth) {
  const target = document.getElementById(id);
  if (!target) return;
  if (STATE.view !== "findings") setView("findings", false);
  history.replaceState(null, "", `#findings/${id}`);
  // On first load the browser restores its own scroll position and images are
  // still arriving, so wait for the page to finish loading before scrolling.
  if (document.readyState !== "complete") {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.addEventListener("load", () => setTimeout(() => target.scrollIntoView({ block: "start" }), 50), { once: true });
    return;
  }
  setTimeout(() => target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }), 0);
}

function copyFindingLink(id, btn) {
  history.replaceState(null, "", `#findings/${id}`);
  const title = document.getElementById(id)?.querySelector("h2")?.textContent || "Sidewalk Archive";
  shareLink({ url: `${location.origin}/findings/${encodeURIComponent(id)}`, title }, btn, "Copy link", "Link copied");
}

// Share links point at the static preview pages (/film/<id>, /findings/<id>)
// so link previews show that film's or finding's own card. On phones this
// opens the system share sheet; elsewhere it copies the link.
async function shareLink({ url, title }, btn, resetText, okText = "Copied!") {
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (err) {
      if (err?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    if (btn) btn.textContent = okText;
  } catch {
    window.prompt("Copy link:", url);
    return;
  }
  if (!btn) return;
  clearTimeout(btn._resetTimer);
  btn._resetTimer = setTimeout(() => { btn.textContent = resetText; }, 2000);
}

/* ==================== REUSABLE MARGINALIA & FOOTNOTE SYSTEM ==================== */
function buildCitationNodes(c, num, isFootnote = false) {
  const parts = [];
  if (!isFootnote) parts.push(el("span", { class: "margin-num", text: String(num) }));
  if (c.authors) parts.push(`${c.authors} `);
  if (c.title) parts.push(`${c.title} `);
  if (c.work) parts.push(el("cite", { text: c.work }), " ");
  if (c.pub) parts.push(c.pub);
  if (c.url) {
    parts.push(
      el("a", {
        class: "margin-ext",
        href: c.url,
        target: "_blank",
        rel: "noopener",
        text: `${c.linkLabel || "Link"} ↗`,
      })
    );
  }
  if (isFootnote) {
    parts.push(
      el("a", {
        class: "fn-back",
        href: `#fnref-${num}`,
        title: "Back to text",
        text: "↩",
        onClick: (e) => {
          e.preventDefault();
          const tgt = document.getElementById(`fnref-${num}`);
          if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "center" });
        },
      })
    );
  }
  return parts;
}

function initCitations() {
  const anchors = [...document.querySelectorAll("[data-cite]")];
  const fnList = document.getElementById("findings-footnotes-list");
  if (fnList) fnList.innerHTML = "";
  document.querySelectorAll(".margin-notes").forEach((m) => { m.innerHTML = ""; });

  let num = 0;
  anchors.forEach((anchor) => {
    const key = anchor.dataset.cite;
    const c = CITATIONS[key];
    if (!c) return;
    num += 1;
    const n = num;

    // Insert superscript reference immediately after the cited phrase
    const supLink = el("a", {
      href: `#fn-${n}`,
      "aria-label": `Footnote ${n}: ${c.authors} ${c.work || c.title}`,
      text: String(n),
      onClick: (e) => {
        e.preventDefault();
        if (window.innerWidth <= 1024) {
          const fnEl = document.getElementById(`fn-${n}`);
          if (fnEl) fnEl.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (marginEl) {
          marginEl.classList.add("is-highlighted");
          setTimeout(() => marginEl.classList.remove("is-highlighted"), 1400);
        }
      },
    });
    const sup = el("sup", { class: "cite-ref", id: `fnref-${n}` }, [supLink]);
    anchor.insertAdjacentElement("afterend", sup);

    // Populate right-margin sidenote for desktop
    const header = anchor.closest(".finding-header");
    const marginWrap = header ? header.querySelector(".margin-notes") : null;
    let marginEl = null;
    if (marginWrap) {
      marginEl = el("div", { class: "margin-note", "data-margin-num": String(n) }, buildCitationNodes(c, n, false));
      marginWrap.appendChild(marginEl);
    }

    // Cross-highlight between inline anchor/superscript and marginal note
    const setHi = (on) => {
      anchor.classList.toggle("is-highlighted", on);
      sup.classList.toggle("is-highlighted", on);
      if (marginEl) marginEl.classList.toggle("is-highlighted", on);
    };
    [anchor, sup, marginEl].filter(Boolean).forEach((node) => {
      node.addEventListener("mouseenter", () => setHi(true));
      node.addEventListener("mouseleave", () => setHi(false));
    });

    // Populate bottom Notes & References list for mobile / narrow viewports
    if (fnList) {
      fnList.appendChild(el("li", { id: `fn-${n}` }, buildCitationNodes(c, n, true)));
    }
  });
}

/* ==================== BOOT ==================== */
async function init() {
  const [resp, boxResp, wardResp, signsResp, cameosResp, occResp, colResp] = await Promise.all([
    fetch("data/dataset.json?v=33"),
    fetch("data/boxes_corpus.json?v=32").catch(() => null),
    fetch("data/wardrobe_catalog.json?v=32").catch(() => null),
    fetch("data/signs_boxes.json?v=33").catch(() => null),
    fetch("data/cameos.json?v=31").catch(() => null),
    fetch("data/occupations.json?v=1").catch(() => null),
    fetch("data/colors.json?v=1").catch(() => null),
  ]);
  DATA = await resp.json();
  // Dense frames (wave 14 dense pass) join the film's frames for viewing; frame-level measures skip them
  DATA.films.forEach((f) => { if (f.dense_frames) f.frames = f.frames.concat(f.dense_frames); });
  if (boxResp && boxResp.ok) {
    const bdata = await boxResp.json();
    (bdata.frames || []).forEach((fr) => { BOX_MAP[fr.frame_id] = fr; });
  }
  if (wardResp && wardResp.ok) {
    WARDROBE = await wardResp.json();
    (WARDROBE.items || []).forEach((it) => { WARDROBE_MAP[it.key] = it; });
    const navWC = document.getElementById("nav-wardrobe-count");
    const nCats = String(WARDROBE.n_catalog_items || WARDROBE.items.length);
    if (navWC) navWC.textContent = nCats;
    const kickerWC = document.getElementById("interlude-cat-count");
    if (kickerWC) kickerWC.textContent = nCats;
  }
  if (signsResp && signsResp.ok) {
    SIGNS_DATA = await signsResp.json();
    SIGN_BOX_MAP = SIGNS_DATA.by_frame || {};
  }
  if (cameosResp && cameosResp.ok) {
    CAMEOS = await cameosResp.json();
  }
  if (occResp && occResp.ok) OCC = await occResp.json();
  if (colResp && colResp.ok) COLORS = await colResp.json();
  DATA.films.forEach((f) => { FILM_MAP[f.film_id] = f; });
  computeAxisDomain();

  // Dynamic prose figures
  const socTot = document.getElementById("soc-ped-total");
  if (socTot && DATA.totals.box_valid_figures) socTot.textContent = DATA.totals.box_valid_figures.toLocaleString();
  document.getElementById("hat-men-total").textContent = DATA.totals.men_hat_coded.toLocaleString();
  document.getElementById("hat-rho").textContent = String(DATA.summary.hat_all.trend.spearman_rho);
  const preJfkEra = DATA.summary.hat_all.eras.find((e) => e.era === "1955–1960");
  if (preJfkEra && preJfkEra.rate !== null) document.getElementById("hat-prejfk").textContent = pct(preJfkEra.rate, 1);
  const noTargeted = DATA.summary.robustness?.hat_without_targeted;
  if (noTargeted) {
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText("hat-targeted-n", String(DATA.totals.hat_frames_targeted ?? noTargeted.n_hat_frames));
    setText("hat-no-targeted", eraPct(noTargeted.hat_all, "1955–1960", 1));
    setText("hat-with-targeted", eraPct(DATA.summary.hat_all, "1955–1960", 1));
    setText("hat-cross-with", String(DATA.summary.hat_crossover_year));
    setText("hat-cross-without", String(noTargeted.hat_crossover_year));
  }
  const hatBoxPost = DATA.summary.box_grounded?.regressions?.hat_post1954?.coefficients?.find((c) => c.term === "post1954");
  if (hatBoxPost) document.getElementById("hat-box-or").textContent = hatBoxPost.odds_ratio.toFixed(3);
  const casualTotal = DATA.summary.casualization?.formal_all?.eras?.reduce((acc, e) => acc + (e.total_den || 0), 0);
  if (casualTotal) document.getElementById("casual-ped-total").textContent = `${casualTotal.toLocaleString()} pedestrians`;
  document.getElementById("motor-veh-total").textContent = (DATA.totals.automobiles + DATA.totals.horse_vehicles + DATA.totals.streetcars).toLocaleString();
  const boxOpt = document.getElementById("has-boxes-option");
  if (boxOpt) boxOpt.textContent = `With verified figure boxes (${DATA.totals.box_films})`;

  document.getElementById("gaze-faces-total").textContent = DATA.totals.visible_faces.toLocaleString();
  document.getElementById("gaze-rho").textContent = String(DATA.summary.gaze_all.trend.spearman_rho);
  if (DATA.summary.gaze_all.eras[0]) document.getElementById("gaze-e1").textContent = pct(DATA.summary.gaze_all.eras[0].rate, 1);
  if (DATA.summary.gaze_all.eras[3]) document.getElementById("gaze-e4").textContent = pct(DATA.summary.gaze_all.eras[3].rate, 1);

  document.getElementById("motor-cross").textContent = String(Math.round(DATA.summary.motor_crossover_year));
  document.getElementById("motor-rho").textContent = String(DATA.summary.motor_all.trend.spearman_rho);
  document.getElementById("fem-rho").textContent = String(DATA.summary.female_all.trend.spearman_rho);
  fillWomenFigures();
  fillRoadwayFigures();
  document.getElementById("asl-rho").textContent = String(DATA.summary.asl.trend.spearman_rho);

  renderMasthead();
  renderSocialChart("solo");
  renderSocialSpecimens();
  renderSocialControls();
  renderChildrenChart("unaccompanied");
  renderChildrenControls();
  renderChildSpecimens();
  renderHatChart("all");
  renderHatSpecimens();
  renderCasualizationChart("formal-vs-casual");
  renderCasualizationControls();
  renderWardrobePreview();
  renderGazeChart("all");
  renderDistanceControl();
  initMotorChart();
  initRoadwayChart();
  renderStreetWorkFinding();
  renderColorFinding();
  renderWomenChart();
  renderAslChart();
  initFindingsContents();
  initContextClips();

  populateEraFilter();
  renderArchive();
  renderSigns();
  renderWardrobeCatalog();
  initWardrobeControls();
  initComparator();
  renderAudit();
  renderCameos();
  initCitations();
  initInspectorEvents();
  bindGlobalControls();
  syncFromHash();
}

init().catch((err) => {
  console.error("Failed to boot Sidewalk Archive:", err);
});
