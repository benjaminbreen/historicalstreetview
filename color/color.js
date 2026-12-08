/* Color: the colors people wore, from data/colors.json (built by scripts/build_colors.py).

   createColorPage fills the #view-color panel; drawPalette is also used by the
   summary on the Findings page. `api` supplies a function that opens a
   person's frame with their box highlighted. */

const SVG_NS = "http://www.w3.org/2000/svg";
const NEUTRAL = new Set(["black", "grey", "white"]);
const NAME_LABEL = { grey: "gray" };
const nameOf = (n) => NAME_LABEL[n] || n;
const pct = (v) => `${Math.round(v * 100)}%`;
const pText = (p) => (p < 0.001 ? "p < 0.001" : `p = ${p.toFixed(p < 0.1 ? 3 : 2)}`);
const fmt = (n) => n.toLocaleString("en-US");

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== null && v !== undefined && v !== false) node.setAttribute(k, String(v));
  }
  for (const ch of children) node.append(ch);
  return node;
}

function svg(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    const s = String(v);
    if ((k === "fill" || k === "stroke") && s.startsWith("var(")) node.style.setProperty(k, s);
    else node.setAttribute(k, s);
  }
  if (text !== null) node.textContent = text;
  return node;
}

/* One record per person, unpacked from the compact list */
function people(data) {
  if (data._people) return data._people;
  const F = data.fields;
  const ix = Object.fromEntries(F.map((f, i) => [f, i]));
  data._people = data.list.map((r, i) => {
    const [year, city, country] = data.film_meta[r[ix.film]];
    const rgb = `#${r[ix.rgb]}`;
    return {
      i, film: r[ix.film], fid: r[ix.fid], bid: r[ix.bid], rgb, raw: `#${r[ix.raw]}`, name: r[ix.name],
      colourful: !!r[ix.colourful], occasion: r[ix.occasion], sex: r[ix.sex], L: r[ix.L],
      year, city, country, hue: hueOf(rgb),
    };
  });
  return data._people;
}

function hueOf(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  if (mx === mn) return 0;
  const d = mx - mn;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h *= 60;
  return h < 0 ? h + 360 : h;
}

// neutrals from dark to light, then muted colors, then the clearly colored at the end of the row,
// each around the wheel starting at red
const rank = (p) => (p.colourful ? 2 : NEUTRAL.has(p.name) ? 0 : 1);
const order = (a, b) => {
  const ra = rank(a);
  const rb = rank(b);
  if (ra !== rb) return ra - rb;
  if (ra === 0) return a.L - b.L;
  return ((a.hue + 20) % 360) - ((b.hue + 20) % 360);
};

/* Hover card: the person's body crop with their swatch, as filmed and corrected */
let peek = null;
function showPeek(e, p) {
  if (!peek) {
    peek = el("div", { class: "work-peek color-peek", "aria-hidden": "true" }, [
      el("div", { class: "color-peek-img" }, [el("img", { alt: "" })]),
      el("div", { class: "work-peek-text" }),
    ]);
    document.body.append(peek);
    addEventListener("scroll", hidePeek, { passive: true });
  }
  const src = `media/wardrobe/body/${p.fid}_b${p.bid}.webp`;
  const img = peek.querySelector("img");
  if (img.getAttribute("src") !== src) img.src = src;
  const place = p.country && p.country !== p.city ? `${p.city}, ${p.country}` : p.city;
  peek.querySelector(".work-peek-text").replaceChildren(
    el("div", { class: "work-peek-year", text: `${p.year} · ${place}` }),
    el("div", { class: "color-peek-chips" }, [
      el("span", { class: "color-peek-chip", style: `background:${p.raw}` }),
      el("span", { class: "color-peek-arrow", text: "→" }),
      el("span", { class: "color-peek-chip", style: `background:${p.rgb}` }),
      el("span", { class: "work-peek-job", text: `${nameOf(p.name)}${p.colourful ? ", clearly colored" : ""}` }),
    ]),
    el("div", { class: "work-peek-note", text: "Upper-body clothing as filmed, then after the film's correction." }),
  );
  peek.hidden = false;
  const r = peek.getBoundingClientRect();
  const pad = 16;
  let x = e.clientX + pad;
  let y = e.clientY + pad;
  if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
  if (y + r.height > innerHeight - 8) y = Math.max(8, innerHeight - r.height - 8);
  peek.style.transform = `translate(${Math.max(8, x)}px, ${y}px)`;
}
function hidePeek() { if (peek) peek.hidden = true; }

