// Display names: full name, short marker, or both. Data ids and names are never changed.
(() => {
  "use strict";
  const KEY = "gap-explorer.labels.v1";
  const prefs = { mode: "name", code: true, year: true };
  try {
    Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || "{}"));
  } catch {
    // Storage may be unavailable under file://.
  }
  const data = () => window.GAP_MARKERS || { nodes: {}, codes: {} };

  // extra: { codes: [...], events: [[year, who]] } for entries the marker file does not list.
  function marker(id, extra = {}) {
    const own = data().nodes[id] || {};
    const codes = [...new Set([...(own.codes || []), ...(extra.codes || [])])];
    const events = own.events || extra.events || [];
    const parts = [];
    if (prefs.year && events.length) parts.push(events.map((e) => e.filter(Boolean).join(", ")).join(" / "));
    if (prefs.code && codes.length) parts.push(codes.join(" "));
    return parts.join(" · ");
  }

  function text(id, name, extra) {
    const short = prefs.mode === "name" ? "" : marker(id, extra);
    if (!short) return name;
    return prefs.mode === "both" ? `${short} — ${name}` : short;
  }

  window.gapLabels = { marker, text, code: (pack, number) => (number != null && data().codes[pack] ? `${data().codes[pack]}${number}` : "") };

  const mode = document.getElementById("label-mode");
  const code = document.getElementById("label-code");
  const year = document.getElementById("label-year");
  mode.value = prefs.mode;
  code.checked = prefs.code;
  year.checked = prefs.year;
  const apply = () => {
    Object.assign(prefs, { mode: mode.value, code: code.checked, year: year.checked });
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      // Ignore.
    }
    window.dispatchEvent(new Event("gap-labels"));
  };
  for (const el of [mode, code, year]) el.addEventListener("change", apply);
})();
