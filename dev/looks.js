/* Looks panel: try alternative typography and colour on the live page.
   Loaded only when the URL has ?looks (see the loader at the end of index.html).
   Nothing here changes style.css; every override is a CSS variable or a rule
   gated by a data-lk-* attribute on <html>, so "Current" is the untouched site. */
(function () {
  "use strict";
  if (window.__looksPanel) return;
  window.__looksPanel = true;

  const root = document.documentElement;
  const STORE = "sa-looks";

  const SERIF = 'Georgia, "Times New Roman", serif';
  const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

  /* gf: Google Fonts css2 family spec. null means a system font. */
  const FONTS = {
    "Newsreader": { gf: "Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800", fb: SERIF },
    "EB Garamond": { gf: "EB+Garamond:ital,wght@0,400..800;1,400..800", fb: SERIF },
    "Cormorant Garamond": { gf: "Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500", fb: SERIF },
    "Libre Caslon Text": { gf: "Libre+Caslon+Text:ital,wght@0,400;0,700;1,400", fb: SERIF },
    "Old Standard TT": { gf: "Old+Standard+TT:ital,wght@0,400;0,700;1,400", fb: SERIF },
    "Bodoni Moda": { gf: "Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900", fb: SERIF },
    "Source Serif 4": { gf: "Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900", fb: SERIF },
    "Times New Roman (system)": { gf: null, stack: '"Times New Roman", Times, serif' },
    "Barlow Condensed": { gf: "Barlow+Condensed:wght@400;500;600;700;800", fb: '"Arial Narrow", ' + SANS },
    "Archivo": { gf: "Archivo:wdth,wght@62..125,100..900", fb: SANS },
    "Schibsted Grotesk": { gf: "Schibsted+Grotesk:ital,wght@0,400..900;1,400..900", fb: SANS },
    "Libre Franklin": { gf: "Libre+Franklin:ital,wght@0,100..900;1,100..900", fb: SANS },
    "Overpass": { gf: "Overpass:ital,wght@0,100..900;1,100..900", fb: SANS },
    "Overpass Mono": { gf: "Overpass+Mono:wght@300..700", fb: MONO },
    "Inter": { gf: "Inter:wght@100..900", fb: SANS },
    "Helvetica (system)": { gf: null, stack: '"Helvetica Neue", Helvetica, Arial, sans-serif' },
    "Courier Prime": { gf: "Courier+Prime:ital,wght@0,400;0,700;1,400", fb: '"Courier New", ' + MONO },
    "IBM Plex Mono": { gf: "IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400", fb: MONO },
  };

  /* Each palette gives light and dark values; "warm" is the site as designed. */
  const PAPERS = {
    warm: null,
    neutral: {
      light: { paper: "#ffffff", "paper-subtle": "#f4f4f2", ink: "#111111", "ink-2": "#555555", "ink-3": "#8a8a8a", hairline: "#e4e4e2", "hairline-strong": "#c6c6c4" },
      dark: { paper: "#0e0e0e", "paper-subtle": "#181818", ink: "#ededed", "ink-2": "#b0b0b0", "ink-3": "#858585", hairline: "#282828", "hairline-strong": "#3e3e3e" },
    },
    newsprint: {
      light: { paper: "#eeece6", "paper-subtle": "#e4e1d9", ink: "#161616", "ink-2": "#4f4d49", "ink-3": "#7e7b75", hairline: "#d6d2c8", "hairline-strong": "#b4afa3" },
      dark: { paper: "#171716", "paper-subtle": "#1f1f1d", ink: "#e6e4de", "ink-2": "#aeaba4", "ink-3": "#85827b", hairline: "#2c2b29", "hairline-strong": "#43413d" },
    },
    cyanotype: {
      light: { paper: "#f5f6f9", "paper-subtle": "#e8ecf3", ink: "#0f2f6b", "ink-2": "#3b5488", "ink-3": "#7385a8", hairline: "#d5dbe8", "hairline-strong": "#a9b5cd" },
      dark: { paper: "#0c2454", "paper-subtle": "#11306a", ink: "#eef2fb", "ink-2": "#bccae6", "ink-3": "#8a9dc6", hairline: "#1f3d7c", "hairline-strong": "#36569c" },
    },
    manila: {
      light: { paper: "#f3ead3", "paper-subtle": "#eadfc3", ink: "#2a2118", "ink-2": "#5e5140", "ink-3": "#877863", hairline: "#dccfb0", "hairline-strong": "#c0af8a" },
      dark: { paper: "#1b1711", "paper-subtle": "#241f17", ink: "#eadfc8", "ink-2": "#b9ab90", "ink-3": "#8c8069", hairline: "#302a20", "hairline-strong": "#473f30" },
    },
  };

  const ACCENTS = {
    teal: null,
    ink: { light: "var(--ink)", dark: "var(--ink)" },
    red: { light: "#b3261e", dark: "#ff8d7a" },
    blue: { light: "#1d4ed8", dark: "#8fb4ff" },
    pink: { light: "#c2185b", dark: "#f472b6" },
    green: { light: "#00693e", dark: "#5fd39a" },
  };

  const DEFAULTS = {
    display: null, text: null, body: null, label: null,
    hWeight: null, hScale: null, hTrack: null, hLead: null, hCase: null, hItalic: false, hWidth: null,
    hero: null, titleSize: null, header: null, strip: null, fnum: null, trim: false, corners: null, stills: null, accentLinks: false, fnumScale: null, navCounts: true, footer: null, leadScale: null,
    scale: null, labelStyle: null, labelScale: null, nums: null,
    paper: "warm", accent: "teal", grain: true, rules: null,
  };

  const PRESETS = {
    current: { name: "Current", note: "The site as it is now.", set: {} },
    broadsheet: {
      name: "Broadsheet", note: "Heavy condensed capitals over a text serif, white paper, black rules, one red.",
      set: { display: "Barlow Condensed", text: "Source Serif 4", body: "Libre Franklin", label: "Libre Franklin", hWeight: 700, hScale: 1.3, hTrack: 0.005, hLead: 1, hCase: "upper", paper: "neutral", accent: "red", rules: "strong", grain: false },
    },
    grotesk: {
      name: "Grotesk", note: "A single sans in tight bold. No serif, no mono, no cream.",
      set: { display: "Schibsted Grotesk", text: "Schibsted Grotesk", body: "Schibsted Grotesk", label: "Schibsted Grotesk", hWeight: 700, hScale: 1.15, hTrack: -0.035, hLead: 1.04, labelStyle: "plain", labelScale: 1.12, paper: "neutral", accent: "ink", grain: false },
    },
    statement: {
      name: "Statement", note: "No big title. The opening paragraph is the headline, set large in a text serif. Header reduced to words; numbering, era labels and the stats row removed.",
      set: { display: "Source Serif 4", text: "Source Serif 4", body: "Libre Franklin", label: "Libre Franklin", hWeight: 400, hTrack: -0.015, hLead: 1.14, hero: "statement", header: "plain", trim: true, fnum: "hide", labelStyle: "plain", labelScale: 1.1, paper: "neutral", accent: "ink", grain: false, corners: "square" },
    },
    poster: {
      name: "Poster", note: "The title fills the column in compressed capitals; everything else is small and plain. Large numerals mark each finding. Black, white and one red.",
      set: { display: "Archivo", text: "Archivo", body: "Archivo", label: "Archivo", hWidth: 62, hWeight: 800, hCase: "upper", hTrack: -0.005, hLead: 0.94, hScale: 1.25, titleSize: 14.2, header: "plain", trim: true, fnum: "big", paper: "neutral", accentLinks: true, accent: "red", rules: "strong", grain: false, corners: "square" },
    },
    wide: {
      name: "Wide", note: "Extended capitals at small sizes with a lot of space around them. Stills sit edge to edge. Pink from the pedestrian boxes is the only colour.",
      set: { display: "Archivo", text: "Archivo", body: "Archivo", label: "Archivo", hWidth: 125, hWeight: 700, hCase: "upper", hTrack: 0.01, hLead: 1.14, hScale: 0.72, header: "plain", trim: true, strip: "tight", fnum: "hide", paper: "neutral", accentLinks: true, accent: "pink", grain: false, corners: "square" },
    },
    signage: {
      name: "Signage", note: "Overpass, drawn from US highway signage, kept quiet: no page title (the name stays in the nav), small bold headings, modest numerals, and sign green used sparingly (not on text links).",
      set: { display: "Overpass", text: "Overpass", body: "Overpass", label: "Overpass Mono", hWeight: 700, hScale: 0.7, hTrack: -0.02, hLead: 1.15, hero: "notitle", leadScale: 1.25, fnum: "big", fnumScale: 0.55, navCounts: false, trim: true, labelScale: 1.08, paper: "neutral", accent: "green", grain: false, rules: "strong" },
    },
    cyanotype: {
      name: "Cyanotype", note: "One ink. Everything is Prussian blue on white, or white on blue in the dark theme, with Caslon headings. The only other colour is in the chart lines.",
      set: { display: "Libre Caslon Text", text: "Libre Caslon Text", body: "Libre Franklin", label: "Libre Franklin", hWeight: 400, hTrack: -0.012, hLead: 1.12, header: "plain", trim: true, strip: "tight", fnum: "hide", labelStyle: "plain", labelScale: 1.1, paper: "cyanotype", accent: "ink", grain: false, corners: "square" },
    },
    contact: {
      name: "Contact sheet", note: "The pictures lead. A small title, then eight stills in one unbroken row, grey until you hover. System Helvetica, no ornament.",
      set: { display: "Helvetica (system)", text: "Helvetica (system)", body: "Helvetica (system)", label: "Helvetica (system)", hWeight: 700, hTrack: -0.02, hScale: 0.8, titleSize: 3.4, header: "plain", trim: true, strip: "row", stills: "gray", fnum: "hide", labelStyle: "plain", labelScale: 1.08, paper: "neutral", accent: "ink", grain: false, corners: "square" },
    },
  };

  /* ---------- state ---------- */
  let state = Object.assign({}, DEFAULTS);
  let preset = "current";
  let open = true;

  function b64encode(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64decode(str) {
    return JSON.parse(decodeURIComponent(escape(atob(str.replace(/-/g, "+").replace(/_/g, "/")))));
  }
  function changed() {
    const out = {};
    for (const k in DEFAULTS) if (state[k] !== DEFAULTS[k]) out[k] = state[k];
    return out;
  }
  function adopt(saved) {
    if (!saved || typeof saved !== "object") return;
    const next = Object.assign({}, DEFAULTS);
    for (const k in DEFAULTS) if (k in (saved.state || {})) next[k] = saved.state[k];
    for (const k of ["display", "text", "body", "label"]) if (next[k] && !FONTS[next[k]]) next[k] = null;
    if (!(next.paper in PAPERS)) next.paper = "warm";
    if (!(next.accent in ACCENTS)) next.accent = "teal";
    state = next;
    preset = saved.preset in PRESETS ? saved.preset : "";
  }
  try {
    const param = new URLSearchParams(location.search).get("looks");
    if (param) adopt(b64decode(param));
    else adopt(JSON.parse(localStorage.getItem(STORE) || "null"));
    open = localStorage.getItem(STORE + "-open") !== "0";
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ preset, state: changed() }));
      localStorage.setItem(STORE + "-open", open ? "1" : "0");
    } catch (e) {}
  }

  /* ---------- fonts ---------- */
  const loaded = new Set();
  function stackFor(name) {
    const f = FONTS[name];
    if (!f) return null;
    if (f.gf && !loaded.has(name)) {
      loaded.add(name);
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=" + f.gf + "&display=swap";
      document.head.appendChild(link);
    }
    return f.stack || '"' + name + '", ' + f.fb;
  }

  /* ---------- override rules, generated from the site's own stylesheets ----------
     Rules that use var(--serif) for a heading are "display"; rules that use
     var(--mono) are "labels". Reading the selectors from the stylesheets keeps
     this in step with style.css without a hand-kept list. */
  const DISPLAY_RE = /\bh[1-3]\b|title|brand-name|foot-mark|tm-year-big|diptych-meta|tm-stat-v/;
  const SIZE_RE = /font:\s*(?:(?:italic|normal|\d{3})\s+)*(clamp\([^)]*\)|[\d.]+(?:rem|px|em))/;

  function sizeOf(rule) {
    if (rule.style.fontSize) return rule.style.fontSize;
    const m = SIZE_RE.exec(rule.cssText);
    return m ? m[1] : "";
  }
  function isBig(size) {
    if (!size) return false;
    if (size.indexOf("clamp") === 0) return true;
    const rem = /^([\d.]+)rem$/.exec(size);
    return !!rem && parseFloat(rem[1]) >= 1.4;
  }
  function gate(attr, sel, body) {
    return "html[" + attr + "] :is(" + sel + "){" + body + "}";
  }

  function collect(rules, out) {
    for (const rule of rules) {
      if (rule.cssRules && rule.conditionText !== undefined) {
        const inner = [];
        collect(rule.cssRules, inner);
        if (inner.length) out.push("@media " + rule.conditionText + "{" + inner.join("") + "}");
        continue;
      }
      if (!rule.selectorText || !rule.style) continue;
      const css = rule.cssText;
      const sel = rule.selectorText;
      const size = sizeOf(rule);
      if (css.indexOf("var(--serif)") !== -1 && DISPLAY_RE.test(sel)) {
        out.push(gate("data-lk-display", sel, "font-family:var(--lk-display)"));
        out.push(gate("data-lk-hw", sel, "font-weight:var(--lk-h-weight)"));
        out.push(gate("data-lk-hi", sel, "font-style:italic"));
        out.push(gate("data-lk-hx", sel, "font-stretch:var(--lk-h-width)"));
        if (isBig(size)) {
          out.push(gate("data-lk-hs", sel, "font-size:calc(" + size + " * var(--lk-h-scale))"));
          out.push(gate("data-lk-ht", sel, "letter-spacing:var(--lk-h-track)"));
          out.push(gate("data-lk-hl", sel, "line-height:var(--lk-h-lead)"));
          out.push(gate("data-lk-hc", sel, "text-transform:uppercase"));
        }
      } else if (css.indexOf("var(--mono)") !== -1) {
        if (size) out.push(gate("data-lk-ls", sel, "font-size:calc(" + size + " * var(--lk-l-scale))"));
        out.push(gate('data-lk-label="plain"', sel, "text-transform:none;letter-spacing:0"));
        out.push(gate('data-lk-label="smallcaps"', sel, "text-transform:none;font-variant-caps:all-small-caps;letter-spacing:0.05em"));
        out.push(gate('data-lk-label="italic"', sel, "text-transform:none;font-style:italic;letter-spacing:0.01em"));
      }
    }
  }

  function buildOverrides() {
    const out = [];
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch (e) { continue; } /* cross-origin font sheets */
      if (!sheet.href || sheet.href.indexOf(location.origin) !== 0) continue;
      collect(rules, out);
    }
    out.push(
      "html[data-lk-scale]{font-size:var(--lk-scale)}",
      'html[data-lk-nums="old"] body{font-variant-numeric:oldstyle-nums proportional-nums}',
      'html[data-lk-grain="off"] body::before{display:none}',
      'html[data-lk-hero="center"] .masthead{text-align:center}',
      'html[data-lk-hero="center"] .masthead-title-row{flex-direction:column;gap:16px}',
      'html[data-lk-hero="center"] .masthead-lead{margin-inline:auto}',
      'html[data-lk-rules="strong"] .site-header{border-bottom:2px solid var(--ink)}',
      /* Some faces space commas and full stops as wide as digits under tabular-nums. */
      "html[data-lk-prose] :is(.masthead-lead,.finding-copy,.fc-title,h1,h2,h3){font-variant-numeric:normal}",

      /* Header reduced to words */
      'html[data-lk-header="plain"] :is(.brand-logo,.brand-span,.nav-count){display:none}',
      'html[data-lk-header="plain"] .site-header{background:var(--paper);backdrop-filter:none}',
      'html[data-lk-header="plain"] .header-donate{border:0;padding:0;background:none;min-height:0;font-size:.84rem;font-weight:500;color:var(--ink-2)}',
      'html[data-lk-header="plain"] .header-donate:hover{color:var(--ink)}',
      'html[data-lk-header="plain"] .theme-toggle{border-color:transparent}',

      /* Title sized against the column, and the opening paragraph as headline */
      "html[data-lk-ts] .masthead{container-type:inline-size}",
      "html[data-lk-ts] .masthead h1{font-size:calc(var(--lk-title) * 1cqw)}",
      /* No page title: the name is already in the nav. Kept for screen readers and search engines. */
      'html[data-lk-hero="notitle"] .masthead h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
      'html[data-lk-hero="notitle"] .masthead-title-row{margin:0;min-height:0}',
      "html[data-lk-lead] .masthead-lead{font-size:calc(clamp(1.06rem,1.6vw,1.2rem) * var(--lk-lead));line-height:1.45;max-width:34em}",
      "html[data-lk-accent] .foot-dot{background:var(--teal)}",
      'html[data-lk-ts="big"] .masthead-title-row{margin-bottom:22px}',
      "html[data-lk-alinks] :is(.lead-link,.cite-link){color:var(--teal);text-decoration-color:currentColor}",
      "html[data-lk-alinks] :is(.nav-tab.active,.tab-link.active)::after{background:var(--teal);height:3px}",
      'html[data-lk-ts="big"] .masthead h1{margin-left:-0.04em;white-space:nowrap;line-height:min(var(--lk-h-lead,1),1)}',
      'html[data-lk-navcounts="off"] .nav-count{display:none}',

      /* Footer without the film-strip dressing: page colours, a rule, and the same links */
      'html[data-lk-footer="plain"] .site-footer{background:var(--paper);color:var(--ink-2);border-top:2px solid var(--ink)}',
      'html[data-lk-footer="plain"] :is(.foot-backdrop,.foot-sprockets,.foot-edge-code,.foot-logo,.foot-dot,.sig-logo){display:none}',
      'html[data-lk-footer="plain"] .foot-top{border:0;padding:36px 0 20px}',
      'html[data-lk-footer="plain"] .foot-mark{color:var(--ink)}',
      'html[data-lk-footer="plain"] .foot-tagline{font-family:var(--sans);font-style:normal;font-size:.84rem;color:var(--ink-2)}',
      'html[data-lk-footer="plain"] .foot-links a{color:var(--ink-2)}',
      'html[data-lk-footer="plain"] .foot-links a:hover{color:var(--ink)}',
      'html[data-lk-footer="plain"] .foot-links .foot-cameo-link{color:var(--ink) !important}',
      'html[data-lk-footer="plain"] .foot-sig{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px;padding:16px 0 28px;border-top:1px solid var(--hairline)}',
      'html[data-lk-footer="plain"] .foot-sig-center{flex-direction:row;align-items:baseline;gap:20px}',
      'html[data-lk-footer="plain"] .signature{font-size:.84rem;color:var(--ink-2)}',
      'html[data-lk-footer="plain"] .signature .sig-name{color:var(--ink);border-bottom-color:var(--hairline-strong)}',
      'html[data-lk-footer="plain"] .coffee-link{font-family:var(--sans);font-size:.84rem;letter-spacing:0;color:var(--ink-2);border:0;padding:0;background:none;text-decoration:underline;text-decoration-color:var(--hairline-strong);text-underline-offset:3px}',
      'html[data-lk-footer="plain"] .coffee-link:hover{color:var(--ink);background:none}',
      'html[data-lk-footer="plain"] .footer-keys{position:static;color:var(--ink-3)}',
      'html[data-lk-footer="plain"] .footer-keys kbd{color:var(--ink-2);border-color:var(--hairline-strong);background:none}',
      'html[data-lk-hero="statement"] .masthead h1{font-family:var(--sans);font-size:.95rem;font-weight:600;font-style:normal;font-stretch:normal;letter-spacing:0;line-height:1.4;text-transform:none}',
      'html[data-lk-hero="statement"] .masthead-title-row{margin-bottom:26px}',
      'html[data-lk-hero="statement"] .masthead-lead{font-family:var(--lk-display,var(--serif));font-size:clamp(1.45rem,3.1vw,2.3rem);line-height:1.24;font-weight:var(--lk-h-weight,400);letter-spacing:var(--lk-h-track,-0.01em);color:var(--ink);max-width:none}',
      'html[data-lk-hero="statement"] .lead-link{text-decoration-thickness:.05em;text-underline-offset:.14em}',

      /* Film strip */
      'html[data-lk-strip] .filmstrip{gap:14px 2px}',
      'html[data-lk-strip] .clip-meta{padding:5px 2px 0}',
      'html[data-lk-strip] :is(.clip-era){display:none}',
      '@media (min-width:900px){html[data-lk-strip="row"] .filmstrip{grid-template-columns:repeat(8,minmax(0,1fr));width:min(100vw - 56px,1184px);position:relative;left:50%;translate:-50% 0}' +
        'html[data-lk-strip="row"] .clip-meta{flex-direction:column;gap:0}html[data-lk-strip="row"] .clip-city{max-width:100%}}',
      'html[data-lk-stills="gray"] .clip-media :is(img,video){filter:grayscale(1) contrast(1.06);transition:filter .25s ease,opacity .25s ease}',
      'html[data-lk-stills="gray"] .clip-tile:is(:hover,.is-playing) .clip-media :is(img,video){filter:none}',

      /* Finding numbers */
      'html[data-lk-fnum="hide"] :is(.fc-num,.finding-num){display:none}',
      'html[data-lk-fnum="big"] .finding-kicker{align-items:baseline;margin-bottom:14px}',
      'html[data-lk-fnum="big"] .finding-num{font-family:var(--lk-display,var(--serif));font-size:calc(clamp(2.8rem,5.4vw,4.2rem) * var(--lk-fnum-scale,1));line-height:.85;font-weight:var(--lk-h-weight,400);font-stretch:var(--lk-h-width,normal);letter-spacing:-0.02em;color:var(--ink);font-variant-caps:normal;font-style:normal}',
      'html[data-lk-fnum="big"] .fc-num{color:var(--ink)}',

      /* Remove helper labels, the duplicate stats row, shadows and hover lifts */
      "html[data-lk-trim] :is(.clip-era,#strip-hint,.findings-contents > .micro-label,.colophon-strip,.scroll-progress){display:none}",
      "html[data-lk-trim] .band-head{justify-content:flex-end}",
      "html[data-lk-trim] .clip-media{border:0;box-shadow:none}",
      "html[data-lk-trim] .clip-tile:hover .clip-media{transform:none;box-shadow:none}",
      "html[data-lk-trim] .brand-logo{box-shadow:none}",
      'html[data-lk-corners="square"] *,html[data-lk-corners="square"] *::before,html[data-lk-corners="square"] *::after{border-radius:0 !important}',

      /* The dark wardrobe band has its own hard-coded teal; follow the chosen accent and paper instead */
      "html[data-lk-accent] .darkroom-interlude :is(.w-card-count,.w-card:hover .w-card-title){color:#f4f1ea}",
      "html[data-lk-accent] .darkroom-interlude .w-card:hover .w-card-plate{border-color:#f4f1ea}",
      "html[data-lk-accent] .darkroom-interlude .w-spark rect{fill:#f4f1ea !important}",
      'html[data-lk-paper="cyanotype"] .darkroom-interlude{background:#0a1d47;border-color:#1f3d7c}'
    );
    const style = document.createElement("style");
    style.id = "looks-overrides";
    style.textContent = out.join("\n");
    document.head.appendChild(style);
  }

  /* ---------- apply ---------- */
  function setVar(name, value) {
    if (value === null || value === undefined) root.style.removeProperty(name);
    else root.style.setProperty(name, value);
  }
  function setAttr(name, value) {
    if (value === null || value === undefined || value === false) root.removeAttribute(name);
    else root.setAttribute(name, value === true ? "" : value);
  }

  const PAPER_KEYS = ["paper", "paper-subtle", "ink", "ink-2", "ink-3", "hairline", "hairline-strong"];

  function apply() {
    const s = state;
    const theme = root.dataset.theme === "dark" ? "dark" : "light";

    setVar("--lk-display", s.display ? stackFor(s.display) : null);
    setAttr("data-lk-display", !!s.display);
    setVar("--serif", s.text ? stackFor(s.text) : null);
    setVar("--sans", s.body ? stackFor(s.body) : null);
    setVar("--mono", s.label ? stackFor(s.label) : null);

    setVar("--lk-h-weight", s.hWeight); setAttr("data-lk-hw", s.hWeight !== null);
    setVar("--lk-h-scale", s.hScale); setAttr("data-lk-hs", s.hScale !== null);
    setVar("--lk-h-track", s.hTrack === null ? null : s.hTrack + "em"); setAttr("data-lk-ht", s.hTrack !== null);
    setVar("--lk-h-lead", s.hLead); setAttr("data-lk-hl", s.hLead !== null);
    setAttr("data-lk-hc", s.hCase === "upper");
    setAttr("data-lk-hi", !!s.hItalic);
    setAttr("data-lk-hero", s.hero);
    setVar("--lk-h-width", s.hWidth === null ? null : s.hWidth + "%"); setAttr("data-lk-hx", s.hWidth !== null);
    setVar("--lk-title", s.titleSize); setAttr("data-lk-ts", s.titleSize === null ? null : s.titleSize >= 8 ? "big" : "small");
    setAttr("data-lk-header", s.header);
    setAttr("data-lk-strip", s.strip);
    setAttr("data-lk-fnum", s.fnum);
    setAttr("data-lk-trim", !!s.trim);
    setAttr("data-lk-corners", s.corners);
    setAttr("data-lk-stills", s.stills);
    setAttr("data-lk-alinks", !!s.accentLinks);
    setVar("--lk-fnum-scale", s.fnumScale);
    setAttr("data-lk-navcounts", s.navCounts ? null : "off");
    setAttr("data-lk-footer", s.footer);
    setVar("--lk-lead", s.leadScale); setAttr("data-lk-lead", s.leadScale !== null);
    setAttr("data-lk-prose", !!(s.text || s.body || s.display));
    setAttr("data-lk-paper", s.paper === "warm" ? null : s.paper);
    setAttr("data-lk-accent", s.accent === "teal" ? null : s.accent);

    setVar("--lk-scale", s.scale === null ? null : s.scale + "%"); setAttr("data-lk-scale", s.scale !== null);
    setAttr("data-lk-label", s.labelStyle);
    setVar("--lk-l-scale", s.labelScale); setAttr("data-lk-ls", s.labelScale !== null);
    setAttr("data-lk-nums", s.nums);
    setAttr("data-lk-grain", s.grain ? null : "off");
    setAttr("data-lk-rules", s.rules);

    const pal = PAPERS[s.paper];
    for (const k of PAPER_KEYS) setVar("--" + k, pal ? pal[theme][k] : null);
    setVar("--header-glass", pal ? "color-mix(in srgb, var(--paper) 92%, transparent)" : null);
    setVar("--chart-panel", pal ? "var(--paper)" : null);
    /* Chart greys follow the palette so charts are not left warm on a cool page. */
    const chart = { "c-grid": "hairline", "c-grid-mid": "hairline-strong", "c-tick": "hairline-strong", "c-label": "ink-2", "c-band": "hairline-strong", "c-band-line": "hairline-strong", "c-band-text": "ink-3", "c-dot": "ink-3", "c-bar": "ink-2", "c-bar-label": "ink", "c-empty": "hairline", "c-grey": "ink-3" };
    for (const k in chart) setVar("--" + k, pal ? "var(--" + chart[k] + ")" : null);
    if (s.rules === "strong") {
      setVar("--hairline", "color-mix(in srgb, var(--ink) 30%, var(--paper))");
      setVar("--hairline-strong", "color-mix(in srgb, var(--ink) 75%, var(--paper))");
    }
    const acc = ACCENTS[s.accent];
    setVar("--teal", acc ? acc[theme] : null);

    save();
  }

  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  /* ---------- panel ---------- */
  const host = document.createElement("div");
  host.id = "looks-panel";
  host.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:2147483000;";
  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `
<style>
  :host { all: initial; }
  * { box-sizing: border-box; }
  .panel { width: 304px; max-height: calc(100vh - 28px); display: flex; flex-direction: column;
    font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #e9e9e7;
    background: #1b1b1d; border: 1px solid #3a3a3e; border-radius: 8px; box-shadow: 0 12px 40px rgba(0,0,0,.45); overflow: hidden; }
  .bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 12px; cursor: pointer; user-select: none; background: #232326; }
  .bar b { font-weight: 600; letter-spacing: .01em; }
  .bar span { color: #9a9aa0; }
  .body { overflow-y: auto; padding: 10px 12px 12px; }
  .closed .body { display: none; }
  .closed { width: auto; }
  h4 { margin: 14px 0 6px; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #8d8d94; }
  h4:first-child { margin-top: 2px; }
  .presets { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  button { font: inherit; color: inherit; background: #2a2a2e; border: 1px solid #3d3d42; border-radius: 5px; padding: 6px 8px; cursor: pointer; text-align: left; }
  button:hover { border-color: #6a6a72; }
  button.on { background: #e9e9e7; color: #151517; border-color: #e9e9e7; }
  .note { margin: 8px 0 0; color: #a9a9af; min-height: 2.8em; }
  .row { display: grid; grid-template-columns: 84px 1fr 44px; align-items: center; gap: 8px; margin: 5px 0; }
  .row.wide { grid-template-columns: 84px 1fr; }
  .row label { color: #c4c4c9; cursor: default; }
  .row output { text-align: right; color: #9a9aa0; font-variant-numeric: tabular-nums; }
  select, input[type=range] { width: 100%; min-width: 0; }
  select { font: inherit; color: #e9e9e7; background: #2a2a2e; border: 1px solid #3d3d42; border-radius: 5px; padding: 4px 6px; }
  input[type=range] { accent-color: #e9e9e7; }
  .checks { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 6px 0; }
  .checks label { display: inline-flex; align-items: center; gap: 5px; color: #c4c4c9; cursor: pointer; }
  .actions { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5px; margin-top: 14px; }
  .actions button { text-align: center; }
  .hint { margin: 8px 0 0; color: #7d7d84; font-size: 11px; }
</style>
<div class="panel">
  <div class="bar"><b>Looks</b><span class="bar-state"></span></div>
  <div class="body">
    <h4>Presets</h4>
    <div class="presets"></div>
    <p class="note"></p>

    <h4>Typefaces</h4>
    <div class="row wide"><label>Headings</label><select data-font="display"></select></div>
    <div class="row wide"><label>Lead text</label><select data-font="text"></select></div>
    <div class="row wide"><label>Body and UI</label><select data-font="body"></select></div>
    <div class="row wide"><label>Labels</label><select data-font="label"></select></div>

    <h4>Headings</h4>
    <div class="row"><label>Weight</label><input type="range" data-num="hWeight" min="300" max="900" step="50" data-default="400"><output></output></div>
    <div class="row"><label>Size</label><input type="range" data-num="hScale" min="0.7" max="1.8" step="0.01" data-default="1"><output></output></div>
    <div class="row"><label>Tracking</label><input type="range" data-num="hTrack" min="-0.06" max="0.2" step="0.005" data-default="-0.02"><output></output></div>
    <div class="row"><label>Line height</label><input type="range" data-num="hLead" min="0.85" max="1.4" step="0.01" data-default="1.1"><output></output></div>
    <div class="row"><label>Width</label><input type="range" data-num="hWidth" min="62" max="125" step="1" data-default="100"><output></output></div>
    <div class="checks">
      <label><input type="checkbox" data-check="hCase" data-on="upper"> Capitals</label>
      <label><input type="checkbox" data-check="hItalic"> Italic</label>
    </div>

    <h4>Layout</h4>
    <div class="row wide"><label>Header</label><select data-pick="header">
      <option value="">As designed</option><option value="plain">Words only</option></select></div>
    <div class="row wide"><label>Opening</label><select data-pick="hero">
      <option value="">Title, then paragraph</option><option value="center">Centred</option><option value="statement">Paragraph as headline</option><option value="notitle">No title, paragraph only</option></select></div>
    <div class="row"><label>Paragraph size</label><input type="range" data-num="leadScale" min="0.9" max="2" step="0.01" data-default="1"><output></output></div>
    <div class="row"><label>Title size</label><input type="range" data-num="titleSize" min="2" max="22" step="0.1" data-default="5"><output></output></div>
    <div class="row wide"><label>Film strip</label><select data-pick="strip">
      <option value="">Spaced grid</option><option value="tight">Edge to edge</option><option value="row">One row of eight</option></select></div>
    <div class="row wide"><label>Numbering</label><select data-pick="fnum">
      <option value="">Small (current)</option><option value="big">Large numerals</option><option value="hide">None</option></select></div>
    <div class="row wide"><label>Footer</label><select data-pick="footer">
      <option value="">Film strip (current)</option><option value="plain">Plain</option></select></div>
    <div class="row"><label>Numeral size</label><input type="range" data-num="fnumScale" min="0.3" max="1.4" step="0.01" data-default="1"><output></output></div>
    <div class="checks">
      <label><input type="checkbox" data-check="navCounts"> Counts in the nav</label>
      <label><input type="checkbox" data-check="trim"> Remove helper labels and stats row</label>
      <label><input type="checkbox" data-check="corners" data-on="square"> Square corners</label>
      <label><input type="checkbox" data-check="stills" data-on="gray"> Grey stills until hover</label>
    </div>

    <h4>Labels and text</h4>
    <div class="row wide"><label>Label style</label><select data-pick="labelStyle">
      <option value="">As designed</option><option value="plain">Plain, no capitals</option><option value="smallcaps">Small caps</option><option value="italic">Italic</option></select></div>
    <div class="row"><label>Label size</label><input type="range" data-num="labelScale" min="0.85" max="1.6" step="0.01" data-default="1"><output></output></div>
    <div class="row"><label>Overall size</label><input type="range" data-num="scale" min="88" max="120" step="1" data-default="100"><output></output></div>
    <div class="checks">
      <label><input type="checkbox" data-check="nums" data-on="old"> Old-style figures</label>
    </div>

    <h4>Colour and texture</h4>
    <div class="row wide"><label>Paper</label><select data-pick="paper">
      <option value="warm">Warm (current)</option><option value="neutral">Neutral white / black</option><option value="newsprint">Newsprint grey</option><option value="cyanotype">Cyanotype blue</option><option value="manila">Manila</option></select></div>
    <div class="row wide"><label>Accent</label><select data-pick="accent">
      <option value="teal">Teal (current)</option><option value="ink">None, ink only</option><option value="red">Red</option><option value="blue">Blue</option><option value="pink">Pink, as the boxes</option><option value="green">Sign green</option></select></div>
    <div class="checks">
      <label><input type="checkbox" data-check="accentLinks"> Accent on links and tabs</label>
      <label><input type="checkbox" data-check="grain"> Paper grain</label>
      <label><input type="checkbox" data-check="rules" data-on="strong"> Heavy rules</label>
    </div>

    <div class="actions">
      <button data-act="link">Copy link</button>
      <button data-act="json">Copy settings</button>
      <button data-act="off">Turn off</button>
    </div>
    <p class="hint">Double-click a slider's name to return it to the site's own value. Width only affects Archivo. The light/dark switch in the header still works.</p>
  </div>
</div>`;

  const $ = (sel) => shadow.querySelector(sel);
  const $$ = (sel) => Array.from(shadow.querySelectorAll(sel));
  const panel = $(".panel");

  const presetBox = $(".presets");
  for (const id in PRESETS) {
    const b = document.createElement("button");
    b.textContent = PRESETS[id].name;
    b.dataset.preset = id;
    b.addEventListener("click", () => {
      state = Object.assign({}, DEFAULTS, PRESETS[id].set);
      preset = id;
      apply(); sync();
    });
    presetBox.appendChild(b);
  }

  for (const sel of $$("select[data-font]")) {
    sel.innerHTML = '<option value="">As designed</option>' +
      Object.keys(FONTS).map((n) => '<option value="' + n + '">' + n + "</option>").join("");
    sel.addEventListener("change", () => edit(sel.dataset.font, sel.value || null));
  }
  for (const sel of $$("select[data-pick]")) {
    sel.addEventListener("change", () => edit(sel.dataset.pick, sel.value || null));
  }
  for (const input of $$("input[data-num]")) {
    input.addEventListener("input", () => edit(input.dataset.num, parseFloat(input.value)));
    input.parentNode.querySelector("label").addEventListener("dblclick", () => edit(input.dataset.num, null));
  }
  for (const box of $$("input[data-check]")) {
    box.addEventListener("change", () => {
      const on = box.dataset.on;
      edit(box.dataset.check, on ? (box.checked ? on : null) : box.checked);
    });
  }

  function edit(key, value) {
    state[key] = value;
    preset = "";
    apply(); sync();
  }

  function sync() {
    for (const b of $$("[data-preset]")) b.classList.toggle("on", b.dataset.preset === preset);
    $(".note").textContent = preset ? PRESETS[preset].note : "Custom: a preset with your changes.";
    $(".bar-state").textContent = (preset ? PRESETS[preset].name : "Custom") + (open ? "  –" : "  +");
    for (const sel of $$("select[data-font]")) sel.value = state[sel.dataset.font] || "";
    for (const sel of $$("select[data-pick]")) sel.value = state[sel.dataset.pick] || "";
    for (const input of $$("input[data-num]")) {
      const v = state[input.dataset.num];
      input.value = v === null ? input.dataset.default : v;
      input.parentNode.querySelector("output").textContent = v === null ? "site" : String(v);
    }
    for (const box of $$("input[data-check]")) {
      const v = state[box.dataset.check];
      box.checked = box.dataset.on ? v === box.dataset.on : !!v;
    }
    panel.classList.toggle("closed", !open);
  }

  $(".bar").addEventListener("click", () => { open = !open; save(); sync(); });

  function copy(text, btn) {
    const done = () => { const t = btn.textContent; btn.textContent = "Copied"; setTimeout(() => { btn.textContent = t; }, 1100); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => prompt("Copy:", text));
    else prompt("Copy:", text);
  }
  $('[data-act="link"]').addEventListener("click", (e) => {
    const url = new URL(location.href);
    url.searchParams.set("looks", b64encode({ preset, state: changed() }));
    copy(url.toString(), e.currentTarget);
  });
  $('[data-act="json"]').addEventListener("click", (e) => {
    copy(JSON.stringify({ preset: preset || "custom", settings: changed() }, null, 2), e.currentTarget);
  });
  $('[data-act="off"]').addEventListener("click", () => {
    try { localStorage.removeItem(STORE); localStorage.removeItem(STORE + "-open"); localStorage.removeItem(STORE + "-on"); } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.delete("looks");
    location.replace(url.toString());
  });

  buildOverrides();
  apply();
  sync();
  document.body.appendChild(host);
})();