/* ---------- The palette: one swatch per person, one row per period ---------- */
export function drawPalette(container, data, api, { compact = false } = {}) {
  container.innerHTML = "";
  container.classList.toggle("is-compact", compact);
  const all = people(data);
  data.eras.forEach((e) => {
    const list = all.filter((p) => p.year >= e.start && p.year <= e.end).sort(order);
    const row = el("div", { class: "color-row" });
    row.append(el("div", { class: "color-row-head" }, [
      el("span", { class: "color-row-era", text: e.era }),
      el("span", { class: "color-row-share", text: `${pct(e.all.share)} colored` }),
      compact ? "" : el("span", { class: "color-row-n", text: `${fmt(e.all.n)} people, ${e.all.films} films` }),
    ]));
    const grid = el("div", { class: "color-swatches" });
    let marked = false;
    list.forEach((p) => {
      if (p.colourful && !marked) { grid.append(el("span", { class: "color-swatch-gap", "aria-hidden": "true" })); marked = true; }
      const s = el("button", { type: "button", class: `color-swatch${p.colourful ? " is-colourful" : ""}`, "data-i": p.i,
        "aria-label": `${nameOf(p.name)}, ${p.city}, ${p.year}. Open the frame` });
      s.style.setProperty("--c", p.rgb);
      s.style.setProperty("--raw", p.raw);
      grid.append(s);
    });
    row.append(grid);
    container.append(row);
  });
  const touch = matchMedia("(hover: none)").matches;
  const pick = (e) => { const t = e.target.closest(".color-swatch"); return t ? all[+t.dataset.i] : null; };
  if (!touch) {
    container.addEventListener("mouseover", (e) => { const p = pick(e); if (p) showPeek(e, p); });
    container.addEventListener("mousemove", (e) => { const p = pick(e); if (p) showPeek(e, p); else hidePeek(); });
    container.addEventListener("mouseleave", hidePeek);
  }
  container.addEventListener("click", (e) => { const p = pick(e); if (p) { hidePeek(); api.openFrame(p); } });
}

/* ---------- Share in clearly colored clothing, by period ---------- */
function drawShare(container, data, mode) {
  container.innerHTML = "";
  const W = 924;
  const H = 320;
  const M = { top: 20, right: 190, bottom: 36, left: 46 };
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const n = data.eras.length;
  const x = (i) => M.left + (i + 0.5) * (iw / n);
  const series = mode === "sex"
    ? [
      { key: "women", label: "Women and girls", color: "var(--c-red)" },
      { key: "men", label: "Men and boys", color: "var(--c-usa)" },
    ]
    : [
      { key: "all", label: "After correction", color: "var(--teal)" },
      { key: "raw", label: "As filmed, uncorrected", color: "var(--ink-3)", dash: "5 4" },
    ];
  const top = 0.4;
  const y = (v) => M.top + (1 - Math.min(v, top) / top) * ih;
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Share of people in clearly colored clothing by period, with 95% bands" });
  container.append(root);
  for (let v = 0; v <= top + 1e-9; v += 0.1) {
    root.append(svg("line", { x1: M.left, x2: M.left + iw, y1: y(v), y2: y(v), stroke: "var(--c-grid)" }));
    root.append(svg("text", { x: M.left - 10, y: y(v) + 3.5, "text-anchor": "end", class: "work-axis-text" }, pct(v)));
  }
  data.eras.forEach((e, i) => {
    root.append(svg("text", { x: x(i), y: M.top + ih + 22, "text-anchor": "middle", class: "work-axis-text" }, e.era.replace("–", "–​")));
  });
  // end-of-line labels, pushed apart when the lines finish close together
  const ends = series.map((s) => {
    const pts = data.eras.map((e) => e[s.key]).filter(Boolean);
    return y(pts[pts.length - 1].share);
  });
  if (ends.length === 2 && Math.abs(ends[0] - ends[1]) < 15) {
    const mid = (ends[0] + ends[1]) / 2;
    const up = ends[0] <= ends[1] ? 0 : 1;
    ends[up] = mid - 7.5;
    ends[1 - up] = mid + 7.5;
  }
  series.forEach((s, si) => {
    const pts = data.eras.map((e, i) => ({ e, i, v: e[s.key] })).filter((p) => p.v);
    if (!s.dash) {
      const upper = pts.map((p) => `${x(p.i)},${y(p.v.hi)}`);
      const lower = pts.slice().reverse().map((p) => `${x(p.i)},${y(p.v.lo)}`);
      root.append(svg("polygon", { points: [...upper, ...lower].join(" "), fill: s.color, "fill-opacity": 0.1 }));
    }
    root.append(svg("polyline", { points: pts.map((p) => `${x(p.i)},${y(p.v.share)}`).join(" "), fill: "none", stroke: s.color, "stroke-width": 2.4, "stroke-dasharray": s.dash || "", "stroke-linejoin": "round" }));
    pts.forEach((p) => {
      const dot = svg("circle", { cx: x(p.i), cy: y(p.v.share), r: 4, fill: s.dash ? "var(--paper)" : s.color, stroke: s.color, "stroke-width": 1.6 });
      dot.append(svg("title", {}, `${s.label}, ${p.e.era}: ${pct(p.v.share)} (95% interval ${pct(p.v.lo)}–${pct(p.v.hi)}); ${p.v.k} of ${fmt(p.v.n)} people in ${p.v.films} films`));
      root.append(dot);
    });
    const last = pts[pts.length - 1];
    root.append(svg("text", { x: x(last.i) + 14, y: ends[si] + 4, class: "work-line-label", fill: s.color }, s.label));
  });
}

