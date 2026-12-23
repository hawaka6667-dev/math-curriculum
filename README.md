# Math Training

A lightweight local workspace for daily mathematical practice, paper-reading preparation, and small interactive artifacts.

## Principles

- Daily work primarily happens in chat.
- Markdown records retain only useful long-term state.
- Mathematical competency is inferred only from observed attempts.
- Problems and explanations use English mathematical terminology, aligned to standard references (no personal terms or DSL growth).
- Problems are selected from the graph, not hand-picked: Phase 1 exposes gaps first, Phase 2 (efficient closure) is postponed.
- Reading statements comes first; quick lookup (`jit`) is encouraged; small-case constructions must be followed by the theorem.
- Mathematics is written in LaTeX.
- Colors are restrained and never carry essential meaning alone.

## Structure

- `training/lean4.json`: optional Lean 4 / Mathlib declarations per concept; CI compiles the names
- `DIRECTION.md`: the owner's intent for development and maintenance; read before structural changes
- `profile/preferences.md`: interaction and presentation preferences
- `training/concept-gaps.md`: evidence-based persistent gaps
- `training/gap-graph.json`: canonical typed dependency graph (`AND/OR` prerequisites, a data-driven `tiers` ladder L0–L8, optional `aliases` for renamed ids, reinforcement links)
- `training/policy.json`: phase (1 Survey active, 2 Closure postponed), selection knobs, probe kinds; the only place such numbers live
- `training/gap-dag.md`: auto-generated compact `gap-flow` frontier & blocker tables
- `training/review-queue.md`: concepts scheduled for later review
- `training/daily/`: optional concise daily records
- `notes/terminology.md`: mathematical vocabulary encountered during training
- `notes/notation.md`: LaTeX font and symbol conventions for reading papers
- `materials/<pack>.json`: disposable problem packs (Hilbert, Erdős, …). Concept ids in them are hints, resolved only when a pack is opened; the system never reads this folder
- `scripts/materials.py`: list or open packs (`python scripts/materials.py erdos`); `--sync` builds the explorer copies
- `scripts/probe_menu.py`: graph-driven probe menu for the next set (`--check` validates `policy.json`)
- `scripts/validate_dag.py`: zero-dep DAG cycle, tier-order, sync-integrity, and frontier calculator (`python scripts/validate_dag.py --sync`)
- `artifacts/`: self-contained interactive demos and tools (including `artifacts/gap-explorer/` for visual DAG navigation)

## Recommended Session Start

Read only:

1. `profile/preferences.md`
2. `training/concept-gaps.md`
3. `training/gap-dag.md`
4. `training/review-queue.md`
5. the latest file in `training/daily/`, if any

Then run `python scripts/probe_menu.py` to choose the next set, and continue in chat.
