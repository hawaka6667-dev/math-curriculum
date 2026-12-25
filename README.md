# Math Curriculum

> **A zero-dependency math dependency DAG, frontier problem tracker, and Lean 4-verified interactive artifact framework.**

`math-curriculum` organizes mathematical concepts and theorems into a **typed directed acyclic graph (DAG)**, tracks **frontier / FrontMath** problem collections against their prerequisite bottlenecks, and pairs each node with browser-based **interactive artifact tutorials** and **CI-verified Lean 4 / Mathlib declarations**.

Built with a strict **engine-vs-data separation**: institutions, research teams, and curriculum builders can inspect the reference dataset out of the box or **import their own JSON graphs, problem packs, textbook mappings, and Lean 4 manifests** without modifying the UI or toolchain.

<p align="center">
  <img src="./docs/screenshots/gap-explorer.png" alt="Gap Dependency Explorer v2.2.0" width="100%" />
</p>

## Why This Matters (Product & Architecture Intent)

Evaluating mathematical readiness, curriculum coverage, or frontier problem bottlenecks usually breaks down into disconnected spreadsheets, static PDFs, and unverified links. This repository provides a **reviewable, machine-validated foundation**:

- **Frontier / FrontMath Problem Tracking** — map open and landmark problem collections (Hilbert, Smale, Clay Millennium, Landau, Greek Constructions, Erdős, or custom internal benchmarks) onto a canonical dependency DAG. Inspect prerequisite cones, resistance age signals, and **trunk vs. leaf** generality lenses (`materials/analysis/generality.json`) to separate load-bearing theorems from isolated problems.
- **Typed Dependency DAG (`AND/OR`)** — model exact prerequisite structure across tiers (`primitive` → `frontier`) with zero-dependency cycle detection, tier-order validation, alias resolution, and automated frontier reporting (`scripts/validate_dag.py`).
- **Interactive Artifact Tutorials** — turn abstract theorems and dynamical models into self-contained, browser-runnable HTML/CSS/JS sandboxes (`artifacts/`) that make intuition inspectable without local build toolchains.
- **CI-Verified Lean 4 / Mathlib Grounding** — link concept nodes directly to pinned `mathlib4` declaration names and validate every declaration automatically in GitHub Actions (`.github/workflows/lean4.yml`, Lean `v4.38.0-rc2`).
- **Bring Your Own Data (BYOD)** — the core engine is decoupled from any single curriculum or user. Swap in custom JSON datasets for graphs, problem packs, markers, or formal declarations and rebuild the static explorer in seconds.

## Interactive Artifacts (Screenshots)

Every artifact under `artifacts/` is a standalone static web bundle (`file://` and GitHub Pages compatible, Semantic Versioned):

### 1. Gap Dependency Explorer (`v2.2.0`)

Primary DAG navigation, frontier problem tracking, and Lean 4 inspection interface.

- **System Map:** tiered `AND/OR` prerequisite graph (`95` reference nodes across `7` tiers `L0`–`L6`) with **Goal** cone isolation and **Learn Next** / **Unblocked Horizon** panels.
- **Frontier Problems Panel:** mountable, disposable problem packs (`materials/*.json`) with age markers, state tags, and concept hints. Stale or missing concept IDs degrade safely without breaking the graph.
- **Analysis Lenses:** toggleable generality analysis (`materials/analysis/generality.json`) to highlight **trunks** vs. **leaves**.
- **Switchable Markers & Lean 4 Toggle:** switch between full names, short markers (`year / author`, codes such as `h5`, `e359`), or both; inspect pinned **Mathlib 4** declarations linked directly to source.

### 2. ODE Plotter (`v1.0.0`)

Interactive first-order ordinary differential equation sandbox for exploring `dy/dt = f(t, y)` without external dependencies.

- Preset models (growth, cooling, forced response) plus a restricted expression parser for custom right-hand sides (`t`, `y`, `pi`, `e`, trig/exp/log/sqrt/abs).
- Fourth-order Runge-Kutta (RK4) numerical integration overlaid on a live direction field with interactive zoom, initial condition markers, auto/manual Y-range, and PNG export.

![ODE Plotter](./docs/screenshots/ode-plotter.png)

## Reference Dataset Snapshot

The repository ships with a sample dataset illustrating the schema and CI pipeline:

| Layer | File | Current Reference Scale |
| --- | --- | --- |
| **Canonical DAG** | `training/gap-graph.json` | `95` nodes · `7` tiers (`primitive`, `foundation`, `core`, `intermediate`, `bridge`, `graduate`, `frontier`) |
| **Lean 4 / Mathlib** | `training/lean4.json` | `59` nodes → `117` Mathlib declarations (CI-checked against Lean `v4.38.0-rc2`) |
| **Frontier Problem Packs** | `materials/*.json` | `7` packs (`59` problems): Hilbert's 23, Smale's 18, Millennium 7, Landau's 4, Greek Constructions 3, Other 3, Erdős 1 |
| **Analysis Lenses** | `materials/analysis/` | `generality.json` (trunk vs. leaf classification) |
| **Interactive Artifacts** | `artifacts/` | `gap-explorer` (`v2.2.0`), `ode-plotter` (`v1.0.0`) |

