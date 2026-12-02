// Historical Streetview edition of the HistoryProblems watercolor atlas.
// The paper bounds and collision-aware label placement match its world plate.
const bounds = { west: -180, east: 180, north: 84, south: -76 };
const home = { lon: 0, lat: 10 };
const levels = [1, 1.8, 3.2, 5.6, 9];
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
const plate = new URL("./world.webp", import.meta.url).href;
const detailPlate = new URL("./world-detail.webp", import.meta.url).href;

function svg(tag, attributes, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text != null) node.textContent = text;
  return node;
}

function intersects(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// Choose a free position around the dot. Crowded priority labels can use a
// leader; a background label can yield when the available space is too small.
function placeLabel(p, width, height, occupied, w, h, important) {
  const offsets = [
    [9, -11],
    [-9, -11],
    [10, 11],
    [-10, 11],
    [10, 0],
    [-10, 0],
    [0, -17],
    [0, 18],
  ];
  if (important) {
    for (const dy of [-28, 28, -42, 42, -58, 58]) offsets.push([12, dy], [-12, dy], [0, dy]);
  }
  for (const [dx, dy] of offsets) {
    const x = p.x + dx - (dx < 0 ? width : dx === 0 ? width / 2 : 0);
    const box = { x: x - 2, y: p.y + dy - height / 2 - 2, w: width + 4, h: height + 4 };
    if (box.x < 5 || box.y < 5 || box.x + box.w > w - 5 || box.y + box.h > h - 5) continue;
    if (occupied.some((other) => intersects(box, other))) continue;
    occupied.push(box);
    return { x, y: p.y + dy, leader: Math.abs(dy) > 22 };
  }
}

const locationKey = (c) => JSON.stringify([c.city, c.country]);
const count = (n, word) => n + " " + word + (n === 1 ? "" : "s");

function collectCities(films, coordinates) {
  const cities = new Map();
  for (const f of films) {
    if (!f.usable_frames) continue;
    const key = locationKey(f);
    const point = coordinates.get(key) || f;
    if (!Number.isFinite(point.lon) || !Number.isFinite(point.lat)) continue;
    let c = cities.get(key);
    if (!c) {
      c = {
        key,
        city: f.city,
        country: f.country,
        lon: point.lon,
        lat: point.lat,
        films: 0,
        first: f.year,
        last: f.year,
        hatted: 0,
        bare: 0,
      };
      cities.set(key, c);
    }
    c.films++;
    c.last = Math.max(c.last, f.year);
    c.hatted += f.counts.men_hatted;
    c.bare += f.counts.men_bareheaded;
    if (!c.still || f.year < c.first) {
      c.first = f.year;
      const frame = f.frames.find((fr) => fr.usable_outdoor_street);
      c.still = frame?.rel_path;
      c.title = f.title;
    }
  }
  return [...cities.values()].sort(
    (a, b) => b.films - a.films || a.city.localeCompare(b.city) || a.country.localeCompare(b.country),
  );
}

// Merge the nearest overlapping pair. Group in projected space before clipping
// to the window, so a pan never changes which locations belong together.
function groupCities(cities, sx, sy, gap) {
  const groups = cities.map((c) => ({ members: [c], lon: c.lon, lat: c.lat, films: c.films }));
  while (true) {
    let nearest = gap * gap;
    let left, right;
    for (let i = 0; i < groups.length; i++) {
      const a = groups[i];
      for (let j = i + 1; j < groups.length; j++) {
        const b = groups[j];
        const d = ((a.lon - b.lon) * sx) ** 2 + ((a.lat - b.lat) * sy) ** 2;
        if (d >= nearest) continue;
        nearest = d;
        left = i;
        right = j;
      }
    }
    if (left === undefined) break;
    const a = groups[left],
      b = groups[right];
    const total = a.members.length + b.members.length;
    a.lon += ((b.lon - a.lon) * b.members.length) / total;
    a.lat += ((b.lat - a.lat) * b.members.length) / total;
    a.members.push(...b.members);
    a.films += b.films;
    groups.splice(right, 1);
  }
  for (const group of groups) {
    group.members.sort((a, b) => b.films - a.films || a.city.localeCompare(b.city));
    group.us = group.members.reduce((sum, c) => sum + (c.country === "USA" ? c.films : 0), 0);
  }
  return groups.sort((a, b) => b.films - a.films);
}

export function createFilmAtlas(panel, catalogue, openCity) {
  const plot = panel.querySelector(".atlas-plot");
  const peek = panel.querySelector(".atlas-peek");
  const info = panel.querySelector(".atlas-info");
  const picker = panel.querySelector("[data-atlas-city]");
  const buttons = Object.fromEntries(
    [...panel.querySelectorAll("[data-atlas-action]")].map((b) => [b.dataset.atlasAction, b]),
  );
  const coordinates = new Map((catalogue || []).map((c) => [locationKey(c), c]));
  const ctx = document.createElement("canvas").getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let cities = [],
    groups = [],
    lastFilms,
    layoutKey,
    width,
    height,
    sx,
    sy;
  let level = 0,
    center = { ...home },
    drag,
    suppressClick = false,
    pinned = false,
    infoPinned = false;
  let drawFrame, inspected;
  const project = (lon, lat) => ({
    x: width / 2 + (lon - center.lon) * sx,
    y: height / 2 - (lat - center.lat) * sy,
  });

  function closePeek() {
    if (peek.contains(document.activeElement)) plot.focus({ preventScroll: true });
    pinned = false;
    inspected = null;
    peek.hidden = true;
    peek.replaceChildren();
    const hot = plot.querySelector(".is-hot");
    hot?.removeAttribute("aria-describedby");
    hot?.classList.remove("is-hot");
  }

  function cityLabel(group) {
    const top = group.members[0];
    if (group.members.length === 1) return top.city;
    if (group.members.every((c) => c.city === top.city)) return top.city;
    if (top.films >= group.films * 0.58 && top.films >= 5) return top.city + " area";
    return "";
  }

  function draw() {
    const w = plot.clientWidth,
      h = plot.clientHeight;
    if (!w || !h) return;
    width = w;
    height = h;
    sx = (w / 360) * levels[level];
    sy = (h / 136) * levels[level];
    center.lon = clamp(center.lon, bounds.west + w / (2 * sx), bounds.east - w / (2 * sx));
    center.lat = clamp(center.lat, bounds.south + h / (2 * sy), bounds.north - h / (2 * sy));
    const key = [w, h, level].join("/");
    if (key !== layoutKey) {
      layoutKey = key;
      groups = groupCities(cities, sx, sy, w < 600 ? 28 : 30);
    }
    const nw = project(bounds.west, bounds.north);
    const layer = svg("g", { class: "atlas-world" });
    const image = { x: nw.x, y: nw.y, width: 360 * sx, height: 160 * sy, preserveAspectRatio: "none" };
    layer.append(svg("image", { ...image, href: plate }));
    if (level) layer.append(svg("image", { ...image, href: detailPlate }));
    const visible = groups
      .map((g, i) => ({ ...g, i, ...project(g.lon, g.lat) }))
      .filter((g) => g.x >= 0 && g.x <= w && g.y >= 0 && g.y <= h);
    const occupied = visible.map((g) => ({ x: g.x - 9, y: g.y - 9, w: 18, h: 18 }));
    occupied.push({ x: w - 46, y: 0, w: 46, h: 46 }, { x: 0, y: 0, w: 40, h: 48 });
    if (level) occupied.push({ x: 5, y: h - 37, w: 92, h: 32 });
    const names = svg("g", { class: "atlas-names", "aria-hidden": true });
    const pins = svg("g", {});
    let labelCount = 0;
    for (const g of visible) {
      const n = g.members.length,
        city = g.members[0];
      const r = n > 1 ? Math.min(15, 9 + Math.sqrt(n)) : Math.min(11, 3.2 + Math.sqrt(g.films) * 1.38);
      const pin = svg("g", {
        class: "atlas-pin",
        "data-pin": g.i,
        tabindex: 0,
        role: "button",
        "aria-label":
          n > 1
            ? count(n, "location") + " near " + city.city + ", " + count(g.films, "film")
            : "Open " + count(g.films, "film") + " from " + city.city + ", " + city.country,
        transform: "translate(" + g.x + " " + g.y + ")",
      });
      pin.append(
        svg("circle", { class: "atlas-hit", r: Math.max(13, r + 3) }),
        svg("circle", { class: "atlas-focus", r: r + 3.5 }),
      );
      const color = g.us === g.films ? "var(--teal)" : "var(--vermilion)";
      if (n === 1) {
        pin.append(svg("circle", { class: "atlas-single", r, fill: color }));
      } else {
        pin.append(svg("circle", { class: "atlas-cluster", r, stroke: color }));
        if (g.us && g.us < g.films) {
          const share = (100 * g.us) / g.films;
          pin.append(
            svg("circle", {
              r,
              fill: "none",
              stroke: "var(--teal)",
              "stroke-width": 2.4,
              pathLength: 100,
              "stroke-dasharray": share + " " + (100 - share),
              transform: "rotate(-90)",
            }),
          );
        }
        pin.append(svg("text", { class: "atlas-number", "text-anchor": "middle", dy: ".34em" }, n));
      }
      pins.append(pin);
      const name = cityLabel(g);
      const budget = w < 550 ? 6 : 15;
      if (!name || labelCount >= budget) continue;
      ctx.font = "600 12px Arial";
      const loc = placeLabel(g, ctx.measureText(name).width, 12, occupied, w, h, g.films >= 5);
      if (!loc) continue;
      if (loc.leader)
        names.append(
          svg("line", {
            class: "atlas-leader",
            x1: g.x,
            y1: g.y,
            x2: clamp(g.x, loc.x, loc.x + ctx.measureText(name).width),
            y2: loc.y,
          }),
        );
      names.append(
        svg(
          "text",
          { class: "atlas-city", "data-pin": g.i, x: loc.x, y: loc.y, "dominant-baseline": "central" },
          name,
        ),
      );
      labelCount++;
    }
    const geography = [
      ["Pacific Ocean", -137, -12],
      ["Atlantic Ocean", -35, 18],
      ["Indian Ocean", 76, -19],
      ["Africa", 16, 19, "land"],
      ["Asia", 87, 55, "land"],
      ["Australia", 134, -25, "land"],
      ["North America", -105, 57, "land"],
      ["South America", -55, -7, "land"],
    ];
    for (const [name, lon, lat, type] of geography) {
      const p = project(lon, lat);
      const size = w < 550 ? 12 : 17;
      const land = type === "land";
      if (land && (w < 650 || level > 1)) continue;
      ctx.font = land ? "13px Georgia" : "italic " + size + "px Georgia";
      const tw = ctx.measureText(name).width + (land ? name.length * 1.7 : 0) + 6;
      const box = { x: p.x - tw / 2, y: p.y - size / 2, w: tw, h: size };
      if (
        box.x < 5 ||
        box.x + tw > w - 5 ||
        box.y < 5 ||
        box.y + size > h - 5 ||
        occupied.some((b) => intersects(box, b))
      )
        continue;
      occupied.push(box);
      names.prepend(
        svg(
          "text",
          {
            class: land ? "atlas-land" : "atlas-water",
            x: p.x,
            y: p.y,
            "font-size": land ? 13 : size,
            "text-anchor": "middle",
          },
          name,
        ),
      );
    }
    layer.append(names, pins);
    const north = svg("g", { class: "atlas-north", transform: "translate(20 21)", "aria-hidden": true });
    north.append(
      svg("text", { "text-anchor": "middle" }, "N"),
      svg("path", { d: "M0 4 L-3.4 15 L0 13 L3.4 15 Z" }),
    );
    plot.setAttribute("viewBox", "0 0 " + w + " " + h);
    plot.replaceChildren(layer, north);
    if (level) {
      const scaleLat = center.lat - (height / 2 - 14) / sy;
      const pixelsPerKm = sx / (111.32 * Math.cos((scaleLat * Math.PI) / 180));
      const km = [5000, 2000, 1000, 500, 200, 100, 50].find((n) => n * pixelsPerKm <= 76);
      if (km) {
        const scale = svg("g", {
          class: "atlas-scale",
          transform: "translate(15 " + (height - 14) + ")",
          "aria-hidden": true,
        });
        scale.append(
          svg("path", { d: "M0 -3 V0 H" + km * pixelsPerKm + " v-3" }),
          svg("text", { y: -7 }, km + " km"),
        );
        plot.append(scale);
      }
    }
    plot.classList.toggle("can-pan", level > 0);
    buttons.out.disabled = buttons.reset.disabled = level === 0;
    buttons.in.disabled = level === levels.length - 1 || !cities.length;
  }

  function zoom(next, destination) {
    next = clamp(next, 0, levels.length - 1);
    if (next === level || !width) return;
    closePeek();
    info.open = infoPinned = false;
    const old = center,
      oldX = sx,
      oldY = sy;
    level = next;
    center = { ...(next === 0 ? home : destination || center) };
    draw();
    if (reduced.matches) return;
    const scale = oldX / sx;
    const tx = ((1 - scale) * width) / 2 + (center.lon - old.lon) * oldX;
    const ty = ((1 - scale) * height) / 2 - (center.lat - old.lat) * oldY;
    plot
      .querySelector(".atlas-world")
      .animate(
        [{ transform: "matrix(" + [scale, 0, 0, scale, tx, ty].join(",") + ")" }, { transform: "none" }],
        { duration: 230, easing: "cubic-bezier(.2,.75,.25,1)" },
      );
  }

  function showGroup(g, choose = false) {
    if ((pinned && !choose) || (inspected === g && pinned === choose)) return;
    closePeek();
    inspected = g;
    pinned = choose;
    const city = g.members[0],
      many = g.members.length > 1;
    const years = city.first === city.last ? city.first : city.first + "–" + city.last;
    const title = document.createElement("strong");
    title.textContent = many
      ? count(g.members.length, "location") + " · " + count(g.films, "film")
      : city.city + ", " + city.country;
    const body = document.createElement("div");
    body.append(title);
    if (choose) {
      const list = document.createElement("div");
      list.className = "atlas-choices";
      for (const c of g.members) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = c.city + ", " + c.country + " · " + count(c.films, "film");
        b.addEventListener("click", () => {
          closePeek();
          openCity(c);
        });
        list.append(b);
      }
      body.append(list);
    } else {
      const detail = document.createElement("p");
      if (many) {
        const example = g.members.slice(0, 3).map((c) => c.city);
        detail.textContent = [...new Set(example)].join(", ") + (g.members.length > 3 ? "…" : "");
      } else {
        detail.textContent = "View " + count(city.films, "film") + " · " + years;
        const hats = city.hatted + city.bare;
        const stat = document.createElement("p");
        stat.textContent = hats
          ? `${Math.round(100 * city.hatted / hats)}% hatted (${hats} ${hats === 1 ? "man" : "men"})`
          : "No hat-coded men";
        body.append(detail, stat);
      }
      if (many) body.append(detail);
      if (city.still && !many) {
        const img = document.createElement("img");
        img.src = city.still;
        img.alt = city.title + " (" + city.first + ")";
        peek.append(img);
      }
    }
    peek.append(body);
    peek.hidden = false;
    peek.classList.toggle("is-picker", choose);
    const p = project(g.lon, g.lat);
    peek.style.left = clamp(p.x - peek.offsetWidth / 2, 6, width - peek.offsetWidth - 6) + "px";
    const below = p.y + 16;
    peek.style.top =
      clamp(
        below + peek.offsetHeight < height - 5 ? below : p.y - peek.offsetHeight - 16,
        5,
        height - peek.offsetHeight - 5,
      ) + "px";
    const hot = plot.querySelector('.atlas-pin[data-pin="' + groups.indexOf(g) + '"]');
    hot?.classList.add("is-hot");
    hot?.setAttribute("aria-describedby", peek.id);
    if (choose) peek.querySelector("button")?.focus({ preventScroll: true });
  }

  const hit = (e) => {
    const pin = e.target.closest("[data-pin]");
    return pin && groups[Number(pin.dataset.pin)];
  };
  function activate(g) {
    if (g.members.length === 1) {
      closePeek();
      openCity(g.members[0]);
      return;
    }
    if (level === levels.length - 1) {
      showGroup(g, true);
      return;
    }
    zoom(Math.min(level + 2, levels.length - 1), g);
  }
  plot.addEventListener("click", (e) => {
    const g = hit(e);
    if (!suppressClick && g) activate(g);
  });
  plot.addEventListener("pointerover", (e) => {
    const g = hit(e);
    if (g && e.pointerType === "mouse" && !drag && !info.open) showGroup(g);
  });
  plot.addEventListener("pointerout", (e) => {
    if (!pinned && hit(e) && !e.relatedTarget?.closest?.("[data-pin]")) closePeek();
  });
  plot.addEventListener("focusin", (e) => {
    const g = hit(e);
    if (g) showGroup(g);
  });
  plot.addEventListener("focusout", () => {
    if (!pinned) closePeek();
  });
  plot.addEventListener("keydown", (e) => {
    const g = hit(e);
    if (g && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      activate(g);
      if (!pinned && g.members.length > 1) plot.focus({ preventScroll: true });
      return;
    }
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (dir && level) {
      e.preventDefault();
      closePeek();
      center.lon += (dir[0] * width * 0.18) / sx;
      center.lat += (dir[1] * height * 0.18) / sy;
      draw();
      plot.focus({ preventScroll: true });
    }
  });
  buttons.in.onclick = () => zoom(level + 1);
  buttons.out.onclick = () => zoom(level - 1);
  buttons.reset.onclick = () => zoom(0);
  picker.addEventListener("change", () => {
    const city = cities.find((c) => c.key === picker.value);
    if (city) {
      closePeek();
      openCity(city);
    }
    picker.value = "";
  });

  plot.addEventListener("pointerdown", (e) => {
    suppressClick = false;
    if (level && e.isPrimary && e.button === 0)
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lon: center.lon, lat: center.lat };
  });
  plot.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!suppressClick && Math.hypot(dx, dy) < 5) return;
    if (!suppressClick) {
      plot.setPointerCapture(e.pointerId);
      closePeek();
    }
    suppressClick = true;
    center = { lon: drag.lon - dx / sx, lat: drag.lat + dy / sy };
    if (!drawFrame)
      drawFrame = requestAnimationFrame(() => {
        drawFrame = 0;
        draw();
      });
  });
  const finishDrag = () => {
    drag = null;
  };
  window.addEventListener("pointerup", finishDrag);
  plot.addEventListener("pointercancel", finishDrag);
  plot.addEventListener("lostpointercapture", finishDrag);

  const summary = info.querySelector("summary");
  const openInfo = () => {
    closePeek();
    info.open = true;
  };
  info.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") openInfo();
  });
  info.addEventListener("pointerleave", () => {
    if (!infoPinned && !info.contains(document.activeElement)) info.open = false;
  });
  info.addEventListener("focusin", openInfo);
  info.addEventListener("focusout", (e) => {
    if (!info.contains(e.relatedTarget)) info.open = infoPinned = false;
  });
  summary.addEventListener("click", (e) => {
    e.preventDefault();
    infoPinned = !infoPinned;
    info.open = infoPinned;
  });
  document.addEventListener("pointerdown", (e) => {
    if (!info.contains(e.target)) info.open = infoPinned = false;
    if (pinned && !peek.contains(e.target)) closePeek();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (info.open && info.contains(document.activeElement)) summary.focus({ preventScroll: true });
    info.open = infoPinned = false;
    closePeek();
  });
  new ResizeObserver(() => {
    closePeek();
    draw();
  }).observe(plot);
  return {
    update(films) {
      if (films === lastFilms) return;
      lastFilms = films;
      closePeek();
      cities = collectCities(films, coordinates);
      layoutKey = null;
      level = 0;
      center = { ...home };
      picker.replaceChildren(new Option("Find a city…", ""));
      for (const c of [...cities].sort(
        (a, b) => a.city.localeCompare(b.city) || a.country.localeCompare(b.country),
      ))
        picker.add(new Option(c.city + ", " + c.country + " (" + c.films + ")", c.key));
      picker.disabled = !cities.length;
      const countries = new Set(cities.map((c) => c.country)).size;
      const nFilms = cities.reduce((sum, c) => sum + c.films, 0);
      panel.querySelector("#map-summary-label").textContent =
        count(nFilms, "usable film") +
        " · " +
        count(cities.length, "location") +
        " · " +
        countries +
        (countries === 1 ? " country" : " countries");
      panel.querySelector(".atlas-empty").hidden = !!cities.length;
      draw();
    },
  };
}
