// ============================================================================
// EUCLID'S ELEMENTS DEDUCTIVE ATLAS & AUDIT HUB — APP CONTROLLER (v1.0.0)
// Zero-dependency interactive DAG viewer, inspector, auditor, and exporter.
// ============================================================================
"use strict";

const STATE = {
  topView: "ATLAS",       // ATLAS | BOOK | AUDIT
  activeBook: "I",        // I..XV
  selectedId: "BookI",
  focusMode: "FULL",      // FULL | DIRECT | CONE
  showDiagrams: true,
  diagramStyle: "byrne",  // byrne | blueprint
  showFormalGaps: true,
  showP5Boundary: false,
  bookXCluster: "ALL",    // ALL | A..F
  inspTab: "lean",        // lean | overview | eco
  auditTab: "progress",   // progress | auto | errata | bib
  exportTab: "book",      // book | all | mathlib
  view: { tx: 24, ty: 24, scale: 1 },
  errata: [],
};

const UI_STORE_KEY = "euclid-atlas.ui.v1";
const UI_PREFS = { dock: "right", width: 440, height: 260 };
try {
  const savedUi = JSON.parse(localStorage.getItem(UI_STORE_KEY) || "null");
  if (savedUi && typeof savedUi === "object") {
    if (savedUi.dock === "bottom" || savedUi.dock === "right") UI_PREFS.dock = savedUi.dock;
    if (Number.isFinite(savedUi.width)) UI_PREFS.width = Math.min(780, Math.max(280, savedUi.width));
    if (Number.isFinite(savedUi.height)) UI_PREFS.height = Math.min(540, Math.max(170, savedUi.height));
  }
} catch {
  // Ignore storage restrictions
}
function saveUiPrefs() {
  try { localStorage.setItem(UI_STORE_KEY, JSON.stringify(UI_PREFS)); } catch {}
}
function applyInspectorLayout() {
  const ws = document.getElementById("dag-workspace");
  const dockBtn = document.getElementById("stage-dock-btn");
  if (!ws) return;
  ws.classList.toggle("is-dock-bottom", UI_PREFS.dock === "bottom");
  ws.style.setProperty("--insp-width", `${UI_PREFS.width}px`);
  ws.style.setProperty("--insp-height", `${UI_PREFS.height}px`);
  if (dockBtn) {
    dockBtn.textContent = UI_PREFS.dock === "bottom" ? "→ Right" : "↓ Bottom";
    dockBtn.title = UI_PREFS.dock === "bottom" ? "Dock inspector to right" : "Dock inspector to bottom";
  }
}
function toggleInspectorDock() {
  UI_PREFS.dock = UI_PREFS.dock === "bottom" ? "right" : "bottom";
  saveUiPrefs();
  applyInspectorLayout();
  requestAnimationFrame(fitView);
}
function copyLeanNodeCode() {
  const n = ALL_NODES.get(STATE.selectedId) || ALL_NODES.get("BookI");
  if (!n) return;
  navigator.clipboard?.writeText(n.leanCode).then(() => showToast(`Copied ${n.id} Lean 4`)).catch(() => showToast("Copy failed"));
}

const ERRATA_STORE_KEY = "euclid-atlas.errata.v1";
const SVG_NS = "http://www.w3.org/2000/svg";

// Load errata from localStorage (falling back safely under file://)
try {
  const saved = JSON.parse(localStorage.getItem(ERRATA_STORE_KEY) || "null");
  STATE.errata = Array.isArray(saved) ? saved : DEFAULT_ERRATA.slice();
} catch {
  STATE.errata = DEFAULT_ERRATA.slice();
}

function saveErrata() {
  try {
    localStorage.setItem(ERRATA_STORE_KEY, JSON.stringify(STATE.errata));
  } catch {
    // Ignore storage restrictions
  }
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("show"), 2100);
}

// Memoized P5 (Parallel Postulate) reachability check
const _p5Cache = new Map();
function dependsOnP5(id, visiting = new Set()) {
  if (id === "P5") return true;
  if (_p5Cache.has(id)) return _p5Cache.get(id);
  if (visiting.has(id)) return false;
  visiting.add(id);
  const n = ALL_NODES.get(id);
  const res = Boolean(n && Array.isArray(n.deps) && n.deps.some((d) => dependsOnP5(d, visiting)));
  _p5Cache.set(id, res);
  return res;
}

function isHiddenGap(n) {
  return Boolean(n && (n.type === "Hidden Axiom" || (n.id && n.id.startsWith("H_"))));
}

function isCrossBookImport(n) {
  return Boolean(n && n.type === "Cross-Book Import");
}

function getUpstreamSet(startId) {
  const seen = new Set();
  const stack = [...(ALL_NODES.get(startId)?.deps || [])];
  while (stack.length) {
    const id = stack.pop();
    if (!seen.has(id) && ALL_NODES.has(id)) {
      seen.add(id);
      for (const d of ALL_NODES.get(id).deps || []) stack.push(d);
    }
  }
  return seen;
}

function getDownstreamSet(startId) {
  const seen = new Set();
  const stack = [...(DOWNSTREAM.get(startId) || [])];
  while (stack.length) {
    const id = stack.pop();
    if (!seen.has(id) && ALL_NODES.has(id)) {
      seen.add(id);
      for (const d of DOWNSTREAM.get(id) || []) stack.push(d);
    }
  }
  return seen;
}

function getActiveGraphNodes() {
  if (STATE.topView === "ATLAS") {
    return BOOKS_META.map((b) => ALL_NODES.get(b.id));
  }
  const bookNodes = [...ALL_NODES.values()].filter((n) => n.book === STATE.activeBook);
  return bookNodes.filter((n) => {
    if (!STATE.showFormalGaps && isHiddenGap(n)) return false;
    if (STATE.activeBook === "X" && STATE.bookXCluster !== "ALL") {
      if (n.type === "Proposition" || n.type === "Landmark") {
        if (n.cluster !== STATE.bookXCluster) return false;
      }
    }
    return true;
  });
}

