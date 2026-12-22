// Problem materials: a layer on top of the system map. Packs load only when ticked.
(() => {
  "use strict";
  const panel = document.getElementById("materials-panel");
  const packsEl = document.getElementById("materials-packs");
  const body = document.getElementById("materials-body");
  const loaded = new Map();
  const chosen = new Set();
  const lenses = new Map();
  const mounted = new Set();
  window.GAP_MATERIALS = {};
  window.GAP_LENSES = {};
  let indexRequested = false;

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  function script(src, ok, fail) {
    const el = document.createElement("script");
    el.src = src;
    el.onload = ok;
    el.onerror = fail;
    document.head.appendChild(el);
  }

  // Age is the rough difficulty signal. Without a per-problem year it is a lower bound from the list's year.
  function age(p, listedYear) {
    const from = p.posed_year ?? listedYear;
    if (from == null) return "?";
    const to = p.settled_year ?? new Date().getFullYear();
    return `${p.posed_year == null ? "≥" : ""}${to - from}y`;
  }

  function concept(raw) {
    const ex = window.gapExplorer;
    const id = ex.resolve(raw);
    return ex.has(id)
      ? `<button class="chip" data-concept="${esc(id)}">${esc(id)} <small>(${esc(ex.node(id).status)})</small></button>`
      : `<span class="chip chip-stale" title="No such system concept any more">${esc(raw)} (stale)</span>`;
  }

  function notes(id) {
    return [...mounted].map((key) => {
      const note = lenses.get(key)?.entries?.[id];
      if (!note) return "";
      return Object.entries(note).map(([k, v]) => `<div>${k === "evidence" ? "" : `<b>${esc(k)}:</b> `}${esc(v)}</div>`).join("");
    }).join("");
  }

  function addLens({ key, title }) {
    const label = document.createElement("label");
    label.className = "toggle";
    label.innerHTML = `<input type="checkbox" /> <span>Lens: ${esc(title)}</span>`;
    label.querySelector("input").addEventListener("change", (e) => {
      if (!e.target.checked) {
        mounted.delete(key);
        return render();
      }
      mounted.add(key);
      if (lenses.has(key)) return render();
      script(`materials/lens-${encodeURIComponent(key)}.js`, () => {
        lenses.set(key, window.GAP_LENSES[key]);
        render();
      }, () => mounted.delete(key));
    });
    packsEl.appendChild(label);
  }

  function render() {
    const html = [...chosen].map((key) => {
      const pack = loaded.get(key);
      if (!pack) return "";
      const rows = (pack.problems || []).map((p) => {
        const name = p.title || p.id;
        const code = window.gapLabels.code(key, p.number);
        const years = [p.posed_year, p.settled_year].filter((y) => y != null).map((y) => [String(y), ""]);
        const shown = window.gapLabels.text(p.id, name, { codes: code ? [code] : [], events: years });
        return `
        <tr>
          <td><strong title="${esc(name)}">${shown === name && p.number != null ? `#${esc(p.number)} ` : ""}${esc(shown)}</strong>
            ${p.outcome ? `<details><summary>Notes</summary><p>${esc(p.outcome)}</p><p>${esc(p.by)}</p></details>` : ""}
            ${p.pitfall ? `<p>Misconception: ${esc(p.pitfall)}</p>` : ""}</td>
          <td>${esc(age(p, pack.listed_year))}</td>
          <td>${esc(p.state || "?")}</td>
          ${mounted.size ? `<td>${notes(p.id)}</td>` : ""}
          <td>${(p.concepts || []).map(concept).join("")}</td>
        </tr>`;
      }).join("");
      return `<h3>${esc(pack.title || key)}</h3>
        <table><thead><tr><th>Problem</th><th>Age</th><th>State</th>${mounted.size ? "<th>Analysis</th>" : ""}<th>Concepts (hints)</th></tr></thead>
        <tbody>${rows}</tbody></table>`;
    }).join("");
    body.innerHTML = html || "<p>Tick a pack to load it.</p>";
  }

  function addPack({ key, title }) {
    const label = document.createElement("label");
    label.className = "toggle";
    label.innerHTML = `<input type="checkbox" /> <span>${esc(title)}</span>`;
    label.querySelector("input").addEventListener("change", (e) => {
      if (!e.target.checked) {
        chosen.delete(key);
        return render();
      }
      chosen.add(key);
      if (loaded.has(key)) return render();
      script(`materials/${encodeURIComponent(key)}.js`, () => {
        loaded.set(key, window.GAP_MATERIALS[key]);
        render();
      }, () => {
        body.textContent = `Pack "${key}" is not available.`;
      });
    });
    packsEl.appendChild(label);
  }

  window.addEventListener("gap-labels", render);
  document.getElementById("materials-btn").addEventListener("click", () => {
    panel.classList.toggle("hidden");
    if (indexRequested) return;
    indexRequested = true;
    script("materials/index.js", () => {
      (window.GAP_MATERIALS_INDEX || []).forEach(addPack);
      script("materials/lenses.js", () => (window.GAP_LENS_INDEX || []).forEach(addLens), () => {});
    }, () => {
      body.textContent = "No materials. Run: python scripts/materials.py --sync";
    });
  });
  document.getElementById("materials-close").addEventListener("click", () => panel.classList.add("hidden"));
  body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-concept]");
    if (!btn) return;
    panel.classList.add("hidden");
    window.gapExplorer.jump(btn.dataset.concept);
  });
})();
