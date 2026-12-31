/* 2ools.site Brand Simulator — auto logo design from the name itself.
   Keyword -> inline SVG motif dictionary, 4 style variants, SVG/PNG download,
   logo lockup / business card / phone app icon / office sign. No external images. */
(function () {
  "use strict";
  var sel = document.getElementById("simSelect");
  var inp = document.getElementById("simInput");
  if (!sel || !inp) return;
  var root = sel.closest(".fiery-card");
  var style = "gradient";
  var current = { brand: "AgentSaur", tld: ".com" };

  var PALETTES = [
    ["#f97316", "#dc2626"], ["#f59e0b", "#ea580c"], ["#fb923c", "#be123c"],
    ["#ea580c", "#7c2d12"], ["#f43f5e", "#f97316"], ["#d97706", "#b91c1c"]
  ];
  var TAGLINES = {
    agentsaur: "AI AGENTS, HUNTED DOWN", platforms: "WE BUILD PLATFORMS",
    rareple: "RARE FINDS, REAL PEOPLE", mexai: "AI, HECHO EN MÉXICO",
    tshi: "SHOP IT. LOVE IT.", ceiz: "SHORT. SHARP. YOURS.",
    cexyz: "TRADE THE NEXT GEN", cryptolays: "LAYERS OF CRYPTO"
  };
  /* Motif paths, viewBox 0 0 48 48, stroked. */
  var MOTIFS = {
    dino: "M7 36 L11 22 L18 12 L31 9 L41 13 L35 18 L39 25 L31 25 L29 36 L24 36 L23 29 L17 36 Z M30 13.5 a1.7 1.7 0 1 0 .01 0 M22 22 L25 27 L22 33 L19 27 Z",
    gem: "M14 8 H34 L43 19 L24 42 L5 19 Z M14 8 L19 19 L24 42 L29 19 L34 8 M5 19 H43",
    layers: "M24 6 L42 15 L24 24 L6 15 Z M8 23 L24 31 L40 23 L42 26 L24 35 L6 26 Z M8 32 L24 40 L40 32 L42 35 L24 44 L6 35 Z",
    cactus: "M21 42 V14 a3 3 0 0 1 6 0 V42 M21 24 H15 a3 3 0 0 1 -3 -3 V16 M27 30 h6 a3 3 0 0 0 3 -3 v-5 M15 42 h18 M24 8 v3 M33 10 l2 -2",
    robot: "M13 16 h22 v20 a4 4 0 0 1 -4 4 H17 a4 4 0 0 1 -4 -4 Z M24 16 V8 M19 8 h10 M19 26 a2 2 0 1 0 .01 0 M29 26 a2 2 0 1 0 .01 0 M19 33 h10 M9 24 v6 M39 24 v6",
    circuit: "M24 24 a5 5 0 1 0 .01 0 M24 19 V8 M24 29 v11 M19 24 H8 M29 24 h11 M8 8 h8 M32 40 h8 M40 8 v8 M8 40 v-8",
    bag: "M10 16 H38 L36 42 H12 Z M17 16 a7 7 0 0 1 14 0",
    swap: "M14 12 a13 13 0 0 1 20 4 M34 36 a13 13 0 0 1 -20 -4 M35 8 v9 h-9 M13 40 v-9 h9",
    coin: "M24 6 a18 18 0 1 0 .01 0 M24 15 a9 9 0 1 0 .01 0 M24 20 v8 M20.5 22 h6 a2.4 2.4 0 0 1 0 4.8 h-5",
    cloud: "M15 38 a8 8 0 0 1 -1 -15.8 A11 11 0 0 1 35 18 a8.5 8.5 0 0 1 1 20 Z",
    hex: "M24 5 L41 14.5 V33.5 L24 43 L7 33.5 V14.5 Z M24 16 l7 4 v8 l-7 4 -7 -4 v-8 Z",
    health: "M20 8 h8 v12 h12 v8 H28 v12 h-8 V28 H8 v-8 h12 Z",
    leaf: "M40 8 C22 10 10 20 9 38 C27 37 39 26 40 8 Z M9 38 C16 28 26 18 37 12",
    food: "M15 6 v14 M10 6 v8 a5 5 0 0 0 10 0 V6 M15 20 v22 M34 6 c-4 6 -4 14 0 18 v18 M34 6 v36",
    chart: "M7 41 H42 M11 34 L20 24 L27 29 L38 13 M31 12 H39 V20",
    plane: "M42 24 L8 38 L15 25 L8 12 Z M15 25 H42 M24 19 l4 -8 M24 31 l4 8",
    compass: "M24 5 a19 19 0 1 0 .01 0 M31 17 L27 27 L17 31 L21 21 Z",
    music: "M18 36 V12 l20 -4 v22 M18 36 a5 4 0 1 0 .01 0 M38 30 a5 4 0 1 0 .01 0",
    bolt: "M27 3 L10 28 H21 L17 45 L38 18 H26 Z",
    rocket: "M24 4 C31 11 34 19 33 28 L24 35 L15 28 C14 19 17 11 24 4 Z M24 35 v7 M15 28 l-5 8 7 -2 M33 28 l5 8 -7 -2 M24 17 a3.5 3.5 0 1 0 .01 0",
    shield: "M24 4 L40 10 V23 C40 34 33 41 24 45 C15 41 8 34 8 23 V10 Z M17 24 L22 29 L32 18",
    home: "M8 22 L24 8 L40 22 M13 19 V40 H35 V19 M20 40 V29 h8 v11",
    car: "M8 32 l4 -12 a4 4 0 0 1 4 -3 h16 a4 4 0 0 1 4 3 l4 12 M7 32 h34 v7 H7 Z M14 39 a3.5 3.5 0 1 0 .01 0 M34 39 a3.5 3.5 0 1 0 .01 0",
    camera: "M7 17 h9 l3 -5 h10 l3 5 h9 v22 H7 Z M24 33 a6.5 6.5 0 1 0 .01 0",
    chat: "M8 10 h32 v22 H24 l-9 8 v-8 H8 Z M15 21 h18 M15 26 h11",
    book: "M12 7 h24 v34 H12 Z M12 7 a3 3 0 0 0 -3 3 v28 a3 3 0 0 0 3 3 M18 15 h12 M18 21 h12",
    game: "M13 17 h22 a9 9 0 0 1 9 9 c0 5 -4 8 -8 6 l-4 -3 H16 l-4 3 c-4 2 -8 -1 -8 -6 a9 9 0 0 1 9 -9 Z M16 23 v6 M13 26 h6 M32 24 a1.6 1.6 0 1 0 .01 0 M37 29 a1.6 1.6 0 1 0 .01 0",
    paw: "M24 27 a8 7 0 1 0 .01 0 M12 20 a3.4 4.4 0 1 0 .01 0 M19 13 a3.4 4.4 0 1 0 .01 0 M29 13 a3.4 4.4 0 1 0 .01 0 M36 20 a3.4 4.4 0 1 0 .01 0",
    sun: "M24 15 a9 9 0 1 0 .01 0 M24 4 v5 M24 39 v5 M4 24 h5 M39 24 h5 M10 10 l3.5 3.5 M34.5 34.5 L38 38 M38 10 l-3.5 3.5 M13.5 34.5 L10 38",
    wave: "M4 18 C11 8 17 8 24 18 C31 28 37 28 44 18 M4 32 C11 22 17 22 24 32 C31 42 37 42 44 32",
    crown: "M7 36 L10 15 L19 24 L24 11 L29 24 L38 15 L41 36 Z M9 41 h30",
    key: "M17 31 a10 10 0 1 1 10 -10 M24 24 L41 7 M34 14 l6 6 M29 19 l5 5",
    orbit: "M24 24 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M6 31 a20 8 -25 1 0 36 -13 a20 8 -25 1 0 -36 13",
    spark: "M24 4 L28 18 L42 24 L28 30 L24 44 L20 30 L6 24 L20 18 Z",
    cube: "M24 5 L41 14 V34 L24 43 L7 34 V14 Z M7 14 L24 23 L41 14 M24 23 V43"
  };
  /* keyword -> motif, checked in order */
  var KEYWORDS = [
    [/saur|dino|rex|jurassic/, "dino"],
    [/rare|gem|jewel|diamond|crystal|ple\b/, "gem"],
    [/platform|agency|studio|stack|layers|podium/, "layers"],
    [/mex|cactus|sombrero|taco|latam/, "cactus"],
    [/agent|robot|bot|copilot|assistant/, "robot"],
    [/\bai\b|neuro|brain|circuit|synth|cogni|mexai/, "circuit"],
    [/shop|store|tshi|cart|mart|goods|boutique/, "bag"],
    [/ceiz|cexyz|exchange|swap|trade|convert/, "swap"],
    [/crypto|coin|token|chain|bitcoin|defi|web3/, "coin"],
    [/cloud|sky|host|server/, "cloud"],
    [/tech|data|code|dev|soft|hex|pixel|byte/, "hex"],
    [/health|med|care|clinic|vital|well/, "health"],
    [/leaf|green|eco|nature|plant|organic/, "leaf"],
    [/food|eat|kitchen|chef|taste|fork/, "food"],
    [/fin|pay|bank|capital|invest|money|ledger/, "chart"],
    [/travel|trip|fly|tour|voyage/, "plane"],
    [/compass|map|guide|north|atlas/, "compass"],
    [/music|song|audio|tune|beat|sound/, "music"],
    [/fast|bolt|zip|quick|flash|energy|power/, "bolt"],
    [/rocket|launch|space|orbit|astro|nova/, "rocket"],
    [/shield|secure|safe|guard|protect/, "shield"],
    [/home|house|estate|roof|nest/, "home"],
    [/car|auto|drive|motor|wheel/, "car"],
    [/photo|camera|lens|snap|image/, "camera"],
    [/chat|talk|message|social|connect/, "chat"],
    [/book|learn|edu|study|school|read/, "book"],
    [/game|play|quest|arcade/, "game"],
    [/pet|paw|dog|cat|animal/, "paw"],
    [/sun|solar|bright|shine|glow/, "sun"],
    [/wave|sea|ocean|surf|aqua|water/, "wave"],
    [/crown|king|royal|elite|premium|lux/, "crown"],
    [/key|lock|access|vault/, "key"],
    [/spark|star|magic|dream/, "spark"]
  ];
  function motifFor(brand) {
    var b = brand.toLowerCase();
    for (var i = 0; i < KEYWORDS.length; i++) if (KEYWORDS[i][0].test(b)) return KEYWORDS[i][1];
    return null; /* monogram fallback */
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function initials(brand) {
    var parts = brand.replace(/([a-z])([A-Z])/g, "$1 $2").split(/[\s-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return brand.slice(0, 2).toUpperCase();
  }
  function splitWord(brand) {
    var m = brand.match(/^([A-Z]?[a-z]+|[A-Z]+(?=[A-Z][a-z]))([A-Z].*)?$/);
    if (m && m[2]) return [m[1], m[2]];
    var mid = Math.ceil(brand.length / 2);
    return [brand.slice(0, mid), brand.slice(mid)];
  }
  var uid = 0;
  function markSVG(brand, withMono, forExport) {
    var h = hash(brand.toLowerCase());
    var pal = PALETTES[h % PALETTES.length];
    var id = "simg" + (++uid);
    var motif = motifFor(brand);
    var inner, bg, stroke;
    if (style === "minimal") {
      bg = '<rect x="1.5" y="1.5" width="45" height="45" rx="12" fill="none" stroke="' + pal[0] + '" stroke-width="2.5"/>';
      stroke = pal[0];
    } else if (style === "dark") {
      bg = '<rect x="1" y="1" width="46" height="46" rx="12" fill="#0b0f16" stroke="' + pal[0] + '" stroke-width="1.5"/>';
      stroke = pal[0];
    } else if (style === "badge") {
      bg = '<circle cx="24" cy="24" r="22.5" fill="url(#' + id + ')"/><circle cx="24" cy="24" r="18.5" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.4" stroke-dasharray="3 3"/>';
      stroke = "#fff";
    } else {
      bg = '<rect x="1" y="1" width="46" height="46" rx="12" fill="url(#' + id + ')"/>'
         + '<rect x="1" y="1" width="46" height="23" rx="12" fill="rgba(255,255,255,.14)"/>';
      stroke = "#fff";
    }
    if (motif) {
      var ty = withMono ? 4 : 7, sc = withMono ? 0.6 : 0.71;
      inner = '<g transform="translate(' + (24 - 24 * sc) + "," + ty + ") scale(" + sc + ')" fill="none" stroke="' + stroke
        + '" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="' + MOTIFS[motif] + '"/></g>';
    } else {
      inner = '<text x="24" y="' + (withMono ? 30 : 33) + '" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="900" font-size="'
        + (withMono ? 19 : 22) + '" fill="' + stroke + '" letter-spacing="1">' + esc(initials(brand)) + "</text>"
        + '<circle cx="37" cy="11" r="3" fill="' + (style === "gradient" || style === "badge" ? "#fff" : pal[1]) + '"/>';
    }
    var mono = (withMono && motif)
      ? '<text x="24" y="43.5" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="900" font-size="9.5" fill="'
        + (style === "minimal" || style === "dark" ? pal[0] : "rgba(255,255,255,.95)") + '" letter-spacing="1.5">' + esc(initials(brand)) + "</text>"
      : "";
    var size = forExport ? ' width="512" height="512"' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"' + size + ' class="sim-mark-svg" role="img" aria-label="' + esc(brand) + ' logo mark">'
      + '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">'
      + '<stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>'
      + bg + inner + mono + "</svg>";
  }
  function qrPattern(brand) {
    var h = hash(brand.toLowerCase() + "qr"), cells = "";
    for (var i = 0; i < 49; i++) {
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var corner = (i < 3 || (i % 7) < 3) && i < 21;
      cells += '<span class="' + ((h >> 16) % 2 || corner ? "on" : "") + '"></span>';
    }
    return cells;
  }
  function render(raw) {
    var v = (raw || "").trim();
    if (!v) v = sel.value;
    v = v.replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
    var dot = v.lastIndexOf(".");
    var brand = dot > 0 ? v.slice(0, dot) : v;
    var tld = dot > 0 ? v.slice(dot).toLowerCase() : ".com";
    brand = brand.replace(/[^A-Za-z0-9-]/g, "") || "Brand";
    current = { brand: brand, tld: tld };
    var parts = splitWord(brand);
    var wordmark = esc(parts[0]) + '<span class="sim-word-accent">' + esc(parts[1]) + "</span>";
    root.querySelectorAll('[data-sim="brand"]').forEach(function (e) { e.textContent = brand; });
    root.querySelectorAll('[data-sim="wordmark"]').forEach(function (e) { e.innerHTML = wordmark; });
    root.querySelectorAll('[data-sim="tld"]').forEach(function (e) { e.textContent = tld; });
    root.querySelectorAll('[data-sim="domain"]').forEach(function (e) { e.textContent = (brand + tld).toLowerCase(); });
    root.querySelectorAll('[data-sim="email"]').forEach(function (e) { e.textContent = "hello@" + (brand + tld).toLowerCase(); });
    root.querySelectorAll('[data-sim="tagline"]').forEach(function (e) {
      e.textContent = TAGLINES[brand.toLowerCase()] || (brand.toUpperCase() + " " + tld.toUpperCase());
    });
    root.querySelectorAll("[data-sim-mark]").forEach(function (e) {
      e.innerHTML = markSVG(brand, e.getAttribute("data-sim-mark") === "mono");
    });
    root.querySelectorAll('[data-sim="qr"]').forEach(function (e) { e.innerHTML = qrPattern(brand); });
    root.querySelectorAll('[data-sim="app-label"]').forEach(function (e) {
      e.textContent = brand.length > 10 ? brand.slice(0, 9) + "…" : brand;
    });
  }
  /* style variants */
  root.querySelectorAll("[data-sim-style]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      style = btn.getAttribute("data-sim-style");
      root.querySelectorAll("[data-sim-style]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("border-orange-500", on);
        b.classList.toggle("text-orange-300", on);
        b.classList.toggle("bg-orange-600/10", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      render(inp.value || sel.value);
    });
  });
  /* downloads */
  function saveBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }
  var dlSvg = root.querySelector("[data-sim-download='svg']");
  var dlPng = root.querySelector("[data-sim-download='png']");
  if (dlSvg) dlSvg.addEventListener("click", function () {
    var svg = markSVG(current.brand, true, true);
    saveBlob(new Blob([svg], { type: "image/svg+xml" }), current.brand.toLowerCase() + "-logo.svg");
  });
  if (dlPng) dlPng.addEventListener("click", function () {
    var svg = markSVG(current.brand, true, true);
    var img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = 512; c.height = 512;
      c.getContext("2d").drawImage(img, 0, 0, 512, 512);
      if (c.toBlob) c.toBlob(function (b) { if (b) saveBlob(b, current.brand.toLowerCase() + "-logo.png"); }, "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
  sel.addEventListener("change", function () { inp.value = ""; render(sel.value); });
  inp.addEventListener("input", function () { render(inp.value); });
  render(sel.value);
  window.BrandSim = { render: render, markSVG: markSVG, motifFor: motifFor };
})();
