/* Street Work: who was at work on the street, from data/occupations.json
   (built by scripts/build_occupations.py).

   createWorkPage fills the #view-work panel; drawPortraitTimeline is also used
   by the summary on the Findings page. `api` supplies the app's tooltip and a
   function that opens a worker's frame with their box highlighted. */

const SVG_NS = "http://www.w3.org/2000/svg";
const X0 = 1886;
const X1 = 2026;
const TRADE_COLOR = {
  carrying: "var(--c-red)",
  driving: "var(--c-gold)",
  selling: "var(--teal)",
  order: "var(--c-usa)",
  trades: "var(--c-europe)",
  performing: "var(--c-else)",
  other: "var(--ink-3)",
};

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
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

const fmt = (n) => n.toLocaleString("en-US");
const per = (r) => (r >= 10 ? r.toFixed(0) : r.toFixed(1));
const pText = (p) => (p < 0.001 ? "p < 0.001" : `p = ${p.toFixed(p < 0.1 ? 3 : 2)}`);
// change after 1960 as a signed percentage, from a ratio of rates
const chg = (r) => { const v = Math.round((r - 1) * 100); return `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("en-US")}%`; };

function workerLines(w, labels) {
  const place = w.country && w.country !== w.city ? `${w.city}, ${w.country}` : w.city;
  const lines = [`${labels[w.occ] || w.occ} · ${place}`];
  if (w.evidence) lines.push(`Coder's note: ${w.evidence}`);
  if (w.occasion && w.occasion !== "ordinary" && w.occasion !== "unclear") lines.push(`Filmed at a ${w.occasion.replaceAll("_", " ").replace(" or ", "/")}`);
  return lines;
}

/* Hover card: the portrait at full size with its trade, place and year */
let peek = null;
function showPeek(e, w, data) {
  if (!peek) {
    peek = el("div", { class: "work-peek", "aria-hidden": "true" }, [el("img", { alt: "" }), el("div", { class: "work-peek-text" })]);
    document.body.append(peek);
    addEventListener("scroll", hidePeek, { passive: true });
  }
  const img = peek.querySelector("img");
  if (img.getAttribute("src") !== w.img) img.src = w.img;
  const [first, ...rest] = workerLines(w, data.labels);
  peek.querySelector(".work-peek-text").replaceChildren(
    el("div", { class: "work-peek-year", text: String(w.year) }),
    el("div", { class: "work-peek-job", text: first }),
    ...rest.map((t) => el("div", { class: "work-peek-note", text: t })),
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

function bindWorker(node, w, data, api) {
  const touch = matchMedia("(hover: none)").matches;
  if (!touch) {
    node.addEventListener("mouseenter", (e) => showPeek(e, w, data));
    node.addEventListener("mousemove", (e) => showPeek(e, w, data));
    node.addEventListener("mouseleave", hidePeek);
  }
  node.addEventListener("click", () => { hidePeek(); api.openFrame(w); });
  node.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); api.openFrame(w); }
  });
}