function nodeAccentColor(n) {
  if (n.id === STATE.selectedId) return "#f59e0b";
  if (n.apocryphal) return "#fb923c";
  if (isHiddenGap(n)) return "#a78bfa";
  if (isCrossBookImport(n)) return "#06b6d4";
  if (n.type === "Postulate" || n.type === "Common Notion" || n.type === "Definition") return "#10b981";
  if (STATE.showP5Boundary && n.book === "I") {
    return dependsOnP5(n.id) ? "#3b82f6" : "#10b981";
  }
  if (n.isLandmark) return "#f59e0b";
  return "#3b82f6";
}

function layoutGraph(nodes) {
  const nodeSet = new Set(nodes.map((n) => n.id));
  const memoLayer = new Map();

  function layerOf(n, visiting = new Set()) {
    if (STATE.topView === "ATLAS" && typeof n.layer === "number") return n.layer;
    if (memoLayer.has(n.id)) return memoLayer.get(n.id);
    if (visiting.has(n.id)) return 0;
    visiting.add(n.id);
    let maxParent = -1;
    for (const d of n.deps || []) {
      if (!nodeSet.has(d)) continue;
      const dn = ALL_NODES.get(d);
      if (dn) maxParent = Math.max(maxParent, layerOf(dn, visiting));
    }
    const l = maxParent + 1;
    memoLayer.set(n.id, l);
    return l;
  }

  const byLayer = new Map();
  for (const n of nodes) {
    const l = layerOf(n);
    if (!byLayer.has(l)) byLayer.set(l, []);
    byLayer.get(l).push(n);
  }

  const layers = [...byLayer.keys()].sort((a, b) => a - b);
  const isAtlas = STATE.topView === "ATLAS";
  const nodeW = isAtlas ? 200 : STATE.showDiagrams ? 168 : 148;
  const nodeH = isAtlas ? 112 : STATE.showDiagrams ? 116 : 62;
  const colGap = isAtlas ? 54 : 46;
  const rowGap = isAtlas ? 26 : 16;

  // Balance tall single layers by wrapping into sub-columns when a layer gets very tall
  const maxPerCol = isAtlas ? 6 : 9;
  const pos = new Map();
  let cursorX = 30;
  let maxY = 0;

  for (const l of layers) {
    const list = byLayer.get(l);
    const subCols = Math.ceil(list.length / maxPerCol);
    const perCol = Math.ceil(list.length / subCols);
    for (let sc = 0; sc < subCols; sc++) {
      const slice = list.slice(sc * perCol, (sc + 1) * perCol);
      let cursorY = 48;
      for (const n of slice) {
        pos.set(n.id, { x: cursorX, y: cursorY, w: nodeW, h: nodeH, layer: l });
        cursorY += nodeH + rowGap;
      }
      maxY = Math.max(maxY, cursorY);
      cursorX += nodeW + (sc < subCols - 1 ? 22 : colGap);
    }
  }

  return { pos, width: cursorX + 20, height: maxY + 30 };
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function renderGraph() {
  const nodes = getActiveGraphNodes();
  const nodeSet = new Set(nodes.map((n) => n.id));
  const { pos, width, height } = layoutGraph(nodes);
  STATE._lastBounds = { width, height };

  const zonesG = document.getElementById("dag-zones");
  const edgesG = document.getElementById("dag-edges");
  const nodesG = document.getElementById("dag-nodes");
  zonesG.innerHTML = "";
  edgesG.innerHTML = "";
  nodesG.innerHTML = "";

  // Optional zone overlays
  if (STATE.topView === "ATLAS") {
    const apocPos = BOOKS_META.filter((b) => b.apocryphal).map((b) => pos.get(b.id)).filter(Boolean);
    if (apocPos.length) {
      const x1 = Math.min(...apocPos.map((p) => p.x)) - 12;
      const y1 = Math.min(...apocPos.map((p) => p.y)) - 26;
      const x2 = Math.max(...apocPos.map((p) => p.x + p.w)) + 12;
      const y2 = Math.max(...apocPos.map((p) => p.y + p.h)) + 12;
      zonesG.appendChild(svgEl("rect", { x: x1, y: y1, width: x2 - x1, height: y2 - y1, rx: 10, class: "zone-box apoc" }));
      const lbl = svgEl("text", { x: x1 + 10, y: y1 + 16, fill: "#fb923c", class: "zone-label" });
      lbl.textContent = "Apocryphal Quarantine (XIV–XV)";
      zonesG.appendChild(lbl);
    }
  } else if (STATE.showP5Boundary && STATE.activeBook === "I") {
    const drawZone = (items, label, cls, color) => {
      if (!items.length) return;
      const x1 = Math.min(...items.map((p) => p.x)) - 10;
      const y1 = Math.min(...items.map((p) => p.y)) - 24;
      const x2 = Math.max(...items.map((p) => p.x + p.w)) + 10;
      const y2 = Math.max(...items.map((p) => p.y + p.h)) + 10;
      zonesG.appendChild(svgEl("rect", { x: x1, y: y1, width: x2 - x1, height: y2 - y1, rx: 10, class: `zone-box ${cls}` }));
      const lbl = svgEl("text", { x: x1 + 10, y: y1 + 15, fill: color, class: "zone-label" });
      lbl.textContent = label;
      zonesG.appendChild(lbl);
    };
    const p5Free = nodes.filter((n) => (n.type === "Proposition" || n.type === "Landmark") && !dependsOnP5(n.id)).map((n) => pos.get(n.id)).filter(Boolean);
    const p5Dep = nodes.filter((n) => (n.type === "Proposition" || n.type === "Landmark") && dependsOnP5(n.id)).map((n) => pos.get(n.id)).filter(Boolean);
    drawZone(p5Free, `P5-Free Neutral (${p5Free.length})`, "", "#34d399");
    drawZone(p5Dep, `P5-Dependent Euclidean (${p5Dep.length})`, "p5dep", "#60a5fa");
  }

  // Focus highlighting sets
  const sel = STATE.selectedId && nodeSet.has(STATE.selectedId) ? STATE.selectedId : null;
  const directUp = new Set(sel ? (ALL_NODES.get(sel)?.deps || []).filter((d) => nodeSet.has(d)) : []);
  const directDown = new Set(sel ? (DOWNSTREAM.get(sel) || []).filter((d) => nodeSet.has(d)) : []);
  const coneUp = sel && STATE.focusMode === "CONE" ? getUpstreamSet(sel) : directUp;
  const coneDown = sel && STATE.focusMode === "CONE" ? getDownstreamSet(sel) : directDown;

  // Draw edges
  for (const n of nodes) {
    const b = pos.get(n.id);
    if (!b) continue;
    for (const depId of n.deps || []) {
      const a = pos.get(depId);
      if (!a) continue;
      const depNode = ALL_NODES.get(depId);
      const isGapEdge = isHiddenGap(depNode);
      let stroke = isGapEdge ? "#a78bfa" : "#334155";
      let opacity = STATE.focusMode === "FULL" ? (sel ? 0.16 : 0.45) : 0.08;
      let sw = isGapEdge ? 1.2 : 1.3;
      let marker = isGapEdge ? "url(#arr-gap)" : "url(#arr-def)";

      if (sel) {
        const upActive = (STATE.focusMode === "DIRECT" && n.id === sel && directUp.has(depId)) ||
          (STATE.focusMode === "CONE" && (n.id === sel || coneUp.has(n.id)) && coneUp.has(depId)) ||
          (STATE.focusMode === "FULL" && n.id === sel);
        const dnActive = (STATE.focusMode === "DIRECT" && depId === sel && directDown.has(n.id)) ||
          (STATE.focusMode === "CONE" && (depId === sel || coneDown.has(depId)) && coneDown.has(n.id)) ||
          (STATE.focusMode === "FULL" && depId === sel);
        if (upActive) {
          stroke = "#f59e0b"; opacity = 0.92; sw = 2.0; marker = "url(#arr-up)";
        } else if (dnActive) {
          stroke = "#06b6d4"; opacity = 0.92; sw = 2.0; marker = "url(#arr-dn)";
        }
      }

      const x1 = a.x + a.w;
      const y1 = a.y + a.h / 2;
      const x2 = b.x;
      const y2 = b.y + b.h / 2;
      let d;
      if (Math.abs(x2 - x1) < 20) {
        const out = 28;
        d = `M ${x1} ${y1} C ${x1 + out} ${y1}, ${x2 + out} ${y2}, ${x2} ${y2}`;
      } else {
        const dx = Math.max(28, Math.abs(x2 - x1) * 0.45);
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      }
      const path = svgEl("path", {
        d,
        class: "dag-edge",
        stroke,
        "stroke-width": sw,
        "stroke-opacity": opacity,
        "marker-end": marker,
      });
      if (isGapEdge) path.setAttribute("stroke-dasharray", "4 3");
      edgesG.appendChild(path);
    }
  }

  // Draw nodes
  for (const n of nodes) {
    const p = pos.get(n.id);
    if (!p) continue;
    const isSel = n.id === STATE.selectedId;
    const isDim = sel && STATE.focusMode !== "FULL" && !isSel && !coneUp.has(n.id) && !coneDown.has(n.id);
    const col = nodeAccentColor(n);
    const g = svgEl("g", {
      class: `dag-node${isDim ? " dim" : ""}`,
      transform: `translate(${p.x}, ${p.y})`,
      "data-id": n.id,
    });

    const rect = svgEl("rect", {
      width: p.w,
      height: p.h,
      rx: 8,
      fill: isSel ? "#1b2844" : "#111b30",
      stroke: col,
      "stroke-width": isSel ? 2.4 : 1.3,
    });
    if (isHiddenGap(n) || n.apocryphal) rect.setAttribute("stroke-dasharray", "5 3");
    g.appendChild(rect);

    const idLbl = svgEl("text", {
      x: 9,
      y: 17,
      fill: col,
      "font-size": STATE.topView === "ATLAS" ? 11.5 : 10.5,
      "font-weight": 800,
      "font-family": "var(--font-mono)",
    });
    idLbl.textContent = STATE.topView === "ATLAS" ? `Book ${n.num} (${n.count})` : n.id;
    g.appendChild(idLbl);

    const shortTitle = n.title.length > 26 ? n.title.slice(0, 24) + "…" : n.title;
    const titleEl = svgEl("text", {
      x: 9,
      y: 33,
      fill: "#f1f5f9",
      "font-size": 10.2,
      "font-weight": 600,
    });
    titleEl.textContent = shortTitle;
    g.appendChild(titleEl);

    if (STATE.showDiagrams || STATE.topView === "ATLAS") {
      const fo = svgEl("foreignObject", {
        x: 7,
        y: 40,
        width: p.w - 14,
        height: p.h - 46,
      });
      const div = document.createElement("div");
      div.style.width = "100%";
      div.style.height = "100%";
      div.innerHTML = EuclidDiagrams.render(n.id, STATE.diagramStyle, { width: "100%", height: "100%", compact: true });
      fo.appendChild(div);
      g.appendChild(fo);
    } else {
      const meta = svgEl("text", {
        x: 9,
        y: 50,
        fill: "#94a3b8",
        "font-size": 9.3,
        "font-family": "var(--font-mono)",
      });
      meta.textContent = n.type;
      g.appendChild(meta);
    }

    g.addEventListener("click", (e) => {
      e.stopPropagation();
      selectNode(n.id);
    });
    if (STATE.topView === "ATLAS") {
      g.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        selectBook(n.num);
      });
    }
    nodesG.appendChild(g);
  }

  applyViewport();
}

