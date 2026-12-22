#!/usr/bin/env python3
"""Open problem packs on demand. Read-only towards the system graph; bad or missing data only warns.

  python scripts/materials.py                 # list packs
  python scripts/materials.py erdos other     # open chosen packs
  python scripts/materials.py --sync          # build the explorer copies
"""
import json
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKS = ROOT / "materials"
OUT = ROOT / "artifacts" / "gap-explorer" / "materials"


def load(path):
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(data.get("problems"), list):
            raise ValueError("no 'problems' list")
        return data
    except (OSError, ValueError, AttributeError) as exc:
        print(f"WARN: skipped {path.name}: {exc}", file=sys.stderr)
        return None


def age(problem, listed_year):
    """Years open; '>=' when only the year of the list is known."""
    posed = problem.get("posed_year")
    start = posed if posed is not None else listed_year
    if start is None:
        return "?"
    end = problem.get("settled_year") or date.today().year
    return f"{'' if posed is not None else '>='}{end - start}y"


def show(key):
    pack = load(PACKS / f"{key}.json")
    if not pack:
        return
    graph = json.loads((ROOT / "training" / "gap-graph.json").read_text(encoding="utf-8"))
    status = {n["id"]: n["status"] for n in graph["nodes"]}
    print(f"\n{pack.get('title', key)}")
    for p in pack["problems"]:
        refs, stale = [], []
        for raw in p.get("concepts", []):
            cid = raw if raw in status else graph.get("aliases", {}).get(raw, raw)
            (refs if cid in status else stale).append(cid)
        seen = sum(status[c] != "horizon" for c in refs)
        line = f"- {p.get('title', p.get('id'))} | age {age(p, pack.get('listed_year'))} | {p.get('state', '?')} | role {p.get('role', 'unknown')} | concepts exposed {seen}/{len(refs)}"
        print(line + (f" | stale: {', '.join(stale)}" if stale else ""))


def sync():
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.js"):
        old.unlink()
    index = []
    for path in sorted(PACKS.glob("*.json")):
        pack = load(path)
        if pack:
            index.append({"key": path.stem, "title": pack.get("title", path.stem)})
            body = json.dumps(pack, indent=1, ensure_ascii=False)
            (OUT / f"{path.stem}.js").write_text(f"window.GAP_MATERIALS[{json.dumps(path.stem)}] = {body};\n", encoding="utf-8")
    (OUT / "index.js").write_text(f"window.GAP_MATERIALS_INDEX = {json.dumps(index, ensure_ascii=False)};\n", encoding="utf-8")
    print(f"SYNCED: {len(index)} packs -> {OUT}")


def main():
    args = sys.argv[1:]
    if args == ["--sync"]:
        sync()
    elif args:
        for key in args:
            show(key)
    else:
        for path in sorted(PACKS.glob("*.json")):
            pack = load(path)
            if pack:
                print(f"{path.stem}: {pack.get('title', path.stem)} ({len(pack['problems'])})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
