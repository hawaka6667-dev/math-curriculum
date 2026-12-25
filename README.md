# Math Curriculum

> **A zero-dependency math dependency DAG, FrontMath / frontier problem tracker, and Lean 4-verified interactive artifact suite.**
>
> **In plain English:** translating mathematics into human language — *说人话：就是把数学翻译成人话。*

`math-curriculum` organizes mathematical concepts and theorems into a **typed directed acyclic graph (DAG)**, tracks **frontier / FrontMath** problem collections against their prerequisite bottlenecks, and pairs nodes with browser-based **interactive artifact tutorials** and **CI-verified Lean 4 / Mathlib declarations**.

Built with strict **engine-vs-data separation**: institutions, research teams, and curriculum builders can audit the reference dataset out of the box or **import their own JSON graphs, problem packs, textbook mappings, and Lean 4 manifests** without modifying the UI or toolchain.

<p align="center">
  <img src="./docs/screenshots/gap-explorer.png" alt="Gap Dependency Explorer v2.2.0 — 125 nodes across 7 tiers" width="100%" />
</p>

## Why This Exists (Product & Review Intent)

Evaluating mathematical readiness, textbook coverage, or frontier problem bottlenecks usually breaks down into disconnected spreadsheets, static PDFs, and unverified links. This repository provides a **reviewable, machine-validated foundation**:

- **FrontMath & Frontier Problem Tracking** — map open and landmark problem collections (Hilbert, Smale, Clay Millennium, Landau, Greek Constructions, Erdős, or custom internal benchmarks) onto a canonical dependency DAG. Inspect prerequisite cones, resistance age signals, and **trunk vs. leaf** generality lenses (`materials/analysis/generality.json`) to separate load-bearing theorems from isolated problems.
- **Typed Dependency DAG (`AND/OR`)** — model exact prerequisite structure across 7 tiers (`primitive` → `frontier`) with zero-dependency cycle detection, tier-order validation, alias resolution, and automated frontier reporting (`scripts/validate_dag.py`).
- **Interactive Artifact Tutorials** — turn abstract theorems and dynamical models into self-contained, browser-runnable HTML/CSS/JS workbenches and atlases (`artifacts/`) that make intuition inspectable without local build toolchains.
- **CI-Verified Lean 4 / Mathlib Grounding** — link concept nodes directly to pinned `mathlib4` declaration names and validate every declaration automatically in GitHub Actions (`.github/workflows/lean4.yml`, Lean `v4.38.0-rc2`).
- **Bring Your Own Data (BYOD)** — the core engine is decoupled from any single curriculum or user. Swap in custom JSON datasets for graphs, problem packs, markers, artifacts, or formal declarations and rebuild the static explorer in seconds.

## Reference Dataset Snapshot

| Layer | File | Current Reference Scale |
| --- | --- | --- |
| **Canonical DAG** | `training/gap-graph.json` | **`125` nodes** · `7` tiers (`primitive`, `foundation`, `core`, `intermediate`, `bridge`, `graduate`, `frontier`) |
| **Lean 4 / Mathlib** | `training/lean4.json` | **`59` nodes** → **`117` Mathlib declarations** (CI-checked against Lean `v4.38.0-rc2`) |
| **Frontier Problem Packs** | `materials/*.json` | **`7` packs (`59` problems)**: Hilbert's 23, Smale's 18, Millennium 7, Landau's 4, Greek Constructions 3, Other 3, Erdős 1 |
| **Analysis Lenses** | `materials/analysis/` | `generality.json` (trunk vs. leaf classification) |
| **Artifact Registry** | `training/artifacts.json` | `7` theorem/model artifacts mapped to DAG nodes + `Gap Explorer` (`8` total) |

> Note: Sample node states (`8` pass · `10` resolved · `17` improving · `50` active gaps · `4` target · `36` horizon) and optional files under `training/daily/` and `profile/` serve solely as an example instance of the schema. The system itself is agnostic to individual learners.

## Interactive Artifact Gallery (All 8 Artifacts)

Every artifact under `artifacts/` is a static, browser-runnable bundle (`file://` and GitHub Pages compatible).

### 1. Gap Dependency Explorer (`v2.2.0`)