/* ---------- Portrait timeline: carriers above the axis, sellers below ---------- */
export function drawPortraitTimeline(container, data, api, { rows = ["carrying", "selling"] } = {}) {
  container.innerHTML = "";
  const BIN = 4;
  const W = 924;
  const M = { left: 18, right: 18 };
  const iw = W - M.left - M.right;
  const binW = (iw * BIN) / (X1 - X0);
  const per2 = 2;
  const tw = (binW - 2) / per2;
  const th = tw * (4 / 3);
  const xOf = (yr) => M.left + ((yr - X0) / (X1 - X0)) * iw;
  const stacks = rows.map((g) => {
    const bins = new Map();
    data.workers.filter((w) => w.trade === g).forEach((w) => {
      const b = Math.floor((w.year - X0) / BIN);
      if (!bins.has(b)) bins.set(b, []);
      bins.get(b).push(w);
    });
    const maxN = Math.max(1, ...[...bins.values()].map((v) => v.length));
    return { g, bins, h: Math.ceil(maxN / per2) * (th + 1) };
  });
  const axisGap = 34;
  const labelH = 26;
  const H = labelH + stacks[0].h + axisGap + (stacks[1] ? stacks[1].h + labelH : 0) + 6;
  const axisY = labelH + stacks[0].h + axisGap / 2;
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, class: "work-timeline-svg", role: "img",
    "aria-label": "One portrait for every worker found: people carrying or hauling goods above the year axis, people selling below. The upper row empties after 1960." });
  container.append(root);

  // shading after 1960 and the axis
  root.append(svg("rect", { x: xOf(1960), y: 0, width: xOf(X1) - xOf(1960), height: H, fill: "var(--paper-subtle)" }));
  root.append(svg("line", { x1: xOf(1960), x2: xOf(1960), y1: 0, y2: H, stroke: "var(--hairline-strong)", "stroke-dasharray": "3 4" }));
  root.append(svg("line", { x1: M.left, x2: W - M.right, y1: axisY, y2: axisY, stroke: "var(--hairline-strong)" }));
  [1890, 1910, 1930, 1950, 1970, 1990, 2010].forEach((yr) => {
    root.append(svg("line", { x1: xOf(yr), x2: xOf(yr), y1: axisY - 3, y2: axisY + 3, stroke: "var(--hairline-strong)" }));
    root.append(svg("text", { x: xOf(yr), y: axisY + 4, "dy": "0.35em", "text-anchor": "middle", class: "work-axis-text", "paint-order": "stroke" }, String(yr)));
  });

  const groupLabel = Object.fromEntries(data.groups.map((g) => [g.key, g.label]));
  stacks.forEach((st, i) => {
    const up = i === 0;
    const n = data.workers.filter((w) => w.trade === st.g).length;
    const ly = up ? 16 : H - 8;
    root.append(svg("text", { x: M.left, y: ly, class: "work-row-label", fill: TRADE_COLOR[st.g] }, `${groupLabel[st.g]} · ${n} people`));
    st.bins.forEach((list, b) => {
      list.sort((a, c) => a.year - c.year);
      const bx = xOf(X0 + b * BIN) + 1;
      list.forEach((w, j) => {
        const col = j % per2;
        const row = Math.floor(j / per2);
        const x = bx + col * tw;
        const y = up ? axisY - axisGap / 2 - (row + 1) * (th + 1) : axisY + axisGap / 2 + row * (th + 1) + 1;
        const g = svg("g", { class: "work-tile", tabindex: 0, role: "button", "aria-label": `${data.labels[w.occ]}, ${w.city}, ${w.year}` });
        g.append(svg("image", { href: w.img, x, y, width: tw - 1, height: th, preserveAspectRatio: "xMidYMid slice" }));
        g.append(svg("rect", { x, y, width: tw - 1, height: th, class: "work-tile-edge" }));
        bindWorker(g, w, data, api);
        root.append(g);
      });
    });
  });
  root.append(svg("text", { x: xOf(1960) + 6, y: 14, class: "work-axis-note" }, "1960 →"));
  return root;
}