/* ---------- Color names: one 100% bar per period ---------- */
const NAME_ORDER = ["black", "grey", "white", "brown", "red", "pink", "orange", "yellow", "green", "blue", "purple"];
function drawNames(container, data) {
  container.innerHTML = "";
  data.eras.forEach((e) => {
    const bar = el("div", { class: "color-names-bar", role: "img",
      "aria-label": `${e.era}: ${NAME_ORDER.filter((k) => e.names[k]).map((k) => `${nameOf(k)} ${pct(e.names[k])}`).join(", ")}` });
    NAME_ORDER.forEach((k) => {
      const v = e.names[k];
      if (!v) return;
      const seg = el("span", { class: "color-names-seg", "data-k": k, title: `${nameOf(k)}: ${pct(v)}` });
      seg.style.width = `${v * 100}%`;
      seg.style.background = data.name_rgb[k];
      if (v >= 0.07) seg.append(el("span", { class: `color-names-pct${["white", "yellow", "pink"].includes(k) ? " is-dark" : ""}`, text: pct(v) }));
      bar.append(seg);
    });
    container.append(el("div", { class: "color-names-row" }, [el("span", { class: "color-names-era", text: e.era }), bar]));
  });
  const key = el("div", { class: "color-names-key" });
  NAME_ORDER.forEach((k) => key.append(el("span", { class: "color-names-key-item" }, [
    el("span", { class: "color-names-dot", "data-k": k, style: `background:${data.name_rgb[k]}` }), nameOf(k),
  ])));
  container.append(key);
}

