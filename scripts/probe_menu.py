#!/usr/bin/env python3
"""Graph-driven probe menu: picks what to ask next from training/gap-graph.json.

Zero dependencies. Nothing about fields, problems or counts is hard-coded here;
every knob lives in training/policy.json and every candidate comes from the graph.

Usage:
  python scripts/probe_menu.py            # next probe menu for the active phase
  python scripts/probe_menu.py --check    # validate policy.json against the graph
  python scripts/probe_menu.py --json     # machine-readable output
"""
import glob
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GRAPH = ROOT / "training" / "gap-graph.json"
POLICY = ROOT / "training" / "policy.json"
DAILY = ROOT / "training" / "daily"

SATISFIED = {"pass", "resolved"}
UNEXPOSED = {"horizon", "target", "long_horizon"}
VALID_DEPTHS = {"exposure", "reading", "operational", "proof"}


def prereqs(node):
    return list(node.get("requires_all", [])) + [p for grp in node.get("requires_any", []) for p in grp]


def downstream_reach(nodes):
    """Number of scoring goals (target / long_horizon) that transitively need each node."""
    by_id = {n["id"]: n for n in nodes}
    goals = [n["id"] for n in nodes if n["status"] in ("target", "long_horizon") and n.get("scoring", True)]
    reach = {n["id"]: 0 for n in nodes}
    for goal in goals:
        seen, stack = set(), [goal]
        while stack:
            for p in prereqs(by_id[stack.pop()]):
                if p not in seen:
                    seen.add(p)
                    stack.append(p)
        for p in seen:
            reach[p] += 1
    return reach


def last_set_nodes(nodes):
    """Node ids mentioned in the final section of the newest daily log (data-derived recency)."""
    files = sorted(glob.glob(str(DAILY / "*.md")))
    if not files:
        return set()
    sections = re.split(r"\n## ", Path(files[-1]).read_text(encoding="utf-8"))
    ids = {n["id"] for n in nodes}
    for sec in reversed(sections):
        found = {i for i in ids if f"`{i}`" in sec}
        if found:
            return found
    return set()


def exposure_share(nodes):
    scoring = [n for n in nodes if n.get("scoring", True) and n["status"] not in ("target", "long_horizon")]
    exposed = [n for n in scoring if n["status"] != "horizon"]
    return len(exposed), len(scoring)


def build_menu(graph, policy):
    nodes = graph["nodes"]
    by_id = {n["id"]: n for n in nodes}
    sel = policy["selection"]
    reach = downstream_reach(nodes)
    recent = last_set_nodes(nodes)
    recent_fields = {by_id[i]["field"] for i in recent} if sel.get("avoid_fields_of_last_set") else set()
    wanted = set(sel["phase1_statuses"])

    cands = []
    for n in nodes:
        if n["status"] not in wanted or n["status"] in sel["exclude_statuses"] or not n.get("scoring", True):
            continue
        pre = prereqs(n)
        exposed_frac = 1.0 if not pre else sum(by_id[p]["status"] not in UNEXPOSED for p in pre) / len(pre)
        w = sel["weights"]
        score = w["downstream_reach"] * reach[n["id"]] + w["prereqs_exposed"] * exposed_frac
        cands.append({"node": n, "score": round(score, 2), "reach": reach[n["id"]], "exposed_frac": round(exposed_frac, 2)})
    cands.sort(key=lambda c: (-c["score"], c["node"]["id"]))

    picked, per_field = [], {}
    for pass_no in (0, 1):  # pass 0 respects the last-set field rule, pass 1 only relaxes it if needed
        for c in cands:
            n = c["node"]
            if len(picked) >= sel["items_per_set"] or c in picked:
                continue
            if pass_no == 0 and n["field"] in recent_fields:
                continue
            if per_field.get(n["field"], 0) >= sel["max_per_field"]:
                continue
            picked.append(c)
            per_field[n["field"]] = per_field.get(n["field"], 0) + 1

    kinds = policy["probe_kinds"]
    for c in picked:
        n = c["node"]
        opts = policy["kind_by_depth"].get(n["depth"], ["read"])
        kind = "pitfall" if n.get("pitfall") else opts[0]
        c["kind"] = kind
        c["kind_hint"] = kinds[kind]
    return picked, recent_fields


def check(graph, policy):
    errs = []
    if str(policy.get("phase")) not in policy.get("phases", {}):
        errs.append("phase is not defined in phases")
    elif policy["phases"][str(policy["phase"])].get("status") != "active":
        errs.append("current phase must have status 'active'")
    kinds = set(policy.get("probe_kinds", {}))
    for depth, ks in policy.get("kind_by_depth", {}).items():
        if depth not in VALID_DEPTHS:
            errs.append(f"kind_by_depth: unknown depth '{depth}'")
        for k in ks:
            if k not in kinds:
                errs.append(f"kind_by_depth[{depth}]: unknown probe kind '{k}'")
    statuses = {n["status"] for n in graph["nodes"]}
    for key in ("exclude_statuses", "phase1_statuses"):
        for s in policy["selection"].get(key, []):
            if s not in statuses:
                errs.append(f"selection.{key}: status '{s}' used by no node")
    if policy["selection"]["items_per_set"] < 1 or policy["selection"]["max_per_field"] < 1:
        errs.append("selection counts must be >= 1")
    for n in graph["nodes"]:
        if "pitfall" in n and not (isinstance(n["pitfall"], str) and n["pitfall"].strip()):
            errs.append(f"{n['id']}: pitfall must be a non-empty string")
    return errs


def main():
    graph = json.loads(GRAPH.read_text(encoding="utf-8"))
    policy = json.loads(POLICY.read_text(encoding="utf-8"))
    errs = check(graph, policy)
    if "--check" in sys.argv:
        for e in errs:
            print("ERROR:", e)
        print("OK: policy.json consistent with gap-graph.json" if not errs else f"FAILED: {len(errs)} error(s)")
        return 1 if errs else 0
    if errs:
        print("policy.json problems (run --check):", *errs, sep="\n  ")
        return 1

    phase = str(policy["phase"])
    info = policy["phases"][phase]
    done, total = exposure_share(graph["nodes"])
    print(f"Phase {phase} · {info['name']}  |  exposed {done}/{total} scoring nodes ({done / total:.0%})")
    ex = info.get("exit_when")
    if ex:
        print(f"Exit rule: exposed share >= {ex['exposed_share_at_least']:.0%}  ->  {'MET' if done / total >= ex['exposed_share_at_least'] else 'not yet'}")
    if phase != "1":
        print("This phase has no selector yet (see policy.json).")
        return 0
    picked, avoided = build_menu(graph, policy)
    if "--json" in sys.argv:
        print(json.dumps([{"id": c["node"]["id"], "kind": c["kind"], "score": c["score"]} for c in picked], indent=1))
        return 0
    print(f"On a gap: {info['on_gap']}")
    print("Fields avoided (used in the last set): " + (", ".join(sorted(avoided)) or "none"))
    print()
    for i, c in enumerate(picked, 1):
        n = c["node"]
        print(f"{i}. [{c['kind']}] {n['label']}")
        print(f"   id={n['id']}  field={n['field']}  tier={n['tier']}  depth={n['depth']}  reach={c['reach']}  prereqs_exposed={c['exposed_frac']:.0%}")
        print(f"   how: {c['kind_hint']}")
        if n.get("pitfall"):
            print(f"   pitfall: {n['pitfall']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