/* ---------- Dumbbell: before and after 1960, every kind of work ---------- */
function drawDumbbell(container, data) {
  container.innerHTML = "";
  const rows = data.groups.map((g) => ({ ...g, t: data.tests[`group_${g.key}`] }));
  const rowH = 38;
  const W = 924;
  const M = { top: 34, right: 210, bottom: 46, left: 210 };
  const H = M.top + rows.length * rowH + M.bottom;
  const xMax = 35;
  const x = (v) => M.left + (Math.min(v, xMax) / xMax) * (W - M.left - M.right);
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, class: "work-dumbbell-svg", role: "img",
    "aria-label": "Workers per 1,000 people on ordinary streets, before and after 1960, for seven kinds of street work. Only carrying and hauling falls clearly." });
  container.append(root);
  [0, 10, 20, 30].forEach((v) => {
    root.append(svg("line", { x1: x(v), x2: x(v), y1: M.top - 10, y2: H - M.bottom + 4, stroke: "var(--c-grid)" }));
    root.append(svg("text", { x: x(v), y: H - M.bottom + 18, "text-anchor": "middle", class: "work-axis-text" }, String(v)));
  });
  root.append(svg("text", { x: x(0), y: H - 4, class: "work-axis-text" }, "Workers per 1,000 people on ordinary streets"));
  root.append(svg("text", { x: W - M.right + 18, y: M.top - 16, class: "work-col-head" }, "Change after 1960 (95% interval)"));
  // key
  root.append(svg("circle", { cx: M.left + 4, cy: M.top - 20, r: 5, fill: "var(--paper)", stroke: "var(--ink-2)", "stroke-width": 1.6 }));
  root.append(svg("text", { x: M.left + 14, y: M.top - 16, class: "work-key" }, "1888–1959"));
  root.append(svg("circle", { cx: M.left + 92, cy: M.top - 20, r: 5, fill: "var(--ink)" }));
  root.append(svg("text", { x: M.left + 102, y: M.top - 16, class: "work-key" }, "1960–2024"));
  rows.forEach((r, i) => {
    const y = M.top + i * rowH + rowH / 2;
    const strong = r.t.p < 0.05;
    const c = TRADE_COLOR[r.key];
    root.append(svg("text", { x: M.left - 18, y: y + 4, "text-anchor": "end", class: `work-row-name${strong ? " is-strong" : ""}` }, r.label));
    root.append(svg("line", { x1: x(r.t.before), x2: x(r.t.after), y1: y, y2: y, stroke: c, "stroke-width": strong ? 3 : 1.6, "stroke-opacity": strong ? 1 : 0.55 }));
    root.append(svg("circle", { cx: x(r.t.before), cy: y, r: 5.5, fill: "var(--paper)", stroke: c, "stroke-width": 1.8 }));
    root.append(svg("circle", { cx: x(r.t.after), cy: y, r: 5.5, fill: c }));
    const ratio = r.t.ratio;
    const txt = `${ratio >= 1 ? "×" : ""}${ratio.toFixed(2)}${ratio >= 1 ? "" : "×"}  (${r.t.lo.toFixed(2)}–${r.t.hi.toFixed(2)}), ${pText(r.t.p)}`;
    root.append(svg("text", { x: W - M.right + 18, y: y + 4, class: `work-ratio${strong ? " is-strong" : ""}` }, chg(ratio)));
    root.append(svg("text", { x: W - M.right + 66, y: y + 4, class: "work-ratio-ci" }, r.t.hi > 3 ? `${chg(r.t.lo)} to ${chg(r.t.hi)}` : `${chg(r.t.lo)} to ${chg(r.t.hi)}, ${pText(r.t.p)}`));
    root.append(svg("title", {}, `${r.label}: ${per(r.t.before)} per 1,000 before 1960, ${per(r.t.after)} after. ${txt}`));
  });
}

/* ---------- Era line chart with confidence bands ---------- */
function drawEraChart(container, data, mode) {
  container.innerHTML = "";
  const W = 924;
  const H = 300;
  const M = { top: 20, right: 150, bottom: 34, left: 46 };
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const series = mode === "region"
    ? [
      { key: "carrying_intl", label: "Carrying, outside the U.S.", color: "var(--c-red)" },
      { key: "carrying_us", label: "Carrying, U.S. films", color: "var(--c-red)", dash: "5 4" },
    ]
    : [
      { key: "carrying", label: "Carrying and hauling", color: "var(--c-red)" },
      { key: "selling", label: "Selling and serving", color: "var(--teal)" },
    ];
  const get = (e, key) => (key.includes("_") ? e[key] : e.ordinary[key]);
  const yMax = Math.max(40, ...data.eras.flatMap((e) => series.map((s) => get(e, s.key)?.hi || 0)));
  const ytop = Math.ceil(yMax / 10) * 10;
  const x = (yr) => M.left + ((yr - X0) / (X1 - X0)) * iw;
  const y = (v) => M.top + (1 - v / ytop) * ih;
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Workers per 1,000 people on ordinary streets by period, with 95% confidence bands" });
  container.append(root);
  for (let v = 0; v <= ytop; v += 10) {
    root.append(svg("line", { x1: M.left, x2: M.left + iw, y1: y(v), y2: y(v), stroke: "var(--c-grid)" }));
    root.append(svg("text", { x: M.left - 10, y: y(v) + 3.5, "text-anchor": "end", class: "work-axis-text" }, String(v)));
  }
  data.eras.forEach((e) => {
    root.append(svg("line", { x1: x(e.start), x2: x(e.start), y1: M.top + ih, y2: M.top + ih + 4, stroke: "var(--c-tick)" }));
    root.append(svg("text", { x: x(e.mid), y: M.top + ih + 20, "text-anchor": "middle", class: "work-axis-text" }, e.era));
  });
  series.forEach((s) => {
    const pts = data.eras.map((e) => ({ e, v: get(e, s.key) })).filter((p) => p.v);
    const upper = pts.map((p) => `${x(p.e.mid)},${y(p.v.hi)}`);
    const lower = pts.slice().reverse().map((p) => `${x(p.e.mid)},${y(p.v.lo)}`);
    if (!s.dash) root.append(svg("polygon", { points: [...upper, ...lower].join(" "), fill: s.color, "fill-opacity": 0.1 }));
    root.append(svg("polyline", { points: pts.map((p) => `${x(p.e.mid)},${y(p.v.rate)}`).join(" "), fill: "none", stroke: s.color, "stroke-width": 2.4, "stroke-dasharray": s.dash || "", "stroke-linejoin": "round" }));
    pts.forEach((p) => {
      const dot = svg("circle", { cx: x(p.e.mid), cy: y(p.v.rate), r: 4, fill: s.dash ? "var(--paper)" : s.color, stroke: s.color, "stroke-width": 1.6 });
      dot.append(svg("title", {}, `${s.label}, ${p.e.era}: ${per(p.v.rate)} per 1,000 (95% CI ${per(p.v.lo)}–${per(p.v.hi)}); ${p.v.k} of ${fmt(p.v.n)} people in ${p.v.films} films`));
      root.append(dot);
    });
    const last = pts[pts.length - 1];
    root.append(svg("text", { x: x(last.e.mid) + 12, y: y(last.v.rate) + 4, class: "work-line-label", fill: s.color }, s.label));
  });
}