function renderLandmarkBar() {
  const bar = document.getElementById("landmark-bar");
  if (!bar) return;
  let items = [];
  if (STATE.topView === "ATLAS") {
    items = ["BookI", "BookV", "BookVII", "BookX", "BookXIII", "BookXIV"].map((id) => ALL_NODES.get(id)).filter(Boolean);
  } else {
    items = [...ALL_NODES.values()].filter((n) => n.book === STATE.activeBook && n.isLandmark).slice(0, 7);
  }
  bar.innerHTML = items
    .map((n) => `<button class="btn${n.id === STATE.selectedId ? " on-amber" : ""}" style="padding:3px 7px;font-size:10.5px;" onclick="selectNode('${esc(n.id)}')">${esc(STATE.topView === "ATLAS" ? `B.${n.num}` : n.id)}</button>`)
    .join("");
}

function highlightLean(code) {
  return esc(code)
    .replace(/^(--.*)$/gm, '<span class="cm">$1</span>')
    .replace(/\b(namespace|end|def|theorem|axiom|by|exact|Prop|Nat|Bool)\b/g, '<span class="kw">$1</span>');
}

function renderInspector() {
  const n = ALL_NODES.get(STATE.selectedId) || ALL_NODES.get("BookI");
  if (!n) return;

  document.getElementById("stage-svg-wrap").innerHTML = EuclidDiagrams.render(n.id, STATE.diagramStyle, { width: "100%", height: "100%" });
  document.getElementById("stage-style-btn").textContent = STATE.diagramStyle === "byrne" ? "Byrne" : "Blueprint";

  const badges = [];
  badges.push(`<span class="badge ${n.apocryphal ? "badge-orange" : n.isLandmark ? "badge-amber" : "badge-cyan"}">${esc(n.id)}</span>`);
  badges.push(`<span class="badge ${isHiddenGap(n) ? "badge-violet" : "badge-emerald"}">${esc(n.type)}</span>`);
  if (n.book === "I" && (n.type === "Proposition" || n.type === "Landmark")) {
    const p5 = dependsOnP5(n.id);
    badges.push(`<span class="badge ${p5 ? "badge-cyan" : "badge-emerald"}">${p5 ? "P5-Dependent" : "P5-Free Neutral"}</span>`);
  }
  if (n.cluster) badges.push(`<span class="badge badge-amber">Cluster ${esc(n.cluster)}</span>`);
  if (n.book === "ATLAS") {
    badges.push(`<button class="btn on-amber insp-jump-inline" onclick="selectBook('${esc(n.num)}')">Book ${esc(n.num)} →</button>`);
  } else {
    badges.push(`<button class="btn insp-jump-inline" onclick="switchTopView('ATLAS'); selectNode('Book${esc(n.book)}')">← Atlas</button>`);
  }
  document.getElementById("insp-badges").innerHTML = badges.join("");
  document.getElementById("insp-title").textContent = n.title;

  const body = document.getElementById("insp-body");
  if (STATE.inspTab === "lean") {
    body.innerHTML = `
      <div class="code-wrap">
        <button class="btn code-copy-btn" onclick="copyLeanNodeCode()">Copy</button>
        <div class="code-box">${highlightLean(n.leanCode)}</div>
      </div>
      <div class="section-lbl">Statement</div>
      <p style="font-size:12px;">${esc(n.statement)}</p>
      <div class="section-lbl">Symbolic Summary</div>
      <div class="formula-box">${esc(n.formula || "—")}</div>
    `;
    return;
  }

  if (STATE.inspTab === "overview") {
    const ups = n.deps || [];
    const dns = DOWNSTREAM.get(n.id) || [];
    const chip = (id) => {
      const target = ALL_NODES.get(id);
      const cls = isHiddenGap(target) ? "chip gap" : target?.apocryphal ? "chip apoc" : "chip";
      return `<button class="${cls}" onclick="jumpToNode('${esc(id)}')">${esc(id)}</button>`;
    };
    body.innerHTML = `
      <div class="section-lbl">Statement</div>
      <p>${esc(n.statement)}</p>
      <div class="section-lbl">Formula</div>
      <div class="formula-box">${esc(n.formula || "—")}</div>
      <div class="section-lbl">Upstream Prerequisites (${ups.length})</div>
      <div class="chips-wrap">${ups.length ? ups.map(chip).join("") : '<span style="color:var(--text-dim);font-size:12px;">Independent root</span>'}</div>
      <div class="section-lbl">Downstream Dependents (${dns.length})</div>
      <div class="chips-wrap">${dns.length ? dns.slice(0, 40).map(chip).join("") + (dns.length > 40 ? `<span class="badge badge-cyan">+${dns.length - 40} more</span>` : "") : '<span style="color:var(--text-dim);font-size:12px;">Terminal node</span>'}</div>
    `;
    return;
  }

  // Ecosystem Ref tab (no unsolicited external artifact links)
  const bookMeta = BOOKS_META.find((b) => b.num === (n.book === "ATLAS" ? n.num : n.book));
  body.innerHTML = `
    <div class="section-lbl">Provenance &amp; Citation</div>
    <p><strong>${esc(bookMeta?.provenance || "Euclid of Alexandria")}</strong><br/>${esc(n.citation || bookMeta?.citation || "")}</p>
    <div class="section-lbl">Lean 4 Identifier</div>
    <div class="formula-box">${esc(n.leanName)}</div>
  `;
}

