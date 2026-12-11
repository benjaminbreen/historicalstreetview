/* ==================== EXPERIMENTS: shot-by-shot coding of the Prelinger films ==================== */

const PRECISE = new Set(["exact_address", "intersection", "block", "street"]);

const fmtTime = (t) => {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const shortTitle = (t) => t.replace(/\s*\((?:Prelinger|Steiner\/Prelinger)[^)]*\)\s*$/, "").replace(/\s*\(\d{4}\)\s*$/, "");

export function createExperimentsPage(root, data) {
  const films = data.films;
  const byId = Object.fromEntries(films.map((f) => [f.id, f]));
  const F = Object.fromEntries(data.fields.map((k, i) => [k, i]));

  // Summary figures
  const median = (arr) => {
    const a = [...arr].sort((x, y) => x - y);
    const m = a.length >> 1;
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  };
  const group = (kind) => {
    const rows = films.filter((f) => f.kind === kind).flatMap((f) => data.shots[f.id].filter((s) => !s[F.black] && s[F.length] > 0.2));
    return {
      median: median(rows.map((s) => s[F.length])).toFixed(1),
      moving: `${Math.round((100 * rows.filter((s) => !String(s[F.movement]).startsWith("static")).length) / rows.length)}%`,
    };
  };
  const ed = group("edited");
  const hm = group("home movie");
  const vals = { "ed-median": ed.median, "hm-median": hm.median, "ed-moving": ed.moving, "hm-moving": hm.moving };
  root.querySelectorAll("[data-x]").forEach((n) => { n.textContent = vals[n.dataset.x] ?? n.textContent; });

  // Film picker
  const select = root.querySelector("#exp-film");
  const only = root.querySelector("#exp-only-tagged");
  const src = root.querySelector("#exp-film-src");
  const table = root.querySelector("#exp-table");
  select.innerHTML = films.map((f) => `<option value="${esc(f.id)}">${esc(f.year)} · ${esc(shortTitle(f.title))}</option>`).join("");

  function renderTable() {
    const film = byId[select.value];
    src.href = film.src || "#";
    src.hidden = !film.src;
    const rows = data.shots[film.id].filter((s) => !s[F.black] && (!only.checked || s[F.place] && PRECISE.has(s[F.precision]) || s[F.event] || s[F.dating]));
    const body = rows.map((s) => {
      const place = s[F.place] && s[F.precision] !== "unknown" ? `${esc(s[F.place])}<span class="exp-prec">${esc(String(s[F.precision]).replace("_", " "))}</span>` : "";
      const notes = [s[F.event] && `<span class="exp-tag exp-tag-event">${esc(s[F.event])}</span>`, s[F.dating] && `<span class="exp-tag exp-tag-date">${esc(s[F.dating])}</span>`].filter(Boolean).join(" ");
      return `<tr>
        <td class="exp-t">${fmtTime(s[F.start])}<span>${s[F.length].toFixed(1)}s</span></td>
        <td class="exp-shot">${esc(String(s[F.scale]).replace("_", " "))}<span>${esc(String(s[F.movement]).replace("_", " "))}${s[F.transition] && !["cut", "start"].includes(s[F.transition]) ? ` · ${esc(s[F.transition].replace("_", " "))} in` : ""}</span></td>
        <td class="exp-content">${esc(s[F.content])}${notes ? `<div class="exp-notes">${notes}</div>` : ""}</td>
        <td class="exp-place">${place}</td>
      </tr>`;
    }).join("");
    table.innerHTML = `<thead><tr><th>Time</th><th>Shot</th><th>Content</th><th>Place</th></tr></thead><tbody>${body || `<tr><td colspan="4" class="exp-empty">No shots with a street-level place, event or date in this film.</td></tr>`}</tbody>`;
  }
  select.addEventListener("change", renderTable);
  only.addEventListener("change", renderTable);

  // Median shot length chart
  const chart = root.querySelector("#exp-length-chart");
  const sorted = [...films].sort((a, b) => a.median - b.median);
  const max = Math.ceil(Math.max(...sorted.map((f) => f.median)) / 5) * 5;
  chart.innerHTML = `<div class="exp-legend"><span class="exp-key exp-key-edited"></span>Edited film <span class="exp-key exp-key-hm"></span>Home movie</div>` +
    sorted.map((f) => `<button type="button" class="exp-row" data-film="${esc(f.id)}">
      <span class="exp-row-label">${esc(shortTitle(f.title))} <span>${esc(f.year)}</span></span>
      <span class="exp-row-track"><span class="exp-row-bar ${f.kind === "edited" ? "is-edited" : "is-hm"}" style="width:${(100 * f.median) / max}%"></span><span class="exp-row-val">${f.median.toFixed(1)} s</span></span>
    </button>`).join("") +
    `<div class="exp-axis"><span></span><span class="exp-axis-track">${[0, max / 2, max].map((v) => `<span>${v} s</span>`).join("")}</span></div>`;
  chart.addEventListener("click", (e) => {
    const row = e.target.closest(".exp-row");
    if (!row) return;
    select.value = row.dataset.film;
    renderTable();
    root.querySelector("#exp-shots").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  select.value = "1957_nyc_city_of_magic";
  only.checked = true;
  renderTable();
  return {};
}
