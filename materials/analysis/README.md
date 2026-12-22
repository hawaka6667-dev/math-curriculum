# Analysis lenses

Each `<name>.json` here is one optional judgment layer over the problem packs. Mount it, hide it or delete it; packs and the system never depend on it.

To add one, write `{"title", "by", "date", "basis", "entries": {problem_id: {field: value, "evidence": one sentence}}}`, then run `python scripts/materials.py --sync`. Unlisted problems show nothing. Use `unknown` when there is no evidence.

`generality.json`: `trunk` = other results, theories or tools depend on it; `leaf` = it ends mostly in itself. Judge the `statement` and the solving `method` separately.

Use: `python scripts/materials.py hilbert_23 --with generality`, or tick the lens in the explorer's Problems panel.