/* ---------- The wall: everyone at work ---------- */
function drawWall(container, countEl, data, api, state) {
  container.innerHTML = "";
  const eras = data.eras.map((e) => ({ ...e, list: [] }));
  const shown = data.workers.filter((w) => (state.trade === "all" || w.trade === state.trade) && (!state.ordinary || w.occasion === "ordinary"));
  shown.forEach((w) => eras.find((e) => w.year >= e.start && w.year <= e.end)?.list.push(w));
  countEl.textContent = `${fmt(shown.length)} ${shown.length === 1 ? "person" : "people"}`;
  eras.forEach((e) => {
    const sec = el("section", { class: "work-wall-era" });
    const head = el("header", { class: "work-wall-head" }, [
      el("span", { class: "work-wall-era-name", text: e.era }),
      el("span", { class: "work-wall-era-count", text: e.list.length ? `${e.list.length}` : "none" }),
    ]);
    const grid = el("div", { class: "work-wall-grid" });
    e.list.forEach((w) => {
      const tile = el("button", { type: "button", class: "work-wall-tile", "aria-label": `${data.labels[w.occ]}, ${w.city}, ${w.year}. Open the frame` }, [
        el("img", { src: w.img, alt: "", loading: "lazy", decoding: "async", width: 240, height: 320 }),
        el("span", { class: "work-wall-year", text: String(w.year) }),
      ]);
      tile.style.setProperty("--trade", TRADE_COLOR[w.trade]);
      bindWorker(tile, w, data, api);
      grid.append(tile);
    });
    sec.append(head, grid);
    container.append(sec);
  });
}