/* ---------- Before and after: a slider over one frame ---------- */
function drawSlider(container, thumbs, caption, data, api) {
  const stage = el("div", { class: "color-compare" });
  const before = el("img", { class: "color-compare-img", alt: "" });
  const after = el("img", { class: "color-compare-img color-compare-after", alt: "" });
  const handle = el("div", { class: "color-compare-handle", "aria-hidden": "true" });
  const range = el("input", { type: "range", min: 0, max: 100, value: 50, class: "color-compare-range", "aria-label": "Slide between the frame as filmed and as corrected" });
  stage.append(before, after, handle,
    el("span", { class: "color-compare-tag is-left", text: "As filmed" }),
    el("span", { class: "color-compare-tag is-right", text: "Corrected" }), range);
  container.append(stage);
  const setPos = (v) => {
    stage.style.setProperty("--pos", `${v}%`);
  };
  range.addEventListener("input", () => setPos(range.value));
  before.addEventListener("load", () => { if (before.naturalWidth) stage.style.aspectRatio = `${before.naturalWidth} / ${before.naturalHeight}`; });
  setPos(50);
  let current = null;
  const choose = (p) => {
    current = p;
    before.src = p.raw;
    after.src = p.corrected;
    before.alt = `${p.title}, as filmed`;
    after.alt = `${p.title}, corrected`;
    thumbs.querySelectorAll("button").forEach((b) => { const on = b.dataset.fid === p.fid; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
    caption.replaceChildren(
      `${p.title}. `,
      el("button", { type: "button", class: "text-action color-open", text: "Open this frame", onClick: () => api.openFrame({ film: p.film, fid: p.fid, bid: null }) }),
      ".",
    );
  };
  data.pairs.forEach((p) => {
    const b = el("button", { type: "button", class: "color-thumb", "data-fid": p.fid, "aria-pressed": "false" }, [
      el("img", { src: p.raw, alt: "", loading: "lazy" }),
      el("span", { class: "color-thumb-l", text: `${p.city} ${p.year}` }),
    ]);
    b.addEventListener("click", () => choose(p));
    thumbs.append(b);
  });
  choose(data.pairs[0]);
  return () => current;
}

/* ---------- Fade test ---------- */
function drawFade(container, data) {
  container.innerHTML = "";
  const top = 0.3;
  const bar = (v, cls, label) => {
    const b = el("div", { class: `color-fade-bar ${cls}` }, [el("span", { class: "color-fade-fill" }), el("span", { class: "color-fade-v", text: pct(v) })]);
    b.querySelector(".color-fade-fill").style.width = `${(Math.min(v, top) / top) * 100}%`;
    b.setAttribute("title", `${label}: ${pct(v)}`);
    return b;
  };
  const head = el("div", { class: "color-fade-row color-fade-head" }, [
    el("span", { text: "Simulated fade" }),
    el("span", { text: "True share" }),
    el("span", { text: "Measured on color alone" }),
    el("span", { text: "Measured against the street" }),
  ]);
  container.append(head);
  data.fade.forEach((f) => {
    const name = f.name.replace(/\s*\(.*\)/, "");
    const note = (f.name.match(/\((.*)\)/) || [])[1] || "";
    container.append(el("div", { class: "color-fade-row" }, [
      el("span", { class: "color-fade-name" }, [el("strong", { text: name[0].toUpperCase() + name.slice(1) }), el("br"), el("span", { class: "color-fade-note", text: note })]),
      bar(f.original, "is-true", "True share"),
      bar(f.abs, "is-abs", "Measured on color alone"),
      bar(f.rel, "is-rel", "Measured against the street"),
    ]));
  });
}

/* ---------- A film the method gets wrong: frames with each person's swatches ---------- */
function drawExample(container, data, api, filmId) {
  container.innerHTML = "";
  const list = people(data).filter((p) => p.film === filmId);
  const only = container.dataset.frames ? container.dataset.frames.split(",") : null;
  const frames = [...new Set(list.map((p) => p.fid))].filter((f) => !only || only.includes(f));
  frames.forEach((fid) => {
    const ps = list.filter((p) => p.fid === fid);
    const img = el("button", { type: "button", class: "color-example-frame", "aria-label": "Open this frame" }, [
      el("img", { src: `media/frames/${fid}.webp`, alt: "", loading: "lazy" }),
    ]);
    img.addEventListener("click", () => api.openFrame({ film: filmId, fid, bid: null }));
    const rows = ps.map((p) => el("div", { class: "color-example-person" }, [
      el("span", { class: "color-peek-chip", style: `background:${p.raw}` }),
      el("span", { class: "color-peek-arrow", text: "→" }),
      el("span", { class: "color-peek-chip", style: `background:${p.rgb}` }),
      el("span", { class: "color-example-name", text: `${nameOf(p.name)}${p.colourful ? ", counted as colored" : ""}` }),
    ]));
    container.append(el("figure", { class: "color-example-item" }, [img, el("div", { class: "color-example-people" }, rows)]));
  });
}

/* ---------- Page ---------- */
export function createColorPage(panel, data, api) {
  const q = (s) => panel.querySelector(s);
  const set = (sel, v) => panel.querySelectorAll(sel).forEach((n) => { n.textContent = v; });
  const T = data.tests;
  set("[data-c=people]", fmt(data.people));
  set("[data-c=films]", fmt(data.films));
  set("[data-c=colour-films]", fmt(data.colour_films));
  set("[data-c=early]", pct(T.all.early));
  set("[data-c=late]", pct(T.all.late));
  set("[data-c=early-one-in]", String(Math.round(1 / T.all.early)));
  set("[data-c=late-one-in]", String(Math.round(1 / T.all.late)));
  set("[data-c=ratio]", T.all.ratio.toFixed(1));
  set("[data-c=ratio-ci]", `${T.all.lo.toFixed(1)}–${T.all.hi.toFixed(1)}`);
  set("[data-c=p]", pText(T.all.p));
  set("[data-c=ord-early]", pct(T.ordinary.early));
  set("[data-c=ord-late]", pct(T.ordinary.late));
  set("[data-c=ord-p]", pText(T.ordinary.p));
  set("[data-c=raw-early]", pct(T.raw.early));
  set("[data-c=raw-late]", pct(T.raw.late));
  set("[data-c=raw-ratio]", T.raw.ratio.toFixed(0));
  set("[data-c=women-late]", pct(T.women.late));
  set("[data-c=men-late]", pct(T.men.late));
  set("[data-c=women-early]", pct(T.women.early));
  set("[data-c=men-early]", pct(T.men.early));
  set("[data-c=cast-raw]", data.cast_median.raw.toFixed(1));
  set("[data-c=cast-bal]", data.cast_median.bal.toFixed(1));
  set("[data-c=T]", data.T.toFixed(2));
  const blackShare = (e) => e.names.black || 0;
  const first = data.eras[0];
  set("[data-c=black-first]", pct(blackShare(first)));
  const lateEras = data.eras.filter((e) => e.start >= 1980);
  set("[data-c=black-late-min]", pct(Math.min(...lateEras.map(blackShare))));
  set("[data-c=black-late-max]", pct(Math.max(...lateEras.map(blackShare))));
  const nb = (e) => 1 - (e.names.black || 0) - (e.names.grey || 0) - (e.names.white || 0);
  set("[data-c=chromatic-first]", pct(nb(first)));
  set("[data-c=fade-name-lo]", pct(Math.min(...data.fade.map((f) => f.name_faded))));
  set("[data-c=fade-name-hi]", pct(Math.max(...data.fade.map((f) => f.name_faded))));
  set("[data-c=fade-name-c-lo]", pct(Math.min(...data.fade.map((f) => f.name_corrected))));
  set("[data-c=fade-name-c-hi]", pct(Math.max(...data.fade.map((f) => f.name_corrected))));
  set("[data-c=fade-abs-lo]", pct(Math.min(...data.fade.map((f) => f.abs))));
  set("[data-c=fade-abs-hi]", pct(Math.max(...data.fade.map((f) => f.abs))));
  set("[data-c=fade-agree]", pct(Math.min(...data.fade.map((f) => f.agree))));

  const palette = q("#color-palette");
  drawPalette(palette, data, api);
  const modeBtns = panel.querySelectorAll("#color-palette-mode .tab-link");
  modeBtns.forEach((b) => b.addEventListener("click", () => {
    modeBtns.forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    palette.classList.toggle("show-raw", b.dataset.mode === "raw");
  }));

  const share = q("#color-share");
  const shareTabs = panel.querySelectorAll("#color-share-tabs .tab-link");
  const chooseShare = (mode) => {
    shareTabs.forEach((t) => { t.classList.toggle("active", t.dataset.mode === mode); t.setAttribute("aria-pressed", String(t.dataset.mode === mode)); });
    drawShare(share, data, mode);
  };
  shareTabs.forEach((t) => t.addEventListener("click", () => chooseShare(t.dataset.mode)));
  chooseShare("all");

  drawSlider(q("#color-compare"), q("#color-thumbs"), q("#color-compare-caption"), data, api);
  drawFade(q("#color-fade"), data);
  drawNames(q("#color-names"), data);
  const ex = q("#color-example");
  if (ex) drawExample(ex, data, api, ex.dataset.film);
  return { refresh() {} };
}
