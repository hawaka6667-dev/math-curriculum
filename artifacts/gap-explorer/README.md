# Gap Explorer

Interactive dependency-graph explorer for `training/gap-graph.json`.

## Usage

1. Sync `graph-data.js` from the canonical JSON (from repo root):
   ```powershell
   python scripts/validate_dag.py --sync
   ```
2. Open `artifacts/gap-explorer/index.html` directly in any browser (`file://` works offline with no server required).