/* ---------- Page ---------- */
export function createWorkPage(panel, data, api) {
  const q = (s) => panel.querySelector(s);
  const T = data.tests;
  const set = (sel, v) => { const n = q(sel); if (n) n.textContent = v; };
  const before = T.carrying.before;
  const after = T.carrying.after;
  set("[data-w=people]", fmt(data.people));
  set("[data-w=films]", fmt(data.films));
  set("[data-w=working]", fmt(data.working));
  set("[data-w=carry-before]", per(before));
  set("[data-w=carry-after]", per(after));
  set("[data-w=carry-one-in-before]", fmt(Math.round(1000 / before)));
  set("[data-w=carry-one-in-after]", fmt(Math.round(1000 / after / 10) * 10));
  set("[data-w=carry-ratio]", `${Math.round((1 - T.carrying.ratio) * 100)}%`);
  set("[data-w=carry-ci]", `${Math.round((1 - T.carrying.hi) * 100)}–${Math.round((1 - T.carrying.lo) * 100)}%`);
  set("[data-w=carry-p]", pText(T.carrying.p));
  set("[data-w=same-n]", String(T.carrying_same_cities.cities.length));
  set("[data-w=same-before]", per(T.carrying_same_cities.before));
  set("[data-w=same-after]", per(T.carrying_same_cities.after));
  set("[data-w=same-p]", pText(T.carrying_same_cities.p));
  set("[data-w=intl-before]", per(T.carrying_intl.before));
  set("[data-w=intl-after]", per(T.carrying_intl.after));
  set("[data-w=us-before]", per(T.carrying_us.before));
  set("[data-w=sell-before]", per(T.selling.before));
  set("[data-w=sell-after]", per(T.selling.after));
  set("[data-w=sell-p]", pText(T.selling.p));
  set("[data-w=police-ord]", per(data.order.ordinary.rate));
  set("[data-w=police-ev]", per(data.order.events.rate));
  set("[data-w=police-ord-k]", fmt(data.order.ordinary.k));
  set("[data-w=police-ev-k]", fmt(data.order.events.k));
  const who = data.eras.reduce((a, e) => { Object.entries(e.who).forEach(([k, v]) => { a[k] = (a[k] || 0) + v; }); return a; }, {});
  const kidsBefore = data.eras.filter((e) => e.end < 1960).reduce((a, e) => a + e.who.child, 0);
  set("[data-w=women]", fmt(who.woman));
  set("[data-w=women-share]", `${Math.round((100 * who.woman) / (who.woman + who.man))}%`);
  set("[data-w=kids]", fmt(who.child));
  set("[data-w=kids-before]", fmt(kidsBefore));
  set("[data-w=coded]", fmt(data.coded));
  const C = data.check;
  set("[data-w=check-n]", String(C.n));
  set("[data-w=check-exact]", `${C.exact} of ${C.n}`);
  set("[data-w=check-working]", `${C.working} of ${C.n}`);
  set("[data-w=check-mw]", `${C.model_working_confirmed} of ${C.model_working}`);
  set("[data-w=check-no]", `${C.screen_no_confirmed} of ${C.screen_no}`);
  set("[data-w=agree-n]", fmt(data.agreement.n));
  set("[data-w=agree-working]", `${Math.round(data.agreement.working * 100)}%`);
  set("[data-w=agree-exact]", `${Math.round(data.agreement.exact * 100)}%`);

  drawPortraitTimeline(q("#work-timeline"), data, api);
  drawDumbbell(q("#work-dumbbell"), data);

  const eraChart = q("#work-era-chart");
  const eraTabs = panel.querySelectorAll("#work-era-tabs .tab-link");
  const chooseEra = (mode) => {
    eraTabs.forEach((t) => { t.classList.toggle("active", t.dataset.mode === mode); t.setAttribute("aria-pressed", String(t.dataset.mode === mode)); });
    drawEraChart(eraChart, data, mode);
  };
  eraTabs.forEach((t) => t.addEventListener("click", () => chooseEra(t.dataset.mode)));
  chooseEra("trades");

  // women at work: a short strip
  const women = q("#work-women");
  data.workers.filter((w) => w.who === "woman" && w.conf !== "low").forEach((w) => {
    const tile = el("button", { type: "button", class: "work-wall-tile", "aria-label": `${data.labels[w.occ]}, ${w.city}, ${w.year}. Open the frame` }, [
      el("img", { src: w.img, alt: "", loading: "lazy", width: 240, height: 320 }),
      el("span", { class: "work-wall-year", text: String(w.year) }),
    ]);
    tile.style.setProperty("--trade", TRADE_COLOR[w.trade]);
    bindWorker(tile, w, data, api);
    women.append(tile);
  });

  // the wall and its filters
  const state = { trade: "all", ordinary: false };
  const wall = q("#work-wall");
  const count = q("#work-wall-count");
  const chips = q("#work-wall-chips");
  const counts = data.workers.reduce((a, w) => { a[w.trade] = (a[w.trade] || 0) + 1; return a; }, {});
  const chip = (key, label, n) => {
    const b = el("button", { type: "button", class: `work-chip${key === "all" ? " active" : ""}`, "data-trade": key, "aria-pressed": key === "all" ? "true" : "false" }, [
      key === "all" ? "" : el("span", { class: "work-chip-dot", "aria-hidden": "true" }),
      `${label} `, el("span", { class: "work-chip-n", text: fmt(n) }),
    ]);
    if (key !== "all") b.style.setProperty("--trade", TRADE_COLOR[key]);
    b.addEventListener("click", () => {
      state.trade = key;
      chips.querySelectorAll(".work-chip").forEach((c) => { c.classList.toggle("active", c === b); c.setAttribute("aria-pressed", String(c === b)); });
      drawWall(wall, count, data, api, state);
    });
    return b;
  };
  chips.append(chip("all", "Everyone", data.working));
  data.groups.forEach((g) => chips.append(chip(g.key, g.label, counts[g.key] || 0)));
  const ord = q("#work-wall-ordinary");
  ord.addEventListener("change", () => { state.ordinary = ord.checked; drawWall(wall, count, data, api, state); });
  drawWall(wall, count, data, api, state);

  return { refresh() {} };
}