// ============================================================================
// NAVIGATION & CONTROLS
// ============================================================================
function switchTopView(view) {
  STATE.topView = view;
  document.querySelectorAll("#top-nav .nav-tab").forEach((el) => {
    el.classList.toggle("active", el.dataset.top === view && view !== "AUDIT");
    el.classList.toggle("active-audit", el.dataset.top === view && view === "AUDIT");
  });
  document.getElementById("book-subbar").classList.toggle("open", view === "BOOK");
  document.getElementById("bookx-subbar").classList.toggle("open", view === "BOOK" && STATE.activeBook === "X");
  document.getElementById("dag-workspace").style.display = view === "AUDIT" ? "none" : "flex";
  document.getElementById("audit-hub").classList.toggle("open", view === "AUDIT");

  if (view === "AUDIT") {
    renderAuditHub();
  } else {
    if (view === "ATLAS" && (!STATE.selectedId || !STATE.selectedId.startsWith("Book"))) {
      STATE.selectedId = `Book${STATE.activeBook}`;
    }
    renderLandmarkBar();
    renderGraph();
    renderInspector();
    requestAnimationFrame(fitView);
  }
}

function selectBook(bookNum) {
  STATE.activeBook = bookNum;
  document.querySelectorAll("#book-pills .book-pill").forEach((el) => {
    el.classList.toggle("active", el.dataset.book === bookNum);
  });
  const firstProp = [...ALL_NODES.values()].find((n) => n.book === bookNum && n.isLandmark) ||
    [...ALL_NODES.values()].find((n) => n.book === bookNum);
  STATE.selectedId = firstProp ? firstProp.id : `Book${bookNum}`;
  switchTopView("BOOK");
}