Primary DAG navigation, FrontMath / frontier problem tracking, artifact launcher (`artifacts.js`), and Lean 4 inspection interface. Shown at the top of this README.

- **System Map:** `125` concepts across `7` tiers with **Goal** cone isolation, **Unblocked Horizon**, and **Learn Next** panels.
- **Mountable Problem Packs & Analysis Lenses:** tick packs (`materials/*.json`) and generality lenses (`trunk` / `leaf`) on demand. Stale or missing concept IDs degrade safely without breaking the graph.
- **Switchable Markers & Lean 4 Toggle:** toggle `Name` / `Marker` / `Both`, `Year / author`, `Codes`, and pinned **Mathlib 4** declarations linked directly to source.

### 2. Euclid's Elements — Deductive Atlas & Audit Hub (`v1.1.0`)

`artifacts/euclid-atlas/index.html` — Modular 544-node deductive atlas covering all **15 books** of *Euclid's Elements* (`465` canonical + `15` apocryphal propositions), procedural Byrne & Blueprint SVG diagrams, hidden Lean 4 formal gaps, automated rigor auditor (0 cycles verified), and `.lean` / `.json` / errata `.md` exports.

![Euclid's Elements Deductive Atlas](./docs/screenshots/euclid-atlas.png)

### 3. Primes in Arithmetic Progressions — Modular Matrix Workbench

`artifacts/primes_in_arithmetic_progressions_modular_matrix_workbench.html` — Empirical workbench for Green–Tao (2004), primorial moduli (`W = 210`), vertical prime APs (`199 + 210k`), local modular obstructions, and Cramér heuristics.

![Primes in Arithmetic Progressions Modular Matrix](./docs/screenshots/primes-ap-matrix.png)

### 4. Regular Polygons & Heptadecagon (Gauss–Wantzel)

`artifacts/regular_polygons_heptadecagon_gauss_wantzel_overview_workbench.html` — Interactive Richmond (1893) compass-and-straightedge construction for `n = 17`, quadratic tower / Galois periods, nested radical expression for `cos(2π/17)`, and constructibility overview grid (`n = 3..32`).

![Regular Polygons & Heptadecagon Workbench](./docs/screenshots/regular-polygons.png)

### 5. Phyllotaxis & Vogel's Spiral — Parastichy Analysis

`artifacts/phyllotaxis_vogel_s_spiral_parastichy_analysis.html` — Interactive Vogel model (`r_n = c√n, θ_n = nα`) with golden/Lucas/rational angle presets, chirality controls, live parastichy arm inspection (`Q₁ = 34, Q₂ = 21`), diagnostics, and rigor notes.

![Phyllotaxis & Vogel's Spiral](./docs/screenshots/phyllotaxis-spiral.png)

### 6. ODE Plotter (`v1.0.0`)

`artifacts/ode-plotter/index.html` — Zero-dependency first-order ODE sandbox (`dy/dt = f(t, y)`) with preset models, restricted expression parser, fourth-order Runge-Kutta (RK4) integration, direction field overlay, zoom/range controls, and PNG export.

![ODE Plotter](./docs/screenshots/ode-plotter.png)

### 7. Constant Gaussian Curvature Explorer

`artifacts/interactive_visual_im_cb255a34052a385a.html` — Side-by-side comparison of spherical (`K = +1`), Euclidean (`K = 0`), and hyperbolic (`K = -1`) geodesic triangles with live **Gauss–Bonnet** angle excess/defect readout (`α + β + γ − π = K · Area(T)`).

![Constant Gaussian Curvature Explorer](./docs/screenshots/gaussian-curvature.png)

### 8. 2D Cellular Automaton Simulator

`artifacts/2d_cellular_automaton_simulator.html` — Interactive 2D CA simulator supporting custom `B/S` rules, Moore / von Neumann neighborhoods, toroidal / bounded boundaries, synchronous / asynchronous updates, age shading, and classic presets (Gosper Gun, Pulsar, R-pentomino, Acorn).

![2D Cellular Automaton Simulator](./docs/screenshots/cellular-automaton-2d.png)

## Bring Your Own Data (Custom Dataset Import)

Swap any layer below with your own JSON data — no UI changes required:

| Custom Data | File | Validate & Sync |
| --- | --- | --- |
| **Concept / Theorem DAG** | `training/gap-graph.json` | `python scripts/validate_dag.py --sync` |
| **Interactive Artifact Links** | `training/artifacts.json` | `python scripts/validate_dag.py --sync` |
| **Lean 4 / Mathlib Mappings** | `training/lean4.json` | `python scripts/lean4_check.py` (auto-run in CI) |
| **Switchable Short Markers** | `training/markers.json` | `python scripts/validate_dag.py --sync` |
| **Frontier / Custom Problem Packs** | `materials/<pack>.json` | `python scripts/materials.py --sync` |
| **Analysis Lenses** | `materials/analysis/<lens>.json` | Mounted on demand in `Gap Explorer` |

### Key Architectural Guarantees

1. **System and materials are strictly decoupled:** the core DAG never depends on specific problem packs, allowing it to scale to large frontier benchmarks (e.g., Erdős / FrontMath-style trackers) with lazy resolution.
2. **Schema-checked & deterministic:** `validate_dag.py` enforces acyclicity, tier ordering, alias consistency, and synced explorer bundles before deployment.
3. **CI-backed formal integrity:** `.github/workflows/lean4.yml` compiles every declaration listed in `training/lean4.json` against the pinned `mathlib4` commit; `.github/workflows/pages.yml` rebuilds and deploys `Gap Explorer` to GitHub Pages.

## Quick Start

```bash
# 1. Validate DAG integrity and sync explorer bundles
python scripts/validate_dag.py --sync

# 2. Sync mountable problem packs (optional)
python scripts/materials.py --sync

# 3. Run unit tests for ODE Plotter (requires Node.js)
node artifacts/ode-plotter/test.js

# 4. Open any interactive artifact directly in a browser (file:// works)
#    - artifacts/gap-explorer/index.html
#    - artifacts/euclid-atlas/index.html
#    - artifacts/ode-plotter/index.html
```

## Roadmap

- [x] Typed `AND/OR` dependency DAG (`125` nodes) with automated validation and frontier table generation
- [x] Mountable frontier problem packs (`Hilbert 23`, `Smale 18`, `Millennium 7`, `Landau 4`, `Greek Constructions 3`, `Erdős`)
- [x] CI-verified Lean 4 / Mathlib 4 declaration mapping (`59` nodes, `117` declarations)
- [x] `8` zero-dependency interactive artifacts including the 544-node *Euclid's Elements* Deductive Atlas
- [ ] Expand **FrontMath / frontier problem tracking** with automated pack ingestion and richer age/bottleneck views
- [ ] Translate and structure additional classic/modern math textbooks into importable graph + artifact packs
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
│   ├── gap-explorer/           # Primary DAG, frontier tracker & Lean 4 explorer (v2.2.0)
│   ├── euclid-atlas/           # Euclid's Elements Deductive Atlas I–XV (v1.1.0)
│   ├── ode-plotter/            # First-order ODE sandbox (v1.0.0)
│   └── *.html                  # 5 standalone interactive theorem/model workbenches
├── docs/screenshots/           # Verified screenshots of all 8 artifacts
├── materials/                  # Pluggable frontier problem packs + analysis lenses
├── notes/                      # Standard mathematical terminology & LaTeX conventions
├── scripts/
│   ├── validate_dag.py         # Zero-dep DAG cycle, tier, sync & frontier validator
│   ├── materials.py            # Problem-pack loader & sync
│   ├── lean4_check.py          # Generates Lean 4 declaration check file
│   └── probe_menu.py           # Optional graph-driven item selector
├── training/
│   ├── gap-graph.json          # Canonical typed AND/OR dependency DAG (125 nodes)
│   ├── artifacts.json          # Artifact-to-concept registry (7 mapped items)
│   ├── lean4.json              # Pinned Mathlib 4 declaration mappings (59 nodes)
│   ├── markers.json            # Switchable year/author & code markers
│   ├── policy.json             # Configurable selection knobs
│   └── gap-dag.md              # Auto-generated frontier & blocker tables
└── profile/                    # Optional workspace presentation preferences (sample)
```

Before structural changes, read [`DIRECTION.md`](DIRECTION.md).
