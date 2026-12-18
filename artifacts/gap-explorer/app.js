(() => {
  const data = window.GAP_GRAPH_DATA;
  if (!data || !Array.isArray(data.nodes)) {
    document.getElementById("summary-badge").textContent = "Missing graph-data.js";
    return;
  }

  const TIERS = [
    { key: "primitive", title: "0 · Primitives" },
    { key: "core", title: "1 · Core" },
    { key: "bridge", title: "2 · Bridges" },
    { key: "target", title: "3 · Targets" },
    { key: "long_horizon", title: "4 · Long Horizon" },
  ];

  const STATUS_LABEL = {
    resolved: "RESOLVED",
    pass: "PASS",
    improving: "IMPROVING",
    active_gap: "ACTIVE GAP",
    horizon: "HORIZON",
    target: "TARGET",
    long_horizon: "LONG HORIZON",
  };

  const nodes = data.nodes;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const childrenMap = new Map(nodes.map((n) => [n.id, []]));
  for (const n of nodes) {
    for (const p of n.requires_all || []) childrenMap.get(p)?.push(n.id);
    for (const grp of n.requires_any || []) {
      for (const p of grp) childrenMap.get(p)?.push(n.id);
    }
  }

  const state = {
    horizon: "all",
    status: "all",
    search: "",
    showReinforces: true,
    selectedId: null,
  };

  const horizonSelect = document.getElementById("horizon-select");
  const statusSelect = document.getElementById("status-select");
  const searchInput = document.getElementById("search-input");
  const showReinforcesEl = document.getElementById("show-reinforces");
  const resetBtn = document.getElementById("reset-btn");
  const tierColumnsEl = document.getElementById("tier-columns");
  const edgeLayerEl = document.getElementById("edge-layer");
  const stageEl = document.getElementById("graph-stage");
  const summaryBadge = document.getElementById("summary-badge");
  const inspectorEmpty = document.getElementById("inspector-empty");
  const inspectorDetail = document.getElementById("inspector-detail");
  const frontierQuick = document.getElementById("frontier-quick");

  for (const n of nodes) {
    if (n.status === "target" || n.status === "long_horizon") {
      const opt = document.createElement("option");
      opt.value = n.id;
      opt.textContent = n.label;
      horizonSelect.appendChild(opt);
    }
  }

  function getAncestors(startId) {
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

  function isUnblocked(node) {
    const ok = new Set(["pass", "resolved"]);
    if ((node.requires_all || []).some((p) => !ok.has(byId.get(p)?.status))) return false;
    for (const grp of node.requires_any || []) {
      if (!grp.some((p) => ok.has(byId.get(p)?.status))) return false;
    }
    return true;
  }

  function computeVisibleSet() {
    let base = new Set(nodes.map((n) => n.id));
    if (state.horizon !== "all") {
      base = getAncestors(state.horizon);
      base.add(state.horizon);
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
          const hay = `${n.id} ${n.label} ${n.field}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
    );
  }

  function renderFrontierQuick() {
    const readyH = nodes.filter((n) => n.status === "horizon" && isUnblocked(n));
    const readyG = nodes.filter((n) => n.status === "active_gap" && isUnblocked(n));
    frontierQuick.innerHTML = `
      <h3>Unblocked Horizon (${readyH.length})</h3>
      <div class="chip-list">${readyH.map((n) => `<button class="chip" data-jump="${n.id}">${n.label}</button>`).join("") || '<span class="kv">None strictly unblocked</span>'}</div>
      <h3>Unblocked Active Gaps (${readyG.length})</h3>
      <div class="chip-list">${readyG.map((n) => `<button class="chip" data-jump="${n.id}">${n.label}</button>`).join("")}</div>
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
    const targets = downs.filter((id) => {
      const st = byId.get(id)?.status;
      return st === "target" || st === "long_horizon";
    });

    const chipRow = (ids, emptyText) =>
      ids.length
        ? `<div class="chip-list">${ids.map((id) => `<button class="chip" data-jump="${id}">${byId.get(id)?.label || id}</button>`).join("")}</div>`
        : `<p>${emptyText}</p>`;

    const orHtml = (n.requires_any || []).length
      ? (n.requires_any || [])
          .map((grp, i) => `<div class="kv">OR group ${i + 1}:</div>${chipRow(grp, "")}`)
          .join("")
      : "";

    inspectorEmpty.classList.add("hidden");
    inspectorDetail.classList.remove("hidden");
    inspectorDetail.innerHTML = `
      <h2>${n.label}</h2>
      <div class="kv">ID: <code>${n.id}</code></div>
      <div class="kv">Field: <code>${n.field}</code> · Depth: <code>${n.depth}</code></div>
      <div class="kv">Status: <span class="badge badge-${n.status}">${STATUS_LABEL[n.status]}</span></div>
      ${n.gap_ref ? `<div class="kv">Gap Ref: <code>${n.gap_ref}</code></div>` : ""}
      ${n.evidence_ref ? `<div class="kv">Evidence: <code>${n.evidence_ref}</code></div>` : ""}
      <h3>Direct Prerequisites (AND)</h3>
      ${chipRow(n.requires_all || [], "None (root primitive)")}
      ${orHtml ? `<h3>Alternative Prerequisites (OR)</h3>${orHtml}` : ""}
      <h3>Reinforces (Non-DAG)</h3>
      ${chipRow(n.reinforces || [], "None")}
      <h3>Reachable Target Horizons (${targets.length})</h3>
      ${chipRow(targets, "None")}
      <h3>All Upstream Dependencies (${ups.length})</h3>
      ${chipRow(ups, "None")}
    `;
  }

  function drawEdges(visibleSet, upstreamSet, downstreamSet) {
    const stageRect = stageEl.getBoundingClientRect();
    const w = Math.max(stageEl.scrollWidth, stageRect.width);
    const h = Math.max(stageEl.scrollHeight, stageRect.height);
    edgeLayerEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
    edgeLayerEl.innerHTML = "";

    const coords = new Map();
    for (const id of visibleSet) {
      const el = tierColumnsEl.querySelector(`[data-node-id="${id}"]`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      coords.set(id, {
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        cy: r.top - stageRect.top + r.height / 2,
      });
    }

    const addPath = (fromId, toId, kind) => {
      const a = coords.get(fromId);
      const b = coords.get(toId);
      if (!a || !b) return;
      const x1 = kind === "reinforces" ? a.left : a.right;
      const y1 = a.cy;
      const x2 = kind === "reinforces" ? b.right : b.left;
      const y2 = b.cy;
      const dx = Math.max(40, Math.abs(x2 - x1) * 0.45);
      const d =
        kind === "reinforces"
          ? `M ${x1} ${y1} C ${x1 - dx} ${y1 - 24}, ${x2 + dx} ${y2 - 24}, ${x2} ${y2}`
          : `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");

      let stroke = "#475569";
      let opacity = state.selectedId ? "0.14" : "0.55";
      let width = "1.5";
      if (kind === "or") {
        stroke = "#fbbf24";
        path.setAttribute("stroke-dasharray", "5 4");
      } else if (kind === "reinforces") {
        stroke = "#2dd4bf";
        path.setAttribute("stroke-dasharray", "2 4");
      }

      if (state.selectedId) {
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

      path.setAttribute("stroke", stroke);
      path.setAttribute("stroke-opacity", opacity);
      path.setAttribute("stroke-width", width);
      edgeLayerEl.appendChild(path);
    };

    for (const id of visibleSet) {
      const n = byId.get(id);
      for (const pid of n.requires_all || []) {
        if (visibleSet.has(pid)) addPath(pid, id, "and");
      }
      for (const grp of n.requires_any || []) {
        for (const pid of grp) {
          if (visibleSet.has(pid)) addPath(pid, id, "or");
        }
      }
      if (state.showReinforces) {
        for (const rid of n.reinforces || []) {
          if (visibleSet.has(rid)) addPath(id, rid, "reinforces");
        }
      }
    }
  }

  function render() {
    const visibleSet = computeVisibleSet();
    const upstreamSet = state.selectedId ? getAncestors(state.selectedId) : new Set();
    const downstreamSet = state.selectedId ? getDescendants(state.selectedId) : new Set();

    const activeGapCount = [...visibleSet].filter((id) => byId.get(id).status === "active_gap").length;
    const horizonCount = [...visibleSet].filter((id) => byId.get(id).status === "horizon").length;
    summaryBadge.textContent = `${visibleSet.size} / ${nodes.length} nodes · ${activeGapCount} gaps · ${horizonCount} horizon`;

    tierColumnsEl.innerHTML = "";
    for (const tier of TIERS) {
      const col = document.createElement("div");
      col.className = "tier-col";
      const header = document.createElement("div");
      header.className = "tier-header";
      header.textContent = tier.title;
      col.appendChild(header);

      const tierNodes = nodes.filter((n) => n.tier === tier.key && visibleSet.has(n.id));
      for (const n of tierNodes) {
        const card = document.createElement("div");
        card.className = `node-card status-${n.status}`;
        card.dataset.nodeId = n.id;

        if (state.selectedId) {
          if (n.id === state.selectedId) card.classList.add("is-selected");
          else if (upstreamSet.has(n.id)) card.classList.add("is-upstream");
          else if (downstreamSet.has(n.id)) card.classList.add("is-downstream");
          else card.classList.add("is-dimmed");
        }

        card.innerHTML = `
          <div class="node-title">${n.label}</div>
          <div class="node-meta">
            <span class="badge badge-${n.status}">${STATUS_LABEL[n.status]}</span>
            <span class="badge">${n.depth}</span>
          </div>
        `;
        card.addEventListener("click", () => {
          state.selectedId = state.selectedId === n.id ? null : n.id;
          render();
        });
        col.appendChild(card);
      }
      tierColumnsEl.appendChild(col);
    }

    renderInspector(visibleSet);
    requestAnimationFrame(() => drawEdges(visibleSet, upstreamSet, downstreamSet));
  }

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn) return;
    const id = btn.dataset.jump;
    if (!byId.has(id)) return;
    state.horizon = "all";
    state.status = "all";
    state.search = "";
    horizonSelect.value = "all";
    statusSelect.value = "all";
    searchInput.value = "";
    state.selectedId = id;
    render();
    tierColumnsEl.querySelector(`[data-node-id="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  });

  horizonSelect.addEventListener("change", (e) => {
    state.horizon = e.target.value;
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
  showReinforcesEl.addEventListener("change", (e) => {
    state.showReinforces = e.target.checked;
    render();
  });
  resetBtn.addEventListener("click", () => {
    state.horizon = "all";
    state.status = "all";
    state.search = "";
    state.showReinforces = true;
    state.selectedId = null;
    horizonSelect.value = "all";
    statusSelect.value = "all";
    searchInput.value = "";
    showReinforcesEl.checked = true;
    render();
  });

  window.addEventListener("resize", () => render());
  renderFrontierQuick();
  render();
})();