function selectNode(id) {
  if (!ALL_NODES.has(id)) return;
  STATE.selectedId = id;
  renderLandmarkBar();
  renderGraph();
  renderInspector();
}

function jumpToNode(id) {
  const n = ALL_NODES.get(id);
  if (!n) return;
  if (n.book === "ATLAS") {
    STATE.selectedId = id;
    switchTopView("ATLAS");
  } else {
    STATE.activeBook = n.book;
    STATE.selectedId = id;
    document.querySelectorAll("#book-pills .book-pill").forEach((el) => {
      el.classList.toggle("active", el.dataset.book === n.book);
    });
    switchTopView("BOOK");
  }
}

function setFocusMode(mode) {
  STATE.focusMode = mode;
  document.getElementById("fm-full").classList.toggle("on-cyan", mode === "FULL");
  document.getElementById("fm-direct").classList.toggle("on-cyan", mode === "DIRECT");
  document.getElementById("fm-cone").classList.toggle("on-cyan", mode === "CONE");
  renderGraph();
}

function toggleNodeDiagrams() {
  STATE.showDiagrams = !STATE.showDiagrams;
  const btn = document.getElementById("btn-diagrams");
  btn.textContent = `Node Diagrams: ${STATE.showDiagrams ? "ON" : "OFF"}`;
  btn.classList.toggle("on-cyan", STATE.showDiagrams);
  renderGraph();
  requestAnimationFrame(fitView);
}

function toggleDiagramStyle() {
  STATE.diagramStyle = STATE.diagramStyle === "byrne" ? "blueprint" : "byrne";
  document.getElementById("btn-style").textContent = `Style: ${STATE.diagramStyle === "byrne" ? "Byrne" : "Blueprint"}`;
  renderGraph();
  renderInspector();
  if (document.getElementById("lightbox-modal").classList.contains("open")) openLightbox();
}

function toggleFormalGaps() {
  STATE.showFormalGaps = !STATE.showFormalGaps;
  const btn = document.getElementById("btn-gaps");
  btn.classList.toggle("on-violet", STATE.showFormalGaps);
  renderGraph();
}

function toggleP5Boundary() {
  STATE.showP5Boundary = !STATE.showP5Boundary;
  document.getElementById("btn-p5").classList.toggle("on-emerald", STATE.showP5Boundary);
  renderGraph();
  renderInspector();
}

function setBookXCluster(cl) {
  STATE.bookXCluster = cl;
  document.querySelectorAll("#bookx-clusters .cluster-pill").forEach((el) => {
    el.classList.toggle("active", el.dataset.cl === cl);
  });
  renderGraph();
  requestAnimationFrame(fitView);
}

function setInspTab(tab) {
  STATE.inspTab = tab;
  document.querySelectorAll(".insp-tab").forEach((el) => {
    el.classList.toggle("active", el.dataset.itab === tab);
  });
  renderInspector();
}

// ============================================================================
// PAN & ZOOM
// ============================================================================
function applyViewport() {
  const vp = document.getElementById("dag-viewport");
  if (vp) vp.setAttribute("transform", `translate(${STATE.view.tx}, ${STATE.view.ty}) scale(${STATE.view.scale})`);
}

function zoomBy(factor) {
  const svg = document.getElementById("dag-svg");
  const rect = svg.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const next = Math.min(2.6, Math.max(0.18, STATE.view.scale * factor));
  const wx = (cx - STATE.view.tx) / STATE.view.scale;
  const wy = (cy - STATE.view.ty) / STATE.view.scale;
  STATE.view.scale = next;
  STATE.view.tx = cx - wx * next;
  STATE.view.ty = cy - wy * next;
  applyViewport();
}

function fitView() {
  const svg = document.getElementById("dag-svg");
  const bounds = STATE._lastBounds;
  if (!svg || !bounds) return;
  const vw = svg.clientWidth || 800;
  const vh = svg.clientHeight || 500;
  const pad = 28;
  const s = Math.min(1.15, Math.max(0.18, Math.min((vw - pad * 2) / bounds.width, (vh - pad * 2) / bounds.height)));
  STATE.view.scale = s;
  STATE.view.tx = Math.round((vw - bounds.width * s) / 2);
  STATE.view.ty = Math.max(12, Math.round((vh - bounds.height * s) / 2));
  applyViewport();
}

