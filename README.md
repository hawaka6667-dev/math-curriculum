# Math Curriculum

> **Turning the dependency graph of mathematics into interactive, Lean 4-verified learning artifacts.**

`math-curriculum` maps how mathematical concepts and theorems actually depend on one another as a **typed directed acyclic graph (DAG)**, and builds self-contained, browser-based **interactive artifact tutorials** on top of it — so learners can see *what unlocks what*, play with the underlying intuition, and jump straight to the matching **Lean 4 / Mathlib** formal declarations.

![Gap Dependency Explorer](docs/screenshots/gap-explorer.png)

## Why This Exists

Most math learning is linear and opaque: textbooks assume hidden prerequisites, proofs hide the intuition behind terse prose, and it is hard to tell which concepts are load-bearing **trunks** versus isolated **leaves**.

This project aims to make mathematics navigable, playable, and verifiable:

1. **Map the dependency DAG** — organize concepts from elementary primitives to research frontiers into a validated `AND/OR` prerequisite graph (`training/gap-graph.json`).
2. **Build interactive artifact tutorials** — turn theorems and models into zero-dependency, browser-runnable interactive demos and game-like tutorials that anyone can explore by hand.
3. **Bridge textbooks and intuition** — translate and distill classic and modern math textbooks into structured, plain-language concepts anchored to standard references and real problem sets.
4. **Integrate Lean 4 progressively** — link concepts directly to pinned **Mathlib 4** declarations and verify every declaration name in CI so informal intuition stays grounded in formal proof.

## Live Preview & Screenshots

### Gap Dependency Explorer (`v2.2.0`)

An offline-ready, GPU-composited DAG navigator over `95` concepts and `7` tiers (`L0 · Primitives` through `L6 · Frontier`). Click any node to trace upstream prerequisites, downstream unlocked horizons, **Learn Next** candidates, mountable problem packs, and linked **Lean 4 / Mathlib** declarations.

- **Goal cone & status filters:** focus on the prerequisite subgraph of any target or filter by mastery state (`pass`, `resolved`, `improving`, `active_gap`, `target`, `horizon`).
- **Switchable labels & markers:** toggle between full names, short markers (`year / author`, codes like `h5`, `e359`), or both.
- **Lean 4 toggle:** inspect exact Mathlib declaration names linked directly to source.
- **Mountable problem packs:** load historical and open problem lists on demand without coupling them into the core concept graph.

### ODE Plotter (`v1.0.0`)

A dependency-free browser sandbox for exploring first-order ordinary differential equations `dy/dt = f(t, y)` with direction fields, fourth-order Runge-Kutta (RK4) integration, preset models, a custom expression parser, and PNG export.

![ODE Plotter](docs/screenshots/ode-plotter.png)

> All interactive artifacts are static HTML/CSS/JS bundles — open any `artifacts/<name>/index.html` directly in a browser (`file://` works). `Gap Explorer` is also deployed via GitHub Pages (`.github/workflows/pages.yml`).

## Current Snapshot

| Component | Status |
| --- | --- |
| **Core Dependency DAG** (`training/gap-graph.json`) | `95` canonical nodes across `7` tiers (`primitive`, `foundation`, `core`, `intermediate`, `bridge`, `graduate`, `frontier`) |
| **Mastery States** | `8` pass · `10` resolved · `13` improving · `40` active gaps · `4` target · `20` horizon |
| **Lean 4 / Mathlib Mapping** (`training/lean4.json`) | `59` nodes mapped to `117` Mathlib declarations, CI-checked against Lean `v4.38.0-rc2` |
| **Problem Packs** (`materials/`) | `7` disposable packs (`59` problems): Hilbert's 23, Smale's 18, Millennium 7, Landau's 4, Greek Constructions 3, Other 3, Erdős 1 |
| **Interactive Artifacts** (`artifacts/`) | `gap-explorer` (`v2.2.0`), `ode-plotter` (`v1.0.0`) |

