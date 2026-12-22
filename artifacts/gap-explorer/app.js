(() => {
  "use strict";

  const data = window.GAP_GRAPH_DATA;
  if (!data || !Array.isArray(data.nodes)) {
    document.getElementById("summary-badge").textContent = "Missing graph-data.js";
    return;
  }

  // Columns come from the graph file (`tiers`), so adding a layer never needs a code change.
  const LEGACY_TIERS = ["primitive", "core", "bridge", "target", "long_horizon"].map((key) => ({
    key,
    title: key.replace("_", " "),
    blurb: "",
  }));
  const TIERS = Array.isArray(data.tiers) && data.tiers.length ? data.tiers : LEGACY_TIERS;
  const COLLECTIONS = Array.isArray(data.collections) ? data.collections : [];

  const STATUS_LABEL = {
    resolved: "RESOLVED",
    pass: "PASS",
    improving: "IMPROVING",
    active_gap: "ACTIVE GAP",
    horizon: "HORIZON",
    target: "TARGET",
    long_horizon: "LONG HORIZON",
  };

  // Glyphs keep the landmark state readable without relying on color.
  const LANDMARK_GLYPH = { solved: "✓", independent: "⊥", partial: "½", open: "○", vague: "~" };

  const SATISFIED = new Set(["pass", "resolved"]);
  const COLUMN_OPEN = "minmax(190px, 1fr)";
  const COLUMN_OPEN_MIN = 190;
  const COLUMN_COLLAPSED = "52px";
  const COLUMN_GAP = 32;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const nodes = data.nodes;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const order = new Map(nodes.map((n, i) => [n.id, i]));
  const childrenMap = new Map(nodes.map((n) => [n.id, []]));
  for (const n of nodes) {
    for (const p of n.requires_all || []) childrenMap.get(p)?.push(n.id);
    for (const grp of n.requires_any || []) {
      for (const p of grp) childrenMap.get(p)?.push(n.id);
    }
  }

  const state = {
    horizon: "all",
    collection: "all",
    status: "all",
    search: "",
    showReinforces: true,
    edgeMode: "focus",
    selectedId: null,
    collapsed: new Set(),
  };

  const horizonSelect = document.getElementById("horizon-select");
  const collectionSelect = document.getElementById("collection-select");
  const statusSelect = document.getElementById("status-select");
  const searchInput = document.getElementById("search-input");
  const edgeModeSelect = document.getElementById("edge-mode-select");
  const showReinforcesEl = document.getElementById("show-reinforces");
  const resetBtn = document.getElementById("reset-btn");
  const toggleTopBtn = document.getElementById("toggle-top-btn");
  const toggleInspectorBtn = document.getElementById("toggle-inspector-btn");
  const expandTopBtn = document.getElementById("expand-top-btn");
  const expandInspectorBtn = document.getElementById("expand-inspector-btn");
  const tierColumnsEl = document.getElementById("tier-columns");
  const edgeLayerEl = document.getElementById("edge-layer");
  const scrollEl = document.getElementById("graph-scroll");
  const stageEl = document.getElementById("graph-stage");
  const zoomInBtn = document.getElementById("zoom-in-btn");
  const zoomOutBtn = document.getElementById("zoom-out-btn");
  const zoomResetBtn = document.getElementById("zoom-reset-btn");
  const zoomFitBtn = document.getElementById("zoom-fit-btn");
  const summaryBadge = document.getElementById("summary-badge");
  const inspectorEmpty = document.getElementById("inspector-empty");
  const inspectorDetail = document.getElementById("inspector-detail");
  const frontierQuick = document.getElementById("frontier-quick");

  // Viewport transform state for GPU-composited pan & zoom.
  const MIN_ZOOM = 0.2;
  const MAX_ZOOM = 2.2;
  const view = { tx: 0, ty: 0, scale: 1 };
  let panState = null;
  let suppressClickUntil = 0;

  function clampScale(s) {
    return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s));
  }

  function applyTransform() {
    stageEl.style.transform = `translate3d(${view.tx}px, ${view.ty}px, 0) scale(${view.scale})`;
    if (zoomResetBtn) zoomResetBtn.textContent = `${Math.round(view.scale * 100)}%`;
  }

  function zoomAt(nextScale, clientX, clientY) {
    const clamped = clampScale(nextScale);
    const rect = scrollEl.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    // Keep the point under the cursor stationary in canvas coordinates.
    const worldX = (px - view.tx) / view.scale;
    const worldY = (py - view.ty) / view.scale;
    view.scale = clamped;
    view.tx = px - worldX * view.scale;
    view.ty = py - worldY * view.scale;
    applyTransform();
  }

  function zoomByCenter(factor) {
    const rect = scrollEl.getBoundingClientRect();
    zoomAt(view.scale * factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function resetView() {
    view.tx = 0;
    view.ty = 0;
    view.scale = 1;
    applyTransform();
  }

  function fitView() {
    const vpW = scrollEl.clientWidth;
    const vpH = scrollEl.clientHeight;
    const stageW = stageEl.offsetWidth;
    const stageH = stageEl.offsetHeight;
    if (!vpW || !vpH || !stageW || !stageH) return;
    const pad = 20;
    const s = clampScale(Math.min((vpW - pad * 2) / stageW, (vpH - pad * 2) / stageH, 1));
    view.scale = s;
    view.tx = Math.round((vpW - stageW * s) / 2);
    view.ty = Math.max(pad, Math.round((vpH - stageH * s) / 2));
    applyTransform();
  }

  const COLL_BY_KEY = new Map(COLLECTIONS.map((c) => [c.key, c]));

  function nodeMemberships(n) {
    const out = [];
    if (n.collection && n.landmark) out.push({ collection: n.collection, number: n.landmark.number });
    for (const extra of n.also_in || []) {
      if (extra && extra.collection && typeof extra.number === "number") out.push(extra);
    }
    return out;
  }

  function memberNumber(n, collectionKey) {
    return nodeMemberships(n).find((m) => m.collection === collectionKey)?.number ?? null;
  }

  function membersOf(collectionKey) {
    return nodes
      .filter((n) => memberNumber(n, collectionKey) !== null)
      .sort((a, b) => memberNumber(a, collectionKey) - memberNumber(b, collectionKey));
  }

  function addOptGroup(select, label, items, collectionKey = null) {
    if (!items.length) return;
    const group = document.createElement("optgroup");
    group.label = label;
    for (const n of items) {
      const opt = document.createElement("option");
      opt.value = n.id;
      const num = collectionKey ? memberNumber(n, collectionKey) : n.landmark?.number;
      opt.textContent = num !== null && num !== undefined ? `#${num} · ${n.label}` : n.label;
      group.appendChild(opt);
    }
    select.appendChild(group);
  }

  const goalNodes = nodes.filter((n) => n.status === "target" || n.status === "long_horizon");
  addOptGroup(horizonSelect, "Targets & grand challenges", goalNodes.filter((n) => !n.landmark));
  for (const c of COLLECTIONS) {
    addOptGroup(horizonSelect, c.title, membersOf(c.key), c.key);
    const opt = document.createElement("option");
    opt.value = c.key;
    opt.textContent = `${c.title} + prerequisites`;
    collectionSelect.appendChild(opt);
  }

  const ancestorCache = new Map();
  function getAncestors(startId) {
    if (ancestorCache.has(startId)) return ancestorCache.get(startId);
    const seen = new Set();
    const stack = [startId];
    while (stack.length) {
      const cur = stack.pop();
      const node = byId.get(cur);
      if (!node) continue;
      const parents = [...(node.requires_all || [])];
      for (const grp of node.requires_any || []) parents.push(...grp);
      for (const p of parents) {
        if (!seen.has(p)) {
          seen.add(p);
          stack.push(p);
        }
      }
    }
    ancestorCache.set(startId, seen);
    return seen;
  }

  function getDescendants(startId) {
    const seen = new Set();
    const stack = [startId];
    while (stack.length) {
      const cur = stack.pop();
      for (const c of childrenMap.get(cur) || []) {
        if (!seen.has(c)) {
          seen.add(c);
          stack.push(c);
        }
      }
    }
    return seen;
  }

  function isUnblocked(node, allowImproving = false) {
    const ok = allowImproving
      ? new Set(["pass", "resolved", "improving"])
      : new Set(["pass", "resolved"]);
    if ((node.requires_all || []).some((p) => !ok.has(byId.get(p)?.status))) return false;
    for (const grp of node.requires_any || []) {
      if (!grp.some((p) => ok.has(byId.get(p)?.status))) return false;
    }
    return true;
  }

  // Share of transitive prerequisites that are already pass/resolved.
  function progress(id) {
    const ups = getAncestors(id);
    let done = 0;
    for (const p of ups) if (SATISFIED.has(byId.get(p)?.status)) done += 1;
    return { done, total: ups.size, pct: ups.size ? Math.round((100 * done) / ups.size) : 100 };
  }

  // Unmet prerequisites whose own prerequisites are all met: what to learn next to reach `id`.
  function nextSteps(id) {
    return [...getAncestors(id)]
      .map((p) => byId.get(p))
      .filter((p) => p && !SATISFIED.has(p.status) && isUnblocked(p, false))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  function computeVisibleSet() {
    let base;
    if (state.horizon !== "all") {
      base = new Set(getAncestors(state.horizon));
      base.add(state.horizon);
    } else if (state.collection !== "all") {
      base = new Set();
      for (const n of nodes) {
        if (memberNumber(n, state.collection) === null) continue;
        base.add(n.id);
        for (const a of getAncestors(n.id)) base.add(a);
      }
    } else {
      base = new Set(nodes.map((n) => n.id));
    }
    const q = state.search.trim().toLowerCase();
    return new Set(
      [...base].filter((id) => {
        const n = byId.get(id);
        if (state.status === "pass_resolved" && n.status !== "pass" && n.status !== "resolved") {
          return false;
        }
        if (state.status !== "all" && state.status !== "pass_resolved" && n.status !== state.status) {
          return false;
        }
        if (q) {
          const ms = nodeMemberships(n)
            .map((m) => {
              const p = COLL_BY_KEY.get(m.collection)?.prefix || "";
              return `${m.collection} ${p}#${m.number} #${m.number}`;
            })
            .join(" ");
          const hay = `${n.id} ${n.label} ${n.field} ${n.landmark?.by || ""} ${ms}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
    );
  }

  function chipHtml(n, suffix = "") {
    return `<button class="chip" data-jump="${escapeHtml(n.id)}">${escapeHtml(n.label)}${suffix ? ` <small>(${escapeHtml(suffix)})</small>` : ""}</button>`;
  }

  function renderFrontierQuick() {
    const readyH = nodes.filter((n) => n.status === "horizon" && isUnblocked(n, false));
    const nearH = nodes.filter(
      (n) => n.status === "horizon" && !isUnblocked(n, false) && isUnblocked(n, true)
    );
    const readyG = nodes.filter((n) => n.status === "active_gap" && isUnblocked(n, false));
    const horizonChips = [
      ...readyH.map((n) => chipHtml(n)),
      ...nearH.map((n) => chipHtml(n, "improving deps")),
    ].join("");

    const closest = COLLECTIONS.map((c) => {
      const ranked = membersOf(c.key)
        .filter((n) => !SATISFIED.has(n.status))
        .map((n) => ({ n, p: progress(n.id) }))
        .sort((a, b) => b.p.pct - a.p.pct || memberNumber(a.n, c.key) - memberNumber(b.n, c.key))
        .slice(0, 5);
      return `
        <h3>Closest in ${escapeHtml(c.title)}</h3>
        <div class="chip-list">${ranked.map(({ n, p }) => chipHtml(n, `${p.pct}% met`)).join("")}</div>`;
    }).join("");

    frontierQuick.innerHTML = `
      <h3>Unblocked Horizon (${readyH.length + nearH.length})</h3>
      <div class="chip-list">${horizonChips || '<span class="kv">None strictly unblocked</span>'}</div>
      <h3>Unblocked Active Gaps (${readyG.length})</h3>
      <div class="chip-list">${readyG.map((n) => chipHtml(n)).join("")}</div>
      ${closest}
    `;
  }

  function renderInspector(visibleSet) {
    if (!state.selectedId || !visibleSet.has(state.selectedId)) {
      inspectorEmpty.classList.remove("hidden");
      inspectorDetail.classList.add("hidden");
      return;
    }
    const n = byId.get(state.selectedId);
    const ups = [...getAncestors(n.id)];
    const downs = [...getDescendants(n.id)];
    const directDowns = childrenMap.get(n.id) || [];
    const targets = downs.filter((id) => {
      const node = byId.get(id);
      return (node?.status === "target" || node?.status === "long_horizon") && node.scoring !== false;
    });
    const prog = progress(n.id);
    const steps = SATISFIED.has(n.status) ? [] : nextSteps(n.id);
    const tierTitle = TIERS.find((t) => t.key === n.tier)?.title || n.tier;

    const chipRow = (ids, emptyText) =>
      ids.length
        ? `<div class="chip-list">${ids
            .map((id) => {
              const label = byId.get(id)?.label || id;
              return `<button class="chip" data-jump="${escapeHtml(id)}">${escapeHtml(label)}</button>`;
            })
            .join("")}</div>`
        : `<p>${escapeHtml(emptyText)}</p>`;

    const orHtml = (n.requires_any || []).length
      ? (n.requires_any || [])
          .map((grp, i) => `<div class="kv">OR group ${i + 1}:</div>${chipRow(grp, "")}`)
          .join("")
      : "";

    const lm = n.landmark;
    const membershipTags = nodeMemberships(n)
      .map((m) => {
        const c = COLL_BY_KEY.get(m.collection);
        const title = c ? c.title : m.collection;
        return `<span class="badge badge-landmark">${escapeHtml(title)} #${escapeHtml(m.number)}</span>`;
      })
      .join(" ");
    const landmarkHtml = lm
      ? `<div class="landmark-block">
          <div class="kv">${membershipTags}
            <span class="badge badge-landmark">${escapeHtml(LANDMARK_GLYPH[lm.state] || "")} ${escapeHtml(lm.state)}</span>
            ${lm.year ? ` · <code>${escapeHtml(lm.year)}</code>` : ""}</div>
          <p>${escapeHtml(lm.outcome)}</p>
          <p>Key names: ${escapeHtml(lm.by)}</p>
        </div>`
      : "";

    const pitfallHtml = n.pitfall
      ? `<div class="landmark-block"><div class="kv">Common misconception</div><p>${escapeHtml(n.pitfall)}</p></div>`
      : "";

    let nextHtml;
    if (SATISFIED.has(n.status)) {
      nextHtml = `<p>Already ${escapeHtml(n.status)}.</p>`;
    } else if (steps.length) {
      nextHtml = chipRow(steps.map((s) => s.id), "");
    } else if (isUnblocked(n, false)) {
      nextHtml = "<p>All prerequisites are met. This node is ready to work on.</p>";
    } else {
      nextHtml = "<p>No unmet prerequisite is ready yet.</p>";
    }

    inspectorEmpty.classList.add("hidden");
    inspectorDetail.classList.remove("hidden");
    inspectorDetail.innerHTML = `
      <h2>${escapeHtml(n.label)}</h2>
      <div class="kv">ID: <code>${escapeHtml(n.id)}</code></div>
      <div class="kv">Tier: <code>${escapeHtml(tierTitle)}</code></div>
      <div class="kv">Field: <code>${escapeHtml(n.field)}</code> · Depth: <code>${escapeHtml(n.depth)}</code></div>
      <div class="kv">Status: <span class="badge badge-${escapeHtml(n.status)}">${escapeHtml(STATUS_LABEL[n.status] || n.status)}</span></div>
      ${n.gap_ref ? `<div class="kv">Gap Ref: <code>${escapeHtml(n.gap_ref)}</code></div>` : ""}
      ${n.evidence_ref ? `<div class="kv">Evidence: <code>${escapeHtml(n.evidence_ref)}</code></div>` : ""}
      ${n.scoring === false ? '<p class="note">Index node: not counted in the leverage ranking.</p>' : ""}
      ${landmarkHtml}
      ${pitfallHtml}
      <h3>Prerequisites Met (${prog.done}/${prog.total} · ${prog.pct}%)</h3>
      <div class="prog"><div class="prog-bar"><i style="width:${prog.pct}%"></i></div></div>
      <h3>Learn Next (${steps.length})</h3>
      ${nextHtml}
      <h3>Direct Prerequisites (AND)</h3>
      ${chipRow(n.requires_all || [], "None (root primitive)")}
      ${orHtml ? `<h3>Alternative Prerequisites (OR)</h3>${orHtml}` : ""}
      <h3>Direct Unlocks (${directDowns.length})</h3>
      ${chipRow(directDowns, "None (terminal node)")}
      <h3>Reinforces (Non-DAG)</h3>
      ${chipRow(n.reinforces || [], "None")}
      <h3>Reachable Target Horizons (${targets.length})</h3>
      ${chipRow(targets, "None")}
      <h3>All Upstream Dependencies (${ups.length})</h3>
      ${chipRow(ups, "None")}
    `;
  }

  function drawEdges(shownSet, upstreamSet, downstreamSet) {
    const stageRect = stageEl.getBoundingClientRect();
    const s = view.scale || 1;
    const w = Math.max(stageEl.offsetWidth, stageEl.scrollWidth);
    const h = Math.max(stageEl.offsetHeight, stageEl.scrollHeight);
    edgeLayerEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
    edgeLayerEl.innerHTML = "";

    const focus = state.edgeMode === "focus";
    const coords = new Map();
    for (const id of shownSet) {
      const el = tierColumnsEl.querySelector(`[data-node-id="${id}"]`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      coords.set(id, {
        left: (r.left - stageRect.left) / s,
        right: (r.right - stageRect.left) / s,
        cy: (r.top - stageRect.top + r.height / 2) / s,
      });
    }

    const addPath = (fromId, toId, kind) => {
      const a = coords.get(fromId);
      const b = coords.get(toId);
      if (!a || !b) return;
      const sameColumn = Math.abs(a.left - b.left) < 10;
      const y1 = a.cy;
      const y2 = b.cy;
      let d;

      if (sameColumn) {
        const arcOut = Math.min(30, 14 + Math.abs(y2 - y1) * 0.08);
        if (kind === "reinforces") {
          const x1 = a.left;
          const x2 = b.left;
          d = `M ${x1} ${y1} C ${x1 - arcOut} ${y1}, ${x2 - arcOut} ${y2}, ${x2} ${y2}`;
        } else {
          const x1 = a.right;
          const x2 = b.right;
          d = `M ${x1} ${y1} C ${x1 + arcOut} ${y1}, ${x2 + arcOut} ${y2}, ${x2} ${y2}`;
        }
      } else {
        const x1 = kind === "reinforces" ? a.left : a.right;
        const x2 = kind === "reinforces" ? b.right : b.left;
        const dx = Math.max(40, Math.abs(x2 - x1) * 0.45);
        d =
          kind === "reinforces"
            ? `M ${x1} ${y1} C ${x1 - dx} ${y1 - 24}, ${x2 + dx} ${y2 - 24}, ${x2} ${y2}`
            : `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      }

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");

      // Focus mode keeps the dense map quiet until a node is selected.
      let stroke = "#475569";
      let opacity = state.selectedId ? (focus ? "0.05" : "0.14") : focus ? "0.2" : "0.55";
      let width = "1.5";
      if (kind === "or") {
        stroke = "#fbbf24";
        path.setAttribute("stroke-dasharray", "5 4");
      } else if (kind === "reinforces") {
        stroke = "#2dd4bf";
        path.setAttribute("stroke-dasharray", "2 4");
      }

      if (state.selectedId) {
        if (kind === "reinforces") {
          if (fromId === state.selectedId || toId === state.selectedId) {
            opacity = "0.95";
            width = "2.2";
          }
        } else {
          const activeUp = toId === state.selectedId || (upstreamSet.has(toId) && upstreamSet.has(fromId));
          const activeDown = fromId === state.selectedId || (downstreamSet.has(fromId) && downstreamSet.has(toId));
          if (activeUp) {
            stroke = "#38bdf8";
            opacity = "0.95";
            width = "2.2";
          } else if (activeDown) {
            stroke = "#4ade80";
            opacity = "0.95";
            width = "2.2";
          }
        }
      }

      path.setAttribute("stroke", stroke);
      path.setAttribute("stroke-opacity", opacity);
      path.setAttribute("stroke-width", width);
      edgeLayerEl.appendChild(path);
    };

    for (const id of shownSet) {
      const n = byId.get(id);
      for (const pid of n.requires_all || []) {
        if (shownSet.has(pid)) addPath(pid, id, "and");
      }
      for (const grp of n.requires_any || []) {
        for (const pid of grp) {
          if (shownSet.has(pid)) addPath(pid, id, "or");
        }
      }
      if (state.showReinforces) {
        for (const rid of n.reinforces || []) {
          if (shownSet.has(rid)) addPath(id, rid, "reinforces");
        }
      }
    }
  }

  function sortKey(n) {
    // Placement is by prerequisite structure only; landmark numbers are history, not order.
    return order.get(n.id);
  }

  function toggleSelected(id) {
    state.selectedId = state.selectedId === id ? null : id;
    render();
  }

  function render() {
    const visibleSet = computeVisibleSet();
    const collapsedTierOf = (id) => state.collapsed.has(byId.get(id).tier);
    const shownSet = new Set([...visibleSet].filter((id) => !collapsedTierOf(id)));
    const upstreamSet = state.selectedId ? getAncestors(state.selectedId) : new Set();
    const downstreamSet = state.selectedId ? getDescendants(state.selectedId) : new Set();

    const activeGapCount = [...visibleSet].filter((id) => byId.get(id).status === "active_gap").length;
    const horizonCount = [...visibleSet].filter((id) => byId.get(id).status === "horizon").length;
    summaryBadge.textContent = `${visibleSet.size} / ${nodes.length} nodes · ${TIERS.length} tiers · ${activeGapCount} gaps · ${horizonCount} horizon`;

    const openCount = TIERS.filter((t) => !state.collapsed.has(t.key)).length;
    tierColumnsEl.style.gridTemplateColumns = TIERS.map((t) =>
      state.collapsed.has(t.key) ? COLUMN_COLLAPSED : COLUMN_OPEN
    ).join(" ");
    stageEl.style.minWidth = `${
      openCount * COLUMN_OPEN_MIN + (TIERS.length - openCount) * 52 + (TIERS.length - 1) * COLUMN_GAP
    }px`;

    tierColumnsEl.innerHTML = "";
    for (const tier of TIERS) {
      const collapsed = state.collapsed.has(tier.key);
      const tierNodes = nodes
        .filter((n) => n.tier === tier.key && visibleSet.has(n.id))
        .sort((a, b) => sortKey(a) - sortKey(b));
      const metCount = tierNodes.filter((n) => SATISFIED.has(n.status)).length;

      const col = document.createElement("div");
      col.className = `tier-col${collapsed ? " is-collapsed" : ""}`;

      const header = document.createElement("button");
      header.type = "button";
      header.className = "tier-header";
      header.setAttribute("aria-expanded", String(!collapsed));
      header.title = tier.blurb || tier.title;
      header.innerHTML = `
        <span>${escapeHtml(tier.title)} (${tierNodes.length})</span>
        <span class="tier-sub">${metCount} met</span>`;
      header.addEventListener("click", () => {
        if (state.collapsed.has(tier.key)) state.collapsed.delete(tier.key);
        else state.collapsed.add(tier.key);
        render();
      });
      col.appendChild(header);

      if (!collapsed) {
        for (const n of tierNodes) {
          const card = document.createElement("div");
          card.className = `node-card status-${n.status}`;
          card.dataset.nodeId = n.id;
          card.tabIndex = 0;
          card.setAttribute("role", "button");
          card.setAttribute("aria-pressed", String(n.id === state.selectedId));

          if (state.selectedId) {
            if (n.id === state.selectedId) card.classList.add("is-selected");
            else if (upstreamSet.has(n.id)) card.classList.add("is-upstream");
            else if (downstreamSet.has(n.id)) card.classList.add("is-downstream");
            else card.classList.add("is-dimmed");
          }

          const prog = progress(n.id);
          const progHtml =
            prog.total && !SATISFIED.has(n.status)
              ? `<div class="prog" title="Transitive prerequisites that are pass/resolved">
                  <span>${prog.done}/${prog.total} prereqs</span>
                  <div class="prog-bar"><i style="width:${prog.pct}%"></i></div>
                </div>`
              : "";
          const memberships = nodeMemberships(n);
          const lmBadge = n.landmark
            ? (() => {
                const shown =
                  state.collection !== "all"
                    ? memberships.filter((m) => m.collection === state.collection)
                    : memberships;
                const tags = (shown.length ? shown : memberships)
                  .map((m) => {
                    const p = COLL_BY_KEY.get(m.collection)?.prefix || "";
                    const full = COLL_BY_KEY.get(m.collection)?.title || m.collection;
                    return `<span class="badge badge-landmark" title="${escapeHtml(full)} #${escapeHtml(m.number)}">${escapeHtml(p)}#${escapeHtml(m.number)}</span>`;
                  })
                  .join("");
                const st = `<span class="badge badge-landmark">${escapeHtml(LANDMARK_GLYPH[n.landmark.state] || "")} ${escapeHtml(n.landmark.state)}</span>`;
                return `${tags}${st}`;
              })()
            : "";

          card.innerHTML = `
            <div class="node-title">${escapeHtml(n.label)}</div>
            <div class="node-meta">
              <span class="badge badge-${escapeHtml(n.status)}">${escapeHtml(STATUS_LABEL[n.status] || n.status)}</span>
              <span class="badge">${escapeHtml(n.depth)}</span>
              ${lmBadge}
            </div>
            ${progHtml}
          `;
          card.addEventListener("click", () => {
            if (Date.now() < suppressClickUntil) return;
            toggleSelected(n.id);
          });
          card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleSelected(n.id);
            }
          });
          col.appendChild(card);
        }
      }
      tierColumnsEl.appendChild(col);
    }

    renderInspector(visibleSet);
    requestAnimationFrame(() => drawEdges(shownSet, upstreamSet, downstreamSet));
  }

  function syncControls() {
    horizonSelect.value = state.horizon;
    collectionSelect.value = state.collection;
    statusSelect.value = state.status;
    searchInput.value = state.search;
    edgeModeSelect.value = state.edgeMode;
    showReinforcesEl.checked = state.showReinforces;
  }

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn) return;
    const id = btn.dataset.jump;
    if (!byId.has(id)) return;
    state.horizon = "all";
    state.collection = "all";
    state.status = "all";
    state.search = "";
    state.collapsed.delete(byId.get(id).tier);
    state.selectedId = id;
    syncControls();
    render();
    scrollToNode(id);
  });

  // Pan to center `id` in the current viewport while preserving zoom level.
  function scrollToNode(id) {
    requestAnimationFrame(() => {
      const el = tierColumnsEl.querySelector(`[data-node-id="${id}"]`);
      if (!el) return;
      const stageRect = stageEl.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const s = view.scale || 1;
      const cx = (elRect.left - stageRect.left + elRect.width / 2) / s;
      const cy = (elRect.top - stageRect.top + elRect.height / 2) / s;
      view.tx = Math.round(scrollEl.clientWidth / 2 - cx * s);
      view.ty = Math.round(scrollEl.clientHeight / 2 - cy * s);
      applyTransform();
    });
  }

  horizonSelect.addEventListener("change", (e) => {
    state.horizon = e.target.value;
    if (state.horizon !== "all") {
      state.collection = "all";
      state.collapsed.delete(byId.get(state.horizon)?.tier);
    }
    syncControls();
    render();
    if (state.horizon !== "all") scrollToNode(state.horizon);
  });
  collectionSelect.addEventListener("change", (e) => {
    state.collection = e.target.value;
    if (state.collection !== "all") {
      state.horizon = "all";
      const first = membersOf(state.collection)[0];
      if (first) state.collapsed.delete(first.tier);
      syncControls();
      render();
      if (first) scrollToNode(first.id);
      return;
    }
    syncControls();
    render();
  });
  statusSelect.addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });
  edgeModeSelect.addEventListener("change", (e) => {
    state.edgeMode = e.target.value;
    render();
  });
  showReinforcesEl.addEventListener("change", (e) => {
    state.showReinforces = e.target.checked;
    render();
  });
  resetBtn.addEventListener("click", () => {
    state.horizon = "all";
    state.collection = "all";
    state.status = "all";
    state.search = "";
    state.showReinforces = true;
    state.edgeMode = "focus";
    state.selectedId = null;
    state.collapsed.clear();
    syncControls();
    resetView();
    render();
  });

  // Pointer drag-to-pan (works for mouse & single-finger touch).
  scrollEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".zoom-toolbar, .float-toggle")) return;
    if (e.button !== 0 && e.button !== 1) return;
    panState = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      tx: view.tx,
      ty: view.ty,
      moved: false,
    };
    scrollEl.classList.add("is-panning");
  });

  window.addEventListener("pointermove", (e) => {
    if (!panState || e.pointerId !== panState.id) return;
    const dx = e.clientX - panState.startX;
    const dy = e.clientY - panState.startY;
    if (!panState.moved && Math.hypot(dx, dy) > 5) {
      panState.moved = true;
    }
    if (panState.moved) {
      view.tx = panState.tx + dx;
      view.ty = panState.ty + dy;
      applyTransform();
    }
  });

  const endPan = (e) => {
    if (!panState || (e && e.pointerId !== panState.id)) return;
    if (panState.moved) {
      // Prevent click event on cards right after a drag gesture.
      suppressClickUntil = Date.now() + 80;
    }
    panState = null;
    scrollEl.classList.remove("is-panning");
  };
  window.addEventListener("pointerup", endPan);
  window.addEventListener("pointercancel", endPan);

  // Cursor-centered wheel zoom (handles mouse wheel & trackpad pinch).
  scrollEl.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0014);
      zoomAt(view.scale * factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  // Prevent accidental click toggling tier collapse right after dragging.
  tierColumnsEl.addEventListener(
    "click",
    (e) => {
      if (Date.now() < suppressClickUntil) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true
  );

  zoomInBtn?.addEventListener("click", () => zoomByCenter(1.2));
  zoomOutBtn?.addEventListener("click", () => zoomByCenter(1 / 1.2));
  zoomResetBtn?.addEventListener("click", () => resetView());
  zoomFitBtn?.addEventListener("click", () => fitView());

  // Collapsible top chrome and right inspector panel (persisted safely for file://).
  const UI_STORE_KEY = "gap-explorer.ui.v1";
  const uiState = { topCollapsed: false, inspectorCollapsed: false };
  try {
    const saved = JSON.parse(localStorage.getItem(UI_STORE_KEY) || "null");
    if (saved && typeof saved === "object") {
      uiState.topCollapsed = Boolean(saved.topCollapsed);
      uiState.inspectorCollapsed = Boolean(saved.inspectorCollapsed);
    }
  } catch {
    // Ignore storage errors under restricted file:// contexts.
  }

  function applyChromeState(reRender = true) {
    document.body.classList.toggle("is-top-collapsed", uiState.topCollapsed);
    document.body.classList.toggle("is-inspector-collapsed", uiState.inspectorCollapsed);
    toggleTopBtn?.setAttribute("aria-expanded", String(!uiState.topCollapsed));
    toggleInspectorBtn?.setAttribute("aria-expanded", String(!uiState.inspectorCollapsed));
    if (toggleInspectorBtn) {
      toggleInspectorBtn.textContent = uiState.inspectorCollapsed ? "◀" : "▶";
      toggleInspectorBtn.title = uiState.inspectorCollapsed
        ? "Expand right inspector panel (shortcut: ])"
        : "Collapse right inspector panel (shortcut: ])";
    }
    try {
      localStorage.setItem(UI_STORE_KEY, JSON.stringify(uiState));
    } catch {
      // Ignore storage errors.
    }
    if (reRender) requestAnimationFrame(() => render());
  }

  toggleTopBtn?.addEventListener("click", () => {
    uiState.topCollapsed = true;
    applyChromeState();
  });
  expandTopBtn?.addEventListener("click", () => {
    uiState.topCollapsed = false;
    applyChromeState();
  });
  toggleInspectorBtn?.addEventListener("click", () => {
    uiState.inspectorCollapsed = !uiState.inspectorCollapsed;
    applyChromeState();
  });
  expandInspectorBtn?.addEventListener("click", () => {
    uiState.inspectorCollapsed = false;
    applyChromeState();
  });

  window.addEventListener("keydown", (e) => {
    if (e.target instanceof Element && e.target.closest("input, select, textarea")) return;
    if (e.key === "[") {
      uiState.topCollapsed = !uiState.topCollapsed;
      applyChromeState();
    } else if (e.key === "]") {
      uiState.inspectorCollapsed = !uiState.inspectorCollapsed;
      applyChromeState();
    }
  });

  window.addEventListener("resize", () => render());
  renderFrontierQuick();
  syncControls();
  applyChromeState(false);
  applyTransform();
  render();
})();
