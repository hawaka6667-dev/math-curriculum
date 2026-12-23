#!/usr/bin/env python3
"""Print a Lean file that #checks every name in training/lean4.json (compiled by CI)."""
import json
from pathlib import Path

data = json.loads((Path(__file__).resolve().parent.parent / "training" / "lean4.json").read_text(encoding="utf-8"))
print("import Mathlib")
for name in sorted({d["name"] for ds in data["nodes"].values() for d in ds}):
    print(f"#check @{name}")
