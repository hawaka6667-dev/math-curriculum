# Gap Explorer

Interactive dependency-graph explorer for `training/gap-graph.json`.

## Version

**`v1.4.0`**

- **`v1.4.0`** (2026-12-20): Added collapsible top bar + legends (`▲` / `[` shortcut) and collapsible right inspector panel (`▶` / `]` shortcut) with persistent `localStorage` state and floating restore pills (`▼ Controls`, `◀ Panel`) for near-full-screen canvas viewing.
- **`v1.3.0`** (2026-12-20): Replaced duplicate Smale alias nodes with multi-collection `also_in` memberships and compact prefix badges (`H#`, `M#`, `L#`, `G#`, `S#`); added Landau 4, Greek Constructions 3, and Smale 18 collections (`5` total, `114` canonical nodes).
- **`v1.2.0`** (2026-12-20): Added GPU-composited pan & zoom controls (`Fit`, wheel zoom, drag pan), `version-badge`, `pitfall` panel display, `Clay Millennium Prize Problems (2000)` collection (`7` problems), and `non_euclidean_geom` node.
- **`v1.1.0`** (2026-12-19): Added multi-tier `tiers` ladder, `Hilbert's 23 Problems (1900)` collection filter, landmark state glyphs, and prerequisite progress bars.
- **`v1.0.0`**: Initial offline SVG/DOM dependency-graph explorer.

## Usage

1. Sync `graph-data.js` from the canonical JSON (from repo root):
   ```powershell
   python scripts/validate_dag.py --sync
   ```
2. Open `artifacts/gap-explorer/index.html` directly in any browser (`file://` works offline with no server required).

## What the map shows

- **Tier columns** come from the `tiers` array in `gap-graph.json` (currently nine: L0 Primitives to L8 Grand Challenges). Add or reorder a layer by editing that array; no code change is needed. Click a column header to collapse it.
- **Goal** filter: pick a target, grand challenge, or any Hilbert problem to see only its prerequisites.
- **Collection** filter: show a whole collection (for example Hilbert's 23 problems) together with everything it depends on.
- **Prerequisite progress** on each card is the share of transitive prerequisites that are `pass` or `resolved`.
- **Inspector** lists *Learn Next*: unmet prerequisites whose own prerequisites are all met.
- **Edges**: `Focus on selection` keeps the dense map quiet until a node is selected; `Show all` draws everything.
- **Placement is by prerequisites only.** Famous-problem numbers (e.g. Hilbert #7) are historical metadata shown as a badge; they never decide the column or order. The **Collection** filter highlights such a set without moving it.
- **Landmark state** (`solved`, `independent`, `partial`, `open`, `vague`) is the historical status of a famous problem. It is separate from your own training status.
