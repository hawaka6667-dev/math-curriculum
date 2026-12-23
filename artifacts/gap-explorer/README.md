# Gap Explorer

Interactive dependency-graph explorer for `training/gap-graph.json`.

## Version

**`v2.2.0`**

- **`v2.2.0`** (2026-12-23): `Lean 4` toggle shows Mathlib declarations for the selected concept, linked to source. Data: `training/lean4.json` (then run `python scripts/validate_dag.py --sync`).
- **`v2.1.0`** (2026-12-22): `Labels` switch (Name / Marker / Both) with year-author and code toggles. Markers live in `training/markers.json`; edit it, then run `python scripts/validate_dag.py --sync`. No marker means the name is shown.
- **`v2.0.0`** (2026-12-22): Split into the system map and a `Problems` panel. Packs load only when ticked; removed Collection filter and landmark badges.
- **`v1.4.0`** (2026-12-20): Added collapsible top bar + legends (`▲` / `[` shortcut) and collapsible right inspector panel (`▶` / `]` shortcut) with persistent `localStorage` state and floating restore pills (`▼ Controls`, `◀ Panel`) for near-full-screen canvas viewing.
- **`v1.3.0`** (2026-12-20): Replaced duplicate Smale alias nodes with multi-collection `also_in` memberships and compact prefix badges (`H#`, `M#`, `L#`, `G#`, `S#`); added Landau 4, Greek Constructions 3, and Smale 18 collections (`5` total, `114` canonical nodes).
- **`v1.2.0`** (2026-12-20): Added GPU-composited pan & zoom controls (`Fit`, wheel zoom, drag pan), `version-badge`, `pitfall` panel display, `Clay Millennium Prize Problems (2000)` collection (`7` problems), and `non_euclidean_geom` node.
- **`v1.1.0`** (2026-12-19): Added multi-tier `tiers` ladder, `Hilbert's 23 Problems (1900)` collection filter, landmark state glyphs, and prerequisite progress bars.
- **`v1.0.0`**: Initial offline SVG/DOM dependency-graph explorer.

## Usage

1. From the repo root: `python scripts/validate_dag.py --sync` (system) and `python scripts/materials.py --sync` (problem packs). Run the second only when you want the packs refreshed.
2. Open `artifacts/gap-explorer/index.html` directly in any browser (`file://` works).

## What it shows

- **System map:** concepts in `tiers` columns, placed by prerequisites only. **Goal** shows the prerequisites of a target; **Inspector** lists *Learn Next*.
- **Problems panel:** age (`≥` = only the list year is known), state and concept hints. Analysis lenses (`materials/analysis/`, e.g. trunk / leaf) mount and unmount by ticking them. A missing concept shows as `stale` and breaks nothing.
