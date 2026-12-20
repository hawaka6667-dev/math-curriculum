# Math Training

A lightweight local workspace for daily mathematical practice, paper-reading preparation, and small interactive artifacts.

## Principles

- Daily work primarily happens in chat.
- Markdown records retain only useful long-term state.
- Mathematical competency is inferred only from observed attempts.
- Problems and explanations use English mathematical terminology, with Chinese clarification when helpful.
- Mathematics is written in LaTeX.
- Colors are restrained and never carry essential meaning alone.

## Structure

- `profile/preferences.md`: interaction and presentation preferences
- `training/concept-gaps.md`: evidence-based persistent gaps
- `training/gap-graph.json`: canonical typed dependency graph (`AND/OR` prerequisites, a data-driven `tiers` ladder L0–L8, `collections` such as Hilbert's 23 problems, reinforcement links)
- `training/gap-dag.md`: auto-generated compact `gap-flow` frontier & blocker tables
- `training/review-queue.md`: concepts scheduled for later review
- `training/daily/`: optional concise daily records
- `notes/terminology.md`: mathematical vocabulary encountered during training
- `notes/notation.md`: LaTeX font and symbol conventions for reading papers
- `notes/hilbert-23.md`: auto-generated readiness table and outcomes for Hilbert's 23 problems (do not edit by hand)
- `scripts/validate_dag.py`: zero-dep DAG cycle, tier-order, sync-integrity, and frontier calculator (`python scripts/validate_dag.py --sync`)
- `artifacts/`: self-contained interactive demos and tools (including `artifacts/gap-explorer/` for visual DAG navigation)

## Recommended Session Start

Read only:

1. `profile/preferences.md`
2. `training/concept-gaps.md`
3. `training/gap-dag.md`
4. `training/review-queue.md`
5. the latest file in `training/daily/`, if any

Then continue in chat.