(function bindPanZoom() {
  const svg = document.getElementById("dag-svg");
  if (!svg) return;
  let drag = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".dag-node")) return;
    e.preventDefault();
    window.getSelection?.()?.removeAllRanges();
    drag = { x: e.clientX, y: e.clientY, tx: STATE.view.tx, ty: STATE.view.ty };
    svg.classList.add("grabbing");
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    STATE.view.tx = drag.tx + (e.clientX - drag.x);
    STATE.view.ty = drag.ty + (e.clientY - drag.y);
    applyViewport();
  });
  window.addEventListener("pointerup", () => {
    drag = null;
    svg.classList.remove("grabbing");
  });
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const factor = Math.exp(-e.deltaY * 0.0014);
    const next = Math.min(2.6, Math.max(0.18, STATE.view.scale * factor));
    const wx = (px - STATE.view.tx) / STATE.view.scale;
    const wy = (py - STATE.view.ty) / STATE.view.scale;
    STATE.view.scale = next;
    STATE.view.tx = px - wx * next;
    STATE.view.ty = py - wy * next;
    applyViewport();
  }, { passive: false });
})();

// ============================================================================
// GLOBAL SEARCH
// ============================================================================
(function bindSearch() {
  const input = document.getElementById("global-search");
  const drop = document.getElementById("search-drop");
  if (!input || !drop) return;

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { drop.classList.remove("open"); return; }
    const hits = [...ALL_NODES.values()]
      .filter((n) => `${n.id} ${n.title} ${n.formula || ""} ${n.book}`.toLowerCase().includes(q))
      .slice(0, 14);
    drop.innerHTML = hits.length
      ? hits.map((n) => `<div class="search-item" onclick="document.getElementById('search-drop').classList.remove('open'); jumpToNode('${esc(n.id)}')">
          <span class="search-item-id">${esc(n.id)}</span>
          <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(n.title)}</span>
          <span style="color:var(--text-dim);font-size:10.5px;">${esc(n.book)}</span>
        </div>`).join("")
      : '<div class="search-item" style="color:var(--text-dim);">No matches</div>';
    drop.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) drop.classList.remove("open");
  });
})();

// ============================================================================
// AUDIT & GOVERNANCE HUB (LIVE DAG VERIFICATION)
// ============================================================================
function runLiveAudit() {
  const missingDeps = [];
  const state = new Map();
  const cycles = [];

  ALL_NODES.forEach((n, id) => {
    (n.deps || []).forEach((d) => {
      if (!ALL_NODES.has(d)) missingDeps.push(`${id} -> ${d}`);
    });
  });

  function dfs(id, stack) {
    state.set(id, 1);
    for (const d of ALL_NODES.get(id)?.deps || []) {
      if (!ALL_NODES.has(d)) continue;
      const st = state.get(d) || 0;
      if (st === 1) cycles.push(stack.slice(stack.indexOf(d)).concat(d));
      else if (st === 0) dfs(d, stack.concat(d));
    }
    state.set(id, 2);
  }
  ALL_NODES.forEach((_, id) => { if ((state.get(id) || 0) === 0) dfs(id, [id]); });

  const b1Props = [...ALL_NODES.values()].filter((n) => n.book === "I" && (n.type === "Proposition" || n.type === "Landmark"));
  const p5Free = b1Props.filter((n) => !dependsOnP5(n.id)).length;
  const p5Dep = b1Props.length - p5Free;
  const hiddenCount = [...ALL_NODES.values()].filter(isHiddenGap).length;
  const apocLeaks = [];
  ALL_NODES.forEach((n) => {
    if (!n.apocryphal && n.book !== "ATLAS") {
      for (const d of n.deps || []) {
        if (ALL_NODES.get(d)?.apocryphal) apocLeaks.push(`${n.id} -> ${d}`);
      }
    }
  });
  return { total: ALL_NODES.size, missingDeps, cycles, p5Free, p5Dep, hiddenCount, apocLeaks };
}

function setAuditTab(tab) {
  STATE.auditTab = tab;
  document.querySelectorAll("#audit-tabs .nav-tab").forEach((el) => {
    el.classList.toggle("active-audit", el.dataset.atab === tab);
  });
  renderAuditHub();
}

function runAndShowAudit() {
  switchTopView("AUDIT");
  setAuditTab("auto");
  showToast("Live audit completed.");
}

function addErrataEntry(e) {
  e.preventDefault();
  const node = document.getElementById("err-node").value.trim() || "General";
  const severity = document.getElementById("err-sev").value;
  const note = document.getElementById("err-note").value.trim();
  if (!note) return;
  const nextId = `AUD-${String(STATE.errata.length + 1).padStart(3, "0")}`;
  STATE.errata.unshift({ id: nextId, node, severity, status: "OPEN", note });
  saveErrata();
  renderAuditHub();
  showToast(`Logged ${nextId}`);
}

