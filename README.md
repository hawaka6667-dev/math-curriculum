# Math Curriculum

> **ELIH (Explain Like I'm Human):** translating mathematics into human language.
>
> A typed **math dependency DAG**, **FrontMath / frontier problem tracker**, and suite of **interactive textbook artifacts** — with **Lean 4 / Mathlib** integration actively rolling out.

<p align="center">
  <img src="./docs/screenshots/gap-explorer.png" alt="Gap Dependency Explorer v2.2.0 — DAG edges, prerequisites, artifacts, and Lean 4 inspector" width="100%" />
</p>

## Core Focus

- **Dependency DAG first (`training/gap-graph.json`)** — `125` canonical concepts across `7` tiers (`primitive` → `frontier`) linked by typed `AND/OR` prerequisites and non-DAG reinforcement arcs. Zero-dep validation enforces acyclicity and tier order (`scripts/validate_dag.py`).
- **Lean 4 / Mathlib (in progress, `training/lean4.json`)** — `59` nodes currently mapped to `117` pinned `mathlib4` declarations, automatically verified in CI (`.github/workflows/lean4.yml`, Lean `v4.38.0-rc2`).
- **FrontMath / Frontier Tracking (`materials/*.json`)** — `7` mountable problem packs (`59` problems: Hilbert's 23, Smale's 18, Millennium 7, Landau's 4, Greek Constructions 3, Other 3, Erdős 1) plus trunk-vs-leaf generality lenses (`materials/analysis/generality.json`).
- **Bring Your Own Data (BYOD)** — core engine and data are strictly separated. Swap in custom JSON graphs, textbook packs, artifact mappings (`training/artifacts.json`), or Lean 4 manifests with no UI edits. *(Sample node states and `training/daily/` are optional reference state only.)*

## Interactive Artifacts

Turning textbooks and theorems into hands-on, playable sandboxes you can open directly in a browser (click any screenshot to launch):

| | |
| --- | --- |
| <a href="artifacts/euclid-atlas/index.html"><img src="./docs/screenshots/euclid-atlas.png" alt="Euclid's Elements Deductive Atlas v1.1.0" width="100%" /></a> | <a href="artifacts/primes_in_arithmetic_progressions_modular_matrix_workbench.html"><img src="./docs/screenshots/primes-ap-matrix.png" alt="Primes in Arithmetic Progressions Modular Matrix" width="100%" /></a> |
| <a href="artifacts/regular_polygons_heptadecagon_gauss_wantzel_overview_workbench.html"><img src="./docs/screenshots/regular-polygons.png" alt="Regular Polygons and Heptadecagon Gauss-Wantzel Workbench" width="100%" /></a> | <a href="artifacts/phyllotaxis_vogel_s_spiral_parastichy_analysis.html"><img src="./docs/screenshots/phyllotaxis-spiral.png" alt="Phyllotaxis and Vogel's Spiral Parastichy Analysis" width="100%" /></a> |
| <a href="artifacts/interactive_visual_im_cb255a34052a385a.html"><img src="./docs/screenshots/gaussian-curvature.png" alt="Constant Gaussian Curvature Explorer" width="100%" /></a> | <a href="artifacts/2d_cellular_automaton_simulator.html"><img src="./docs/screenshots/cellular-automaton-2d.png" alt="2D Cellular Automaton Simulator" width="100%" /></a> |

## Quick Start

```bash
python scripts/validate_dag.py --sync   # Validate DAG + sync explorer & artifact links
python scripts/materials.py --sync      # Sync frontier problem packs (optional)
# Open artifacts/gap-explorer/index.html (or any artifact) directly in a browser
```

## Roadmap

- [x] Typed `AND/OR` dependency DAG (`125` nodes) + FrontMath/frontier problem packs (`59` problems)
- [x] Lean 4 / Mathlib CI verification pipeline (`59` nodes, `117` declarations)
- [x] `8` interactive textbook & theorem artifacts (including the 544-node *Euclid's Elements* atlas)
- [ ] Broaden **Lean 4 / Mathlib** coverage across remaining DAG nodes
- [ ] **More classic math textbooks** — build structured DAGs and interactive atlases for additional canonical textbooks
- [ ] **More artifacts & teaching tools** — expand theorem sandboxes, guided tutorials, and dedicated visual tools
- [ ] **3D dependency graph** — explore large-scale prerequisite DAGs and cross-field links in interactive 3D
- [ ] **Wiki integration** — connect DAG nodes, textbook notes, and formal proofs to a browsable knowledge wiki
- [ ] **Paper modeling** — decompose research/arXiv papers into dependency nodes, assumptions, and interactive visual models
- [ ] **Lean 4 documentation modeling** — turn Lean 4 / Mathlib docs and proof trees into interactive, visual dependency maps
- [ ] **Interdisciplinary expansion (`PhysLib`, etc.)** — extend DAG mapping and formal links into physics and adjacent sciences

---

See [`DIRECTION.md`](DIRECTION.md) for architectural intent.
