# Euclid's Elements — Deductive Atlas & Audit Hub

Dependency-free interactive atlas for all **15 books** of *Euclid's Elements* (**465 canonical** propositions in Books I–XIII + **15 apocryphal** propositions in Books XIV–XV), including postulates, common notions, hidden Lean 4 formal gaps, and an automated rigor auditor.

## Structure

```text
artifacts/euclid-atlas/
├── README.md     # Documentation & semantic version changelog
├── index.html    # App shell, toolbar, inspector, and modals
├── styles.css    # Dark-mode layout & SVG styles
├── data.js       # 544-node registry (Books I–XV, Book X taxonomy, bibliography, errata)
├── diagrams.js   # Procedural Byrne & Blueprint SVG diagram engine
└── app.js        # Layered DAG layout, pan/zoom, search, inspector, audit hub, exports
```

## Usage

Open `artifacts/euclid-atlas/index.html` directly in any browser (`file://` works), or jump to it from `artifacts/gap-explorer/index.html` via the **Plane Geometry**, **Right Triangle Altitude**, or **Non-Euclidean Geometry** nodes.

## Version

**`v1.1.0`**

- **`v1.1.0`** (2026-12-24): Moved `Export .lean` and `Export .json` into the **Audit & Governance** subnav; fixed canvas drag text-selection bug (`user-select: none` on SVG nodes/text + selection clear on `pointerdown`); removed unsolicited `Math-Training System Links` from `Ecosystem Ref`; separated per-node `audit` rigor notes out of the reading `Overview` tab into **Audit & Governance → Automated Graph & Rigor Auditor**; added a `Copy` button on the Lean 4 code block; added a draggable inspector resize handle and `↓ Bottom` / `→ Right` dock toggle (persisted in `localStorage`).
- **`v1.0.3`** (2026-12-24): Flattened the topbar into a compact single line (brand + `v1.0.3` + `465/465` + `15/15` inline, smaller icon/button padding), removed the `← Gap Explorer` link from the topbar, and restored `Export .lean`, `Export .json`, `Export Errata (.md)`, and `Statement` / `Symbolic Summary` inside the Lean 4 tab.
- **`v1.0.2`** (2026-12-24): Optimized the inspector feature surface — enlarged the figure stage from `158px` to `248px` (`440px` panel width), replaced the `GEOMETRIC FIGURE STAGE` header bar with floating `Byrne`/`Expand` overlay controls, moved `← Atlas`/`Book →` inline into the badge row, removed redundant section titles in the Lean 4 tab (`LEAN 4 DECLARATION`, `STATEMENT`, `SYMBOLIC SUMMARY`), shortened the brand title, and removed `Export .lean`, `Export .json`, and `Export Errata (.md)` buttons from the primary toolbars.
- **`v1.0.1`** (2026-12-24): Fixed geometric inaccuracies inherited from the original monolith in `diagrams.js`:
  - `I.47`/`I.48`: Replaced skewed hypotenuse quad `(155,17)` and non-square `70×56` base rect with an exact `3-4-5` Pythagorean construction (`a=36, b=48, c=60`), right-angle markers, and full altitude line from vertex `A` to the opposite side of the hypotenuse square.
  - `BookI`: Replaced non-right triangle / `90×45` rect with the exact Pythagorean construction.
  - `I.1`: Set circle radii equal to segment `AB` (`r=54`) so the equilateral apex `C` lies precisely on both circle intersections.
  - `I.29`/`I.31`/`P5`: Computed exact line intersections and slope angle `θ` for alternate-interior arcs.
  - `II.4`/`II.11`/`II.*`/`BookII`: Dissected true squares (`a² + 2ab + b²`, golden ratio for `II.11`).
  - `III.20`/`III.31`/`III.35`/`III.36`/`BookIII`: Placed all chord/triangle vertices strictly on circles via polar angles; computed exact chord-chord intersection for `III.35` and added a right-angle mark for `III.31`.
  - `H_*`/`P*`/`C*`: Computed exact circle-circle intersection dots (`dy = sqrt(r² − dx²)`).
  - `BookXIII`/`XII.*`/`BookXIV`/`BookXV`: Inscribed polygons and nested squares strictly on their circumcircles (`h = r/√2`).
- **`v1.0.0`** (2026-12-24): Refactored the truncated single-file HTML monolith (`euclid_s_elements_deductive_atlas_books_i_xiii_apocryphal_xiv_xv_audit_hub.html`) into the standard modular `artifacts/euclid-atlas/` layout. Completed the `EuclidDiagrams` renderer across all books (`I–XV`, axioms, hidden gaps, `X.111`) and implemented the full interactive `app.js` controller: Global Atlas, Book Micro-DAGs, Book X cluster filter & 13-class taxonomy matrix, P5 Boundary toggle, Formal Gaps toggle, Global Search, Lightbox modal, Lean 4 / JSON / Errata exports, and live Automated Graph & Rigor Auditor (verified 544 nodes, 0 cycles, 0 missing deps, Book I 29 P5-free / 19 P5-dependent).