function renderAuditHub() {
  const body = document.getElementById("audit-body");
  const audit = runLiveAudit();

  if (STATE.auditTab === "progress") {
    const rows = BOOKS_META.map((b) => {
      const items = [...ALL_NODES.values()].filter((n) => n.book === b.num);
      const landmarks = items.filter((n) => n.isLandmark).length;
      const gaps = items.filter(isHiddenGap).length;
      return `<tr>
        <td><button class="chip${b.apocryphal ? " apoc" : ""}" onclick="selectBook('${esc(b.num)}')">Book ${esc(b.num)}</button></td>
        <td>${esc(b.title)}</td>
        <td>${b.count}</td>
        <td>${landmarks}</td>
        <td>${gaps}</td>
        <td><span class="badge ${b.apocryphal ? "badge-orange" : "badge-emerald"}">${b.apocryphal ? "APOCRYPHAL" : "CANONICAL"}</span></td>
      </tr>`;
    }).join("");
    body.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-lbl">Total Registry Nodes</div><div class="kpi-val" style="color:var(--cyan);">${audit.total}</div><div class="kpi-sub">15 books + axioms + hidden gaps</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Canonical Coverage</div><div class="kpi-val" style="color:var(--emerald);">465 / 465</div><div class="kpi-sub">Books I–XIII (100%)</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Apocryphal Quarantine</div><div class="kpi-val" style="color:var(--orange);">15 / 15</div><div class="kpi-sub">Books XIV–XV (${audit.apocLeaks.length} leaks)</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Book I P5 Split</div><div class="kpi-val" style="color:var(--amber);">${audit.p5Free} / ${audit.p5Dep}</div><div class="kpi-sub">Neutral (P5-free) vs Euclidean</div></div>
      </div>
      <div class="audit-card">
        <div class="section-lbl" style="margin-top:0;">Book-by-Book Coverage Matrix</div>
        <table class="audit-table"><thead><tr><th>Book</th><th>Title</th><th>Props</th><th>Landmarks</th><th>Hidden Gaps</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
      </div>`;
    return;
  }

  if (STATE.auditTab === "auto") {
    const check = (label, ok, detail) => `<tr><td>${esc(label)}</td><td><span class="badge ${ok ? "badge-emerald" : "badge-rose"}">${ok ? "PASS" : "FAIL"}</span></td><td>${esc(detail)}</td></tr>`;
    const auditNotes = [...ALL_NODES.values()].filter((n) => n.audit);
    body.innerHTML = `
      <div class="audit-card">
        <div class="section-lbl" style="margin-top:0;">Live Automated Graph &amp; Rigor Checks</div>
        <table class="audit-table"><thead><tr><th>Check</th><th>Verdict</th><th>Evidence</th></tr></thead><tbody>
          ${check("Acyclic DAG", audit.cycles.length === 0, `${audit.cycles.length} cycles detected across ${audit.total} nodes`)}
          ${check("Dependency Integrity", audit.missingDeps.length === 0, `${audit.missingDeps.length} dangling references`)}
          ${check("Apocryphal Quarantine", audit.apocLeaks.length === 0, `${audit.apocLeaks.length} canonical → apocryphal leaks`)}
          ${check("Book I P5 Neutral Split", audit.p5Free === 29 && audit.p5Dep === 19, `${audit.p5Free} P5-free / ${audit.p5Dep} P5-dependent`)}
          ${check("Hidden Formal Gaps Cataloged", audit.hiddenCount > 0, `${audit.hiddenCount} explicit hidden Lean 4 axioms`)}
        </tbody></table>
      </div>
      <div class="audit-card">
        <div class="section-lbl" style="margin-top:0;">Per-Node Rigor &amp; Audit Notes (${auditNotes.length})</div>
        <table class="audit-table"><thead><tr><th>Node</th><th>Book</th><th>Audit Note</th></tr></thead><tbody>
          ${auditNotes.map((n) => `<tr><td><button class="chip" onclick="jumpToNode('${esc(n.id)}')">${esc(n.id)}</button></td><td>${esc(n.book)}</td><td>${esc(n.audit)}</td></tr>`).join("")}
        </tbody></table>
      </div>`;
    return;
  }

  if (STATE.auditTab === "errata") {
    const rows = STATE.errata.map((it) => `<tr>
      <td><code>${esc(it.id)}</code></td>
      <td><button class="chip" onclick="jumpToNode('${esc(it.node)}')">${esc(it.node)}</button></td>
      <td><span class="badge ${it.severity === "HIGH" ? "badge-rose" : it.severity === "MEDIUM" ? "badge-amber" : "badge-cyan"}">${esc(it.severity)}</span></td>
      <td><span class="badge badge-violet">${esc(it.status)}</span></td>
      <td>${esc(it.note)}</td>
    </tr>`).join("");
    body.innerHTML = `
      <div class="audit-card">
        <div class="section-lbl" style="margin-top:0;">Log Errata / Formalization Note</div>
        <form onsubmit="addErrataEntry(event)">
          <div class="form-grid">
            <input id="err-node" class="field" placeholder="Node ID (e.g. I.1, H_Cont)" />
            <select id="err-sev" class="field"><option value="HIGH">HIGH</option><option value="MEDIUM" selected>MEDIUM</option><option value="INFO">INFO</option></select>
            <input id="err-note" class="field" placeholder="Issue or correction description..." required />
            <button type="submit" class="btn on-emerald">Add Entry</button>
          </div>
        </form>
      </div>
      <div class="audit-card">
        <table class="audit-table"><thead><tr><th>ID</th><th>Node</th><th>Severity</th><th>Status</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table>
      </div>`;
    return;
  }

  body.innerHTML = `
    <div class="audit-card">
      <div class="section-lbl" style="margin-top:0;">Primary Sources &amp; Bibliography</div>
      <table class="audit-table"><thead><tr><th>Key</th><th>Reference</th></tr></thead><tbody>
        ${BIBLIOGRAPHY.map((b) => `<tr><td><span class="badge badge-amber">${esc(b.key)}</span></td><td>${esc(b.ref)}</td></tr>`).join("")}
      </tbody></table>
    </div>`;
}

// ============================================================================
// MODALS & EXPORTS
// ============================================================================
function openLightbox() {
  const n = ALL_NODES.get(STATE.selectedId) || ALL_NODES.get("BookI");
  if (!n) return;
  document.getElementById("lb-title").textContent = `${n.id} — ${n.title}`;
  document.getElementById("lb-svg-wrap").innerHTML = EuclidDiagrams.render(n.id, STATE.diagramStyle, { width: "100%", height: "100%" });
  document.getElementById("lb-caption").textContent = `${n.formula || ""} · ${n.statement}`;
  document.getElementById("lightbox-modal").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.remove("open");
}

function buildExportCode() {
  if (STATE.exportTab === "mathlib") {
    return `-- Mathlib4 Alignment Notes for Euclid's Elements Atlas (v1.0.0)
-- Reference: leanprover-community/mathlib4
-- Book VII (GCD / Euclid's Lemma): Nat.gcd, Nat.Prime.dvd_mul
-- Book IX.20 (Infinitude of Primes): Nat.exists_infinite_primes
-- Book X (Irrationality): irrational_sqrt_two
-- Book I–IV (Synthetic Geometry): Requires explicit Hilbert order & continuity axioms (AUD-001..004).`;
  }
  const list = STATE.exportTab === "all"
    ? [...ALL_NODES.values()].filter((n) => n.book !== "ATLAS")
    : [...ALL_NODES.values()].filter((n) => n.book === STATE.activeBook);
  return `-- Generated by Euclid's Elements Deductive Atlas v1.0.0\n-- Nodes: ${list.length}\n\n` +
    list.map((n) => n.leanCode).join("\n\n");
}

function openExportModal() {
  document.getElementById("export-modal").classList.add("open");
  setExportTab(STATE.exportTab);
}

function closeExportModal() {
  document.getElementById("export-modal").classList.remove("open");
}

function setExportTab(tab) {
  STATE.exportTab = tab;
  ["book", "all", "mathlib"].forEach((t) => {
    document.getElementById(`exp-tab-${t}`).classList.toggle("active", t === tab);
  });
  document.getElementById("export-code-pre").innerHTML = highlightLean(buildExportCode());
}

function copyExportCode() {
  const text = buildExportCode();
  navigator.clipboard?.writeText(text).then(() => showToast("Copied Lean 4 code")).catch(() => showToast("Copy failed"));
}

function downloadText(filename, content, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function downloadExportCode() {
  const name = STATE.exportTab === "all" ? "EuclidElements_I_XV.lean" : STATE.exportTab === "mathlib" ? "Euclid_MathlibRef.lean" : `EuclidBook${STATE.activeBook}.lean`;
  downloadText(name, buildExportCode(), "text/plain;charset=utf-8");
  showToast(`Downloaded ${name}`);
}

function exportAtlasJSON() {
  const payload = { version: "1.0.0", books: BOOKS_META, nodes: [...ALL_NODES.values()] };
  downloadText("euclid-elements-atlas.json", JSON.stringify(payload, null, 2), "application/json");
  showToast("Exported euclid-elements-atlas.json");
}

function exportErrataMarkdown() {
  const lines = ["# Euclid's Elements Atlas — Errata Ledger", "", "| ID | Node | Severity | Status | Note |", "| --- | --- | --- | --- | --- |"];
  for (const it of STATE.errata) lines.push(`| \`${it.id}\` | \`${it.node}\` | ${it.severity} | ${it.status} | ${it.note} |`);
  downloadText("euclid-errata.md", lines.join("\n") + "\n", "text/markdown");
  showToast("Exported euclid-errata.md");
}

function openTaxonomyModal() {
  const rows = BOOK_X_TAXONOMY.map((t) => `<tr>
    <td><strong>${t.cls}</strong></td>
    <td>${esc(t.name)}</td>
    <td><span class="badge ${t.sign === "+" ? "badge-emerald" : t.sign === "−" ? "badge-rose" : "badge-amber"}">${esc(t.sign)}</span></td>
    <td>${esc(t.def)}</td>
    <td><button class="chip" onclick="closeTaxonomyModal(); jumpToNode('${esc(t.prop)}')">${esc(t.prop)}</button></td>
    <td><code>${esc(t.example)}</code></td>
    <td>${esc(t.pair)}</td>
  </tr>`).join("");
  document.getElementById("taxonomy-body").innerHTML = `
    <table class="audit-table"><thead><tr><th>#</th><th>Class</th><th>Sign</th><th>Definition</th><th>Prop</th><th>Example</th><th>Dual Pair</th></tr></thead><tbody>${rows}</tbody></table>`;
  document.getElementById("taxonomy-modal").classList.add("open");
}

function closeTaxonomyModal() {
  document.getElementById("taxonomy-modal").classList.remove("open");
}

// ============================================================================
// INSPECTOR DRAG RESIZE
// ============================================================================
(function bindResizer() {
  const handle = document.getElementById("insp-resizer");
  const ws = document.getElementById("dag-workspace");
  if (!handle || !ws) return;
  let resizing = false;

  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    resizing = true;
    handle.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!resizing) return;
    const rect = ws.getBoundingClientRect();
    if (UI_PREFS.dock === "bottom") {
      UI_PREFS.height = Math.round(Math.min(rect.height * 0.65, Math.max(170, rect.bottom - e.clientY)));
    } else {
      UI_PREFS.width = Math.round(Math.min(rect.width * 0.65, Math.max(280, rect.right - e.clientX)));
    }
    applyInspectorLayout();
  });
  window.addEventListener("pointerup", () => {
    if (!resizing) return;
    resizing = false;
    handle.classList.remove("is-dragging");
    saveUiPrefs();
    requestAnimationFrame(fitView);
  });
})();

// ============================================================================
// INIT
// ============================================================================
applyInspectorLayout();
window.addEventListener("resize", () => {
  if (STATE.topView !== "AUDIT") fitView();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeExportModal();
    closeTaxonomyModal();
  }
});

switchTopView("ATLAS");
