// ============================================================================
// PROCEDURAL SVG GEOMETRIC ILLUSTRATION ENGINE (100% COVERAGE: I–XV + AXIOMS)
// v1.0.1: Exact mathematical constructions for I.1, I.29/31/P5, I.47/48, II.4/11,
//         III.20/31/35/36, BookI, BookII, BookIII, BookXIII, BookXIV/XV.
// ============================================================================
const EuclidDiagrams = (() => {
  function palette(style) {
    if (style === "blueprint") {
      return {
        bg: "#061124", grid: "rgba(56,189,248,0.12)", stroke: "#e0f2fe", dim: "#38bdf8",
        accent: "#38bdf8", accent2: "#7dd3fc", accent3: "#0ea5e9",
        fill1: "rgba(56,189,248,0.18)", fill2: "rgba(14,165,233,0.22)", fill3: "rgba(125,211,252,0.14)", text: "#e0f2fe",
      };
    }
    return {
      bg: "#0c111d", grid: "rgba(245,158,11,0.06)", stroke: "#e2e8f0", dim: "#94a3b8",
      accent: "#f59e0b", accent2: "#ef4444", accent3: "#3b82f6",
      fill1: "rgba(239,68,68,0.28)", fill2: "rgba(245,158,11,0.32)", fill3: "rgba(59,130,246,0.28)", text: "#f8fafc",
    };
  }

  function makeCtx(p) {
    const els = [];
    const f = (n) => Number(n.toFixed(2));
    return {
      els,
      line(x1, y1, x2, y2, col = p.stroke, w = 2, dash = "") {
        els.push(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/>`);
      },
      rect(x, y, w, h, fill = "none", col = p.stroke, sw = 1.8) {
        els.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${col}" stroke-width="${sw}" rx="1"/>`);
      },
      circle(cx, cy, r, col = p.stroke, fill = "none", sw = 1.8, dash = "") {
        els.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" stroke="${col}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`);
      },
      ellipse(cx, cy, rx, ry, col = p.stroke, fill = "none", sw = 1.5, dash = "") {
        els.push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${col}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`);
      },
      poly(pts, fill = "none", col = p.stroke, sw = 1.8) {
        els.push(`<polygon points="${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ")}" fill="${fill}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"/>`);
      },
      polyline(pts, col = p.stroke, sw = 1.4) {
        els.push(`<polyline points="${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ")}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"/>`);
      },
      arc(cx, cy, r, a1, a2, col = p.accent, sw = 2) {
        const r1 = (a1 * Math.PI) / 180;
        const r2 = (a2 * Math.PI) / 180;
        const x1 = cx + r * Math.cos(r1);
        const y1 = cy + r * Math.sin(r1);
        const x2 = cx + r * Math.cos(r2);
        const y2 = cy + r * Math.sin(r2);
        const la = Math.abs(a2 - a1) > 180 ? 1 : 0;
        const sweep = a2 >= a1 ? 1 : 0;
        els.push(`<path d="M${f(x1)},${f(y1)} A${f(r)},${f(r)} 0 ${la},${sweep} ${f(x2)},${f(y2)}" fill="none" stroke="${col}" stroke-width="${sw}"/>`);
      },
      dot(x, y, col = p.accent, r = 3) {
        els.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${col}"/>`);
      },
      txt(x, y, s, col = p.text, sz = 11) {
        els.push(`<text x="${f(x)}" y="${f(y)}" fill="${col}" font-size="${sz}" font-family="monospace" font-weight="700" text-anchor="middle">${s}</text>`);
      },
    };
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function ptOnCircle(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function intersectLines([x1, y1], [x2, y2], [x3, y3], [x4, y4]) {
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den;
    const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den;
    return [px, py];
  }

  // Exact right-angle corner square at vertex V along unit directions u, v
  function rightAngleMark(g, v, p1, p2, size, col) {
    const d1 = Math.hypot(p1[0] - v[0], p1[1] - v[1]);
    const d2 = Math.hypot(p2[0] - v[0], p2[1] - v[1]);
    const u = [(p1[0] - v[0]) / d1, (p1[1] - v[1]) / d1];
    const w = [(p2[0] - v[0]) / d2, (p2[1] - v[1]) / d2];
    const a = [v[0] + u[0] * size, v[1] + u[1] * size];
    const b = [a[0] + w[0] * size, a[1] + w[1] * size];
    const c = [v[0] + w[0] * size, v[1] + w[1] * size];
    g.polyline([a, b, c], col, 1.3);
  }

  // Exact Pythagorean figure (right angle at A, legs AB horizontal b, AC vertical a)
  function drawPythagoras(g, p, ax, ay, a, b, showAltitude = true) {
    const A = [ax, ay];
    const B = [ax + b, ay];
    const C = [ax, ay - a];
    // Outward normal to CB pointing up-right: CB = (b, a) => perp = (a, -b)
    const Bp = [B[0] + a, B[1] - b];
    const Cp = [C[0] + a, C[1] - b];

    // Squares on the two legs
    g.rect(ax - a, ay - a, a, a, p.fill3, p.accent3);
    g.rect(ax, ay, b, b, p.fill2, p.accent);
    // Exact square on the hypotenuse
    g.poly([C, B, Bp, Cp], "rgba(16,185,129,0.22)", "#10b981");
    // Right triangle
    g.poly([A, B, C], p.fill1, p.accent2);
    // Right-angle symbol at A
    rightAngleMark(g, A, B, C, Math.min(8, a * 0.22), p.stroke);

    if (showAltitude) {
      // Foot H of perpendicular from A onto CB, extended to K on opposite edge CpBp
      const c2 = a * a + b * b;
      const tH = (a * a) / c2;
      const H = [C[0] + tH * b, C[1] + tH * a];
      const K = [H[0] + a, H[1] - b];
      g.line(A[0], A[1], K[0], K[1], p.accent, 1.5, "4,3");
      rightAngleMark(g, H, A, B, Math.min(6, a * 0.18), p.accent);
    }
  }

  // Exact square dissection (a + b)^2 = a^2 + 2ab + b^2
  function drawSquareSum(g, p, x, y, a, b) {
    const S = a + b;
    g.rect(x, y, S, S, p.fill3, p.accent3);
    g.rect(x, y, a, a, p.fill2, p.accent);
    g.rect(x + a, y + a, b, b, p.fill1, p.accent2);
    g.line(x + a, y, x + a, y + S, p.stroke, 1.2);
    g.line(x, y + a, x + S, y + a, p.stroke, 1.2);
  }

  // Exact inscribed angle configuration on circle(cx, cy, r)
  function drawInscribedAngle(g, p, cx, cy, r) {
    g.circle(cx, cy, r, p.accent3, p.fill3);
    const A = ptOnCircle(cx, cy, r, 140);
    const B = ptOnCircle(cx, cy, r, 40);
    const P = ptOnCircle(cx, cy, r, -90);
    g.poly([A, B, P], p.fill2, p.accent);
    g.line(cx, cy, A[0], A[1], p.accent2, 1.6);
    g.line(cx, cy, B[0], B[1], p.accent2, 1.6);
    g.dot(cx, cy, p.text, 3);
  }

  // Exact circle + inscribed square + inscribed dual diamond
  function drawApocryphalNested(g, p, cx, cy, r, label) {
    const h = r / Math.SQRT2;
    g.circle(cx, cy, r, p.accent2, "none", 1.5, "5,3");
    g.rect(cx - h, cy - h, h * 2, h * 2, p.fill3, p.accent3);
    g.poly([[cx, cy - h], [cx + h, cy], [cx, cy + h], [cx - h, cy]], p.fill2, p.accent);
    g.txt(140, 172, label, p.accent2, 10);
  }

  function draw(id, g, p) {
    const num = parseInt((id.split(".")[1] || "1"), 10) || 1;

    // 1. GLOBAL ATLAS BOOKS
    if (id.startsWith("Book")) {
      if (id === "BookI") {
        // Exact 3-4-5 Pythagorean theorem (a=36, b=48, c=60)
        drawPythagoras(g, p, 108, 118, 36, 48, false);
        g.txt(62, 34, "a² + b² = c²", p.accent, 10.5);
        return;
      }
      if (id === "BookII") {
        // Exact square: a=74, b=46, S=120
        drawSquareSum(g, p, 80, 32, 74, 46);
        g.txt(140, 172, "(a+b)² · φ", p.accent, 10);
        return;
      }
      if (id === "BookIII") { drawInscribedAngle(g, p, 140, 95, 58); return; }
      if (id === "BookIV") {
        g.circle(140, 95, 56, p.dim, "none");
        const pts = [];
        for (let i = 0; i < 5; i++) pts.push(ptOnCircle(140, 95, 56, -90 + i * 72));
        g.poly(pts, p.fill2, p.accent);
        return;
      }
      if (id === "BookV") {
        // Exact proportional bars: 120:80 = 180:120 (= 3:2)
        g.rect(48, 46, 120, 16, p.fill1, p.accent2);
        g.rect(48, 70, 80, 16, p.fill2, p.accent);
        g.rect(48, 112, 180, 16, p.fill3, p.accent3);
        g.rect(48, 136, 120, 16, p.fill2, p.accent);
        return;
      }
      if (id === "BookVI") {
        g.poly([[55, 152], [225, 152], [135, 34]], p.fill3, p.accent3);
        // Exact homothety k=0.58 from apex (135,34)
        const k = 0.58;
        const pL = [135 + (55 - 135) * k, 34 + (152 - 34) * k];
        const pR = [135 + (225 - 135) * k, 34 + (152 - 34) * k];
        g.poly([pL, pR, [135, 34]], p.fill2, p.accent);
        g.line(135, 34, 135, 152, p.accent2, 1.6, "4,3");
        return;
      }
      if (id === "BookVII" || id === "BookVIII" || id === "BookIX") {
        for (let i = 0; i < 4; i++) g.rect(48, 36 + i * 30, 185 - i * 42, 18, i % 2 ? p.fill2 : p.fill3, i % 2 ? p.accent : p.accent3);
        g.txt(140, 172, id === "BookVII" ? "gcd(a,b)" : id === "BookVIII" ? "a²:ab:b²" : "|Primes|=∞", p.accent, 10);
        return;
      }
      if (id === "BookX") {
        g.circle(140, 42, 16, p.accent, p.fill2); g.txt(140, 46, "M", p.text, 10);
        for (let i = 0; i < 6; i++) { g.rect(34 + i * 36, 80, 26, 20, p.fill3, p.accent3); g.rect(34 + i * 36, 114, 26, 20, p.fill1, p.accent2); }
        g.txt(140, 164, "13 Disjoint Irrationals", p.accent, 10);
        return;
      }
      if (id === "BookXI") {
        g.poly([[55, 135], [185, 135], [225, 95], [95, 95]], p.fill3, p.accent3);
        g.line(140, 115, 140, 35, p.accent, 2.4);
        g.line(140, 115, 180, 115, p.accent2, 1.6);
        g.line(140, 115, 120, 130, p.accent2, 1.6);
        return;
      }
      if (id === "BookXII") {
        g.circle(140, 95, 58, p.accent3, p.fill3);
        g.ellipse(140, 95, 58, 18, p.accent, "none", 1.5, "4,3");
        g.poly([[140, 37], [92, 126], [188, 126]], p.fill2, p.accent);
        g.txt(140, 172, "V ∝ d³ (Exhaustion)", p.accent, 10);
        return;
      }
      if (id === "BookXIII") {
        // Exactly inscribed regular pentagon (r=56) and inner triangle (r=38)
        g.circle(140, 95, 56, p.dim, "none", 1.4, "4,3");
        const pts5 = [];
        for (let i = 0; i < 5; i++) pts5.push(ptOnCircle(140, 95, 56, -90 + i * 72));
        g.poly(pts5, p.fill2, p.accent);
        const pts3 = [];
        for (let i = 0; i < 3; i++) pts3.push(ptOnCircle(140, 95, 36, -90 + i * 120));
        g.poly(pts3, p.fill1, p.accent2);
        g.txt(140, 172, "5 Platonic Solids", p.accent, 10);
        return;
      }
      drawApocryphalNested(g, p, 140, 92, 58, id === "BookXIV" ? "Hypsicles [Apoc]" : "Isidore Duals [Apoc]");
      return;
    }

    // 2. SPECIFIC LANDMARK PROPOSITIONS
    if (id === "I.1") {
      // Exact equilateral triangle: circle radius r === |AB| = 54
      const r = 54;
      const A = [140 - r / 2, 118];
      const B = [140 + r / 2, 118];
      const C = [140, 118 - (r * Math.sqrt(3)) / 2];
      g.circle(A[0], A[1], r, p.accent3, "none");
      g.circle(B[0], B[1], r, p.accent2, "none");
      g.poly([A, B, C], p.fill2, p.accent);
      g.dot(A[0], A[1], p.text, 2.8);
      g.dot(B[0], B[1], p.text, 2.8);
      g.dot(C[0], C[1], p.accent, 3.2);
      return;
    }
    if (id === "I.47" || id === "I.48") {
      // Exact 3-4-5 right triangle (a=36, b=48, c=60) with all 3 squares & exact altitude line
      // Bounds check: left = 108-36 = 72, bottom = 118+48 = 166, top = (118-36)-48 = 34, right = (108+48)+36 = 192
      drawPythagoras(g, p, 108, 118, 36, 48, true);
      return;
    }
    if (id === "I.29" || id === "I.31" || id === "P5") {
      const yTop = 65;
      const yBot = 128;
      const p1 = [95, 30];
      const p2 = [185, 165];
      g.line(40, yTop, 240, yTop, p.accent3, 2.2);
      g.line(40, yBot, 240, yBot, p.accent3, 2.2);
      g.line(p1[0], p1[1], p2[0], p2[1], p.accent, 2.2);
      const tTop = (yTop - p1[1]) / (p2[1] - p1[1]);
      const tBot = (yBot - p1[1]) / (p2[1] - p1[1]);
      const xTop = p1[0] + tTop * (p2[0] - p1[0]);
      const xBot = p1[0] + tBot * (p2[0] - p1[0]);
      const theta = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
      // Exact alternate interior angle arcs
      g.arc(xTop, yTop, 18, 0, theta, p.accent2);
      g.arc(xBot, yBot, 18, 180, 180 + theta, p.accent2);
      g.dot(xTop, yTop, p.text, 2.6);
      g.dot(xBot, yBot, p.text, 2.6);
      return;
    }
    if (id === "II.4" || id === "II.11") {
      const S = 124;
      const a = id === "II.11" ? S / ((1 + Math.sqrt(5)) / 2) : 76;
      const b = S - a;
      drawSquareSum(g, p, 78, 30, a, b);
      g.txt(140, 174, id === "II.11" ? "a(a−x)=x² (φ)" : "(a+b)²=a²+2ab+b²", p.accent, 10);
      return;
    }
    if (id === "III.20" || id === "III.31" || id === "III.35" || id === "III.36") {
      const cx = 140;
      const cy = 95;
      const r = 58;
      if (id === "III.31") {
        // Thales's theorem: diameter + apex strictly on circle + exact right-angle mark
        const A = ptOnCircle(cx, cy, r, 180);
        const B = ptOnCircle(cx, cy, r, 0);
        const P = ptOnCircle(cx, cy, r, -108);
        g.circle(cx, cy, r, p.accent3, p.fill3);
        g.line(A[0], A[1], B[0], B[1], p.stroke, 2);
        g.poly([A, B, P], p.fill2, p.accent);
        rightAngleMark(g, P, A, B, 9, p.stroke);
        g.dot(cx, cy, p.text, 2.6);
      } else if (id === "III.35") {
        // Exact chord endpoints on circle + exact intersection point
        const A = ptOnCircle(cx, cy, r, -152);
        const B = ptOnCircle(cx, cy, r, 32);
        const C = ptOnCircle(cx, cy, r, 134);
        const D = ptOnCircle(cx, cy, r, -42);
        const P = intersectLines(A, B, C, D);
        g.circle(cx, cy, r, p.accent3, p.fill3);
        g.line(A[0], A[1], B[0], B[1], p.accent, 2);
        g.line(C[0], C[1], D[0], D[1], p.accent2, 2);
        g.dot(P[0], P[1], p.text, 3.5);
      } else {
        drawInscribedAngle(g, p, cx, cy, r);
      }
      return;
    }
    if (id === "IV.10" || id === "IV.11" || id === "IV.15" || id === "IV.16") {
      const sides = id === "IV.15" ? 6 : id === "IV.16" ? 15 : 5;
      g.circle(140, 95, 58, p.dim, "none");
      const pts = [];
      for (let i = 0; i < sides; i++) pts.push(ptOnCircle(140, 95, 58, -90 + (i * 360) / sides));
      g.poly(pts, p.fill2, p.accent);
      return;
    }
    if (id === "IX.20" || id === "IX.36") {
      for (let i = 0; i < 5; i++) {
        g.circle(56 + i * 42, 88, 14, i === 4 ? p.accent2 : p.accent, i === 4 ? p.fill1 : p.fill2);
        g.txt(56 + i * 42, 92, id === "IX.20" ? ["2", "3", "5", "7", "p"][i] : ["1", "2", "4", "8", "2ᵖ"][i], p.text, 10);
      }
      g.txt(140, 148, id === "IX.20" ? "∏pᵢ + 1 ⇒ New Prime" : "2^(p−1)(2^p − 1)", p.accent, 10);
      return;
    }

    // 3. BOOK-SPECIFIC PROCEDURAL RENDERERS (100% DETERMINISTIC COVERAGE)
    if (id.startsWith("X.") || id.startsWith("X_Def") || id.startsWith("H_X_") || id.startsWith("Imp_")) {
      if (id === "X.1") {
        let w = 200;
        for (let i = 0; i < 5; i++) { g.rect(40, 26 + i * 28, w, 18, i % 2 ? p.fill2 : p.fill3, i % 2 ? p.accent : p.accent3); w *= 0.5; }
        g.line(58, 20, 58, 170, p.accent2, 1.8, "4,3");
        g.txt(180, 164, "A/2ⁿ < ε", p.accent, 10);
        return;
      }
      if (id === "X.111") {
        g.circle(140, 44, 15, p.accent, p.fill2); g.txt(140, 48, "M", p.text, 10);
        for (let i = 0; i < 6; i++) {
          g.rect(28 + i * 38, 78, 30, 22, p.fill3, p.accent3);
          g.rect(28 + i * 38, 112, 30, 22, p.fill1, p.accent2);
          g.line(43 + i * 38, 100, 43 + i * 38, 112, p.dim, 1.2, "3,2");
        }
        g.txt(140, 164, "13 Pairwise Disjoint Classes", p.accent, 10);
        return;
      }
      const n = ALL_NODES.get(id);
      const cl = n?.cluster || "A";
      const colors = { A: p.accent, B: p.accent3, C: "#10b981", D: p.accent, E: p.accent2, F: "#a78bfa" };
      const c = colors[cl] || p.accent;
      const wA = 70 + ((num * 17) % 70);
      const wB = 180 - wA;
      g.rect(48, 62, wA, 34, p.fill2, c);
      g.rect(48 + wA, 62, Math.max(24, wB), 34, cl === "E" || cl === "F" ? p.fill1 : p.fill3, cl === "E" || cl === "F" ? p.accent2 : p.accent3);
      g.txt(48 + wA / 2, 83, "a", p.text, 11);
      g.txt(48 + wA + Math.max(24, wB) / 2, 83, "b", p.text, 11);
      g.line(48, 116, 48 + wA + Math.max(24, wB), 116, p.dim, 1.4, "4,2");
      g.txt(140, 146, `Class ${cl} · ${esc(id)}`, c, 10);
      return;
    }

    if (/^P[1-5]$/.test(id) || /^C[1-5]$/.test(id) || id.startsWith("H_")) {
      const r = 42;
      const dx = 30;
      const dy = Math.sqrt(r * r - dx * dx);
      g.circle(140 - dx, 95, r, id.startsWith("H_") ? "#a78bfa" : "#10b981", "none", 1.8, id.startsWith("H_") ? "5,3" : "");
      g.circle(140 + dx, 95, r, p.accent3, "none", 1.8, id.startsWith("H_") ? "5,3" : "");
      g.dot(140, 95 - dy, p.accent, 3.5);
      g.dot(140, 95 + dy, p.accent, 3.5);
      g.line(60, 95, 220, 95, p.dim, 1.4, "3,3");
      g.txt(140, 166, esc(id) + (id.startsWith("H_") ? " [Formal Gap]" : " [Axiom]"), id.startsWith("H_") ? "#a78bfa" : "#34d399", 10);
      return;
    }

    if (id.startsWith("I.")) {
      const topX = 140 - (((num * 11) % 35) - 17);
      const topY = 46;
      const ang = (Math.atan2(topY - 138, topX - 65) * 180) / Math.PI;
      g.poly([[65, 138], [215, 138], [topX, topY]], p.fill2, p.accent);
      g.line(topX, topY, topX, 138, p.accent3, 1.5, "4,3");
      g.arc(65, 138, 22, ang, 0, p.accent2, 1.6);
      g.txt(140, 168, esc(id), p.accent, 10);
      return;
    }

    if (id.startsWith("II.")) {
      const S = 114;
      const split = 40 + ((num * 19) % 44);
      drawSquareSum(g, p, 83, 36, split, S - split);
      g.txt(140, 170, esc(id) + " · Area Algebra", p.accent, 10);
      return;
    }

    if (id.startsWith("III.")) {
      const cx = 140;
      const cy = 92;
      const r = 56;
      const deg = (num * 26) % 360;
      const P = ptOnCircle(cx, cy, r, deg);
      const Q = ptOnCircle(cx, cy, r, deg + 120);
      g.circle(cx, cy, r, p.accent3, p.fill3);
      g.line(P[0], P[1], Q[0], Q[1], p.accent, 2.1);
      g.line(cx, cy, P[0], P[1], p.accent2, 1.5, "3,2");
      g.dot(cx, cy, p.text, 3);
      g.dot(P[0], P[1], p.accent, 3.2);
      g.dot(Q[0], Q[1], p.accent, 3.2);
      g.txt(140, 170, esc(id) + " · Circle", p.accent, 10);
      return;
    }

    if (id.startsWith("IV.")) {
      const sides = [3, 4, 5, 6, 15][num % 5];
      g.circle(140, 92, 54, p.dim, "none", 1.4, "4,3");
      const pts = [];
      for (let i = 0; i < sides; i++) pts.push(ptOnCircle(140, 92, 54, -90 + (i * 360) / sides));
      g.poly(pts, p.fill2, p.accent);
      g.txt(140, 170, `${esc(id)} · ${sides}-gon`, p.accent, 10);
      return;
    }

    if (id.startsWith("V.") || id.startsWith("V_")) {
      const s = 0.55 + ((num % 4) * 0.12);
      g.rect(48, 42, 180, 16, p.fill3, p.accent3);
      g.rect(48, 66, Math.round(180 * s), 16, p.fill2, p.accent);
      g.rect(48, 108, 140, 16, p.fill3, p.accent3);
      g.rect(48, 132, Math.round(140 * s), 16, p.fill1, p.accent2);
      g.txt(140, 170, `${esc(id)} · a:b = c:d`, p.accent, 10);
      return;
    }

    if (id.startsWith("VI.") || id.startsWith("VI_")) {
      const sc = 0.5 + ((num % 3) * 0.12);
      g.poly([[52, 148], [228, 148], [132, 34]], p.fill3, p.accent3);
      const tx = 52 + (228 - 52) * sc;
      g.poly([[52, 148], [tx, 148], [52 + (132 - 52) * sc, 148 - (148 - 34) * sc]], p.fill2, p.accent);
      g.txt(140, 170, `${esc(id)} · Similarity`, p.accent, 10);
      return;
    }

    if (id.startsWith("VII.") || id.startsWith("VII_") || id.startsWith("VIII.") || id.startsWith("IX.") || id.startsWith("IX_")) {
      for (let i = 0; i < 4; i++) {
        const w = Math.max(24, 188 - i * (28 + (num % 14)));
        g.rect(46, 36 + i * 28, w, 17, i % 2 ? p.fill2 : p.fill3, i % 2 ? p.accent : p.accent3);
        g.txt(46 + w / 2, 48 + i * 28, ["a", "b", "r₁", "d"][i], p.text, 9.5);
      }
      g.txt(140, 170, `${esc(id)} · Arithmetic`, p.accent, 10);
      return;
    }

    if (id.startsWith("XI.") || id.startsWith("XI_")) {
      g.poly([[64, 134], [186, 134], [220, 98], [98, 98]], p.fill3, p.accent3);
      g.poly([[64, 72], [186, 72], [220, 36], [98, 36]], p.fill2, p.accent);
      g.line(64, 134, 64, 72, p.stroke, 1.6);
      g.line(186, 134, 186, 72, p.stroke, 1.6);
      g.line(220, 98, 220, 36, p.stroke, 1.6);
      g.line(98, 98, 98, 36, p.dim, 1.3, "4,3");
      g.txt(140, 168, `${esc(id)} · Solid 3D`, p.accent, 10);
      return;
    }

    if (id.startsWith("XII.") || id.startsWith("XII_")) {
      g.circle(140, 88, 54, p.accent3, p.fill3);
      g.ellipse(140, 88, 54, 16, p.accent, "none", 1.5, "4,3");
      const n = 4 + (num % 5) * 2;
      const pts = [];
      for (let i = 0; i < n; i++) pts.push(ptOnCircle(140, 88, 54, -90 + (i * 360) / n));
      g.poly(pts, p.fill2, p.accent, 1.4);
      g.txt(140, 168, `${esc(id)} · Exhaustion`, p.accent, 10);
      return;
    }

    if (id.startsWith("XIII.") || id.startsWith("XIII_")) {
      const sides = [3, 4, 5, 6, 8][num % 5];
      g.circle(140, 90, 56, p.dim, "none", 1.4, "4,3");
      const pts = [];
      for (let i = 0; i < sides; i++) pts.push(ptOnCircle(140, 90, 56, -90 + (i * 360) / sides));
      g.poly(pts, p.fill2, p.accent);
      for (let i = 0; i < sides; i++) g.line(140, 90, pts[i][0], pts[i][1], p.accent3, 1.1, "3,2");
      g.txt(140, 170, `${esc(id)} · Polyhedron`, p.accent, 10);
      return;
    }

    if (id.startsWith("XIV.") || id.startsWith("XV.")) {
      drawApocryphalNested(g, p, 140, 90, 56, `${esc(id)} [Apocryphal]`);
      return;
    }

    g.rect(64, 42, 152, 104, p.fill3, p.accent3);
    g.circle(140, 94, 34, p.accent, p.fill2);
    g.txt(140, 170, esc(id), p.accent, 10);
  }

  function render(id, style = "byrne", opts = {}) {
    const p = palette(style);
    const g = makeCtx(p);
    draw(id, g, p);
    const w = opts.width || 280;
    const h = opts.height || 190;
    const gridLines = opts.compact
      ? ""
      : `<defs><pattern id="eg-${style}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="${p.grid}" stroke-width="0.8"/></pattern></defs><rect width="280" height="190" fill="url(#eg-${style})"/>`;
    return `<svg viewBox="0 0 280 190" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="190" fill="${p.bg}" rx="6"/>${gridLines}${g.els.join("")}</svg>`;
  }

  return { render, palette };
})();