## Roadmap

- [x] Typed `AND/OR` dependency DAG with cycle checking, tier ordering, and auto-generated frontier tables
- [x] Interactive `Gap Explorer` with collapsible panels, marker switching, and mountable problem packs
- [x] First interactive theorem/model artifact (`ODE Plotter`)
- [x] CI-verified Lean 4 / Mathlib declaration links for core concepts
- [ ] Translate and distill additional math textbooks into concept notes and interactive walkthroughs
- [ ] Expand artifacts into guided **game-like theorem tutorials** (play → conjecture → proof → Lean 4)
- [ ] Broaden Lean 4 / Mathlib coverage across more nodes in the DAG

## Design Principles

- **System and materials are separate:** the DAG is a reusable base layer; problem packs (`materials/`) are disposable and resolved lazily so the system scales cleanly.
- **Generality first:** distinguish load-bearing **trunks** (concepts that unlock broad areas) from **leaves** (`materials/analysis/generality.json`).
- **Evidence-based progress:** competency is inferred only from observed attempts (`training/concept-gaps.md`, `training/daily/`).
- **Standard terminology & LaTeX:** align explanations and symbols to standard English mathematical references (`notes/terminology.md`, `notes/notation.md`).
- **Zero-framework simplicity:** interactive artifacts use plain HTML/CSS/JS unless a demo genuinely needs more.

## Quick Start

### 1. Validate & sync the DAG

```bash
python scripts/validate_dag.py --sync
```

### 2. Sync problem packs (optional)

```bash
python scripts/materials.py --sync
```

### 3. Open the interactive artifacts

Open `artifacts/gap-explorer/index.html` or `artifacts/ode-plotter/index.html` in any modern browser.

### 4. Generate the next practice probe menu

```bash
python scripts/probe_menu.py
```

## Repository Structure

```text
math-curriculum/
├── DIRECTION.md                # Owner intent & architectural boundaries
├── artifacts/
│   ├── gap-explorer/           # Interactive DAG & Lean 4 explorer (v2.2.0)
│   └── ode-plotter/            # Interactive first-order ODE sandbox (v1.0.0)
├── docs/screenshots/           # README screenshots
├── materials/                  # Disposable problem packs + analysis lenses
│   └── analysis/generality.json
├── notes/                      # Standard terminology & LaTeX notation guides
├── profile/                    # Interaction & presentation preferences
├── scripts/
│   ├── validate_dag.py         # DAG cycle, tier, sync & frontier checks
│   ├── probe_menu.py           # Graph-driven next-probe selector
│   ├── materials.py            # Problem-pack loader & sync
│   └── lean4_check.py          # Generates Lean 4 check file for CI
└── training/
    ├── gap-graph.json          # Canonical typed AND/OR dependency DAG
    ├── lean4.json              # Mathlib 4 declaration mappings
    ├── markers.json            # Switchable year/author & code markers
    ├── policy.json             # Selection knobs & phase settings
    ├── concept-gaps.md         # Evidence-based persistent gaps
    ├── gap-dag.md              # Auto-generated frontier & blocker tables
    ├── review-queue.md         # Scheduled review items
    └── daily/                  # Concise daily training logs
```

## Contributing & Session Workflow

Before making structural changes, read [`DIRECTION.md`](DIRECTION.md). For daily study sessions, start from:

1. `profile/preferences.md`
2. `training/concept-gaps.md`
3. `training/gap-dag.md`
4. `training/review-queue.md`
5. the latest file in `training/daily/`, if any

Then run `python scripts/probe_menu.py` to select the next graph-driven set.

### Lean 4 Verification

Every push touching `training/lean4.json` or `scripts/lean4_check.py` triggers `.github/workflows/lean4.yml`, which checks every mapped declaration name against the pinned `mathlib4` commit using Lean `v4.38.0-rc2`.