> Note: Sample node states (`pass`, `resolved`, `improving`, `active_gap`, `target`, `horizon`) and optional files under `training/daily/` and `profile/` serve only as an example instance of the schema. The system itself is agnostic to individual learners.

## Bring Your Own Data (Custom Dataset Import)

To use this framework with your own curriculum, textbook translation project, or frontier problem benchmark:

| Custom Data | Where to Put / Replace | Validation & Sync |
| --- | --- | --- |
| **Concept / Theorem DAG** | `training/gap-graph.json` | `python scripts/validate_dag.py --sync` |
| **Lean 4 / Mathlib Links** | `training/lean4.json` | `python scripts/lean4_check.py` (auto-run in CI) |
| **Switchable Short Markers** | `training/markers.json` | `python scripts/validate_dag.py --sync` |
| **Frontier / Custom Problem Packs** | `materials/<pack>.json` | `python scripts/materials.py --sync` |
| **Analysis Lenses** | `materials/analysis/<lens>.json` | Loaded on demand by `Gap Explorer` |

### Key Architectural Guarantees

1. **System and materials are strictly decoupled:** the core engine never depends on specific problem packs, allowing it to scale to thousands of frontier problems (e.g., Erdős / FrontMath-style trackers) with lazy resolution.
2. **Schema-checked & deterministic:** `validate_dag.py` enforces acyclicity, valid tier ordering, alias consistency, and synced explorer bundles before deployment.
3. **CI-backed formal integrity:** `.github/workflows/lean4.yml` compiles every declaration listed in `training/lean4.json` against the pinned `mathlib4` commit; `.github/workflows/pages.yml` rebuilds and deploys `Gap Explorer` to GitHub Pages.

## Quick Start

```bash
# 1. Validate DAG integrity and sync explorer data
python scripts/validate_dag.py --sync

# 2. Sync mountable problem packs (optional)
python scripts/materials.py --sync

# 3. Run unit tests for ODE Plotter (requires Node.js)
node artifacts/ode-plotter/test.js

# 4. Open any interactive artifact directly in a browser
#    - artifacts/gap-explorer/index.html
#    - artifacts/ode-plotter/index.html
```

## Roadmap

- [x] Typed `AND/OR` dependency DAG with automated validation and frontier table generation
- [x] Mountable frontier problem packs (`Hilbert 23`, `Smale 18`, `Millennium 7`, `Landau 4`, `Greek Constructions 3`, `Erdős`)
- [x] CI-verified Lean 4 / Mathlib 4 declaration mapping (`59` nodes, `117` declarations)
- [x] Two zero-dependency interactive artifacts (`Gap Explorer`, `ODE Plotter`)
- [ ] Expand **FrontMath / frontier problem tracking** with automated pack ingestion and richer age/bottleneck views
- [ ] Translate and structure additional classic/modern math textbooks into importable graph + concept packs
- [ ] Convert more theorems into guided **interactive artifact game tutorials** (explore → conjecture → proof → Lean 4)
- [ ] Broaden Lean 4 / Mathlib coverage across remaining DAG tiers

## Repository Structure

```text
math-curriculum/
├── .github/workflows/
│   ├── lean4.yml               # CI check of Lean 4 / Mathlib declarations
│   └── pages.yml               # GitHub Pages build & deploy for Gap Explorer
├── DIRECTION.md                # Architectural intent & maintenance boundaries
├── artifacts/
│   ├── gap-explorer/           # Interactive DAG, frontier tracker & Lean 4 explorer (v2.2.0)
│   └── ode-plotter/            # Interactive first-order ODE sandbox (v1.0.0)
├── docs/screenshots/           # Verified artifact screenshots
├── materials/                  # Pluggable frontier problem packs + analysis lenses
│   └── analysis/generality.json
├── notes/                      # Standard mathematical terminology & LaTeX conventions
├── scripts/
│   ├── validate_dag.py         # Zero-dep DAG cycle, tier, sync & frontier validator
│   ├── materials.py            # Problem-pack loader & sync
│   ├── lean4_check.py          # Generates Lean 4 declaration check file
│   └── probe_menu.py           # Optional graph-driven item selector
├── training/
│   ├── gap-graph.json          # Canonical typed AND/OR dependency DAG
│   ├── lean4.json              # Pinned Mathlib 4 declaration mappings
│   ├── markers.json            # Switchable year/author & code markers
│   ├── policy.json             # Configurable selection knobs
│   └── gap-dag.md              # Auto-generated frontier & blocker tables
└── profile/                    # Optional workspace presentation preferences (sample)
```

Before structural changes, read [`DIRECTION.md`](DIRECTION.md).
