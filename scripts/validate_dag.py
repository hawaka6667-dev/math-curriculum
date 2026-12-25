"""Validate the math-training gap dependency graph and synchronize gap-dag.md."""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict, deque
from pathlib import Path

VALID_STATUSES = {
    "resolved",
    "pass",
    "improving",
    "active_gap",
    "horizon",
    "target",
}
# Fallback ladder for graph files that predate the data-driven `tiers` array.
LEGACY_TIERS = [
    {"key": key, "title": key.replace("_", " ").title(), "blurb": ""}
    for key in ("primitive", "core", "bridge", "target", "long_horizon")
]
VALID_DEPTHS = {"exposure", "reading", "operational", "proof"}
SATISFIED_STATUSES = {"pass", "resolved"}

STATUS_TAG = {
    "resolved": "RESOLVED",
    "pass": "PASS",
    "improving": "IMPROVING",
    "active_gap": "ACTIVE GAP",
    "horizon": "HORIZON",
    "target": "TARGET",
}


def strip_html(text: str) -> str:
    """Remove inline HTML tags for readable heading comparisons."""
    return re.sub(r"<[^>]+>", "", text).strip()


def escape_md_cell(text: str) -> str:
    """Escape pipe characters so labels never break Markdown tables."""
    return text.replace("|", "\\|")


def parse_concept_gaps(md_text: str) -> dict[str, list[str]]:
    """Return section -> list of plain-text ### headings in concept-gaps.md."""
    sections: dict[str, list[str]] = defaultdict(list)
    current_section = ""
    for line in md_text.splitlines():
        if line.startswith("## "):
            current_section = line[3:].strip().lower()
        elif line.startswith("### ") and current_section in {"active", "improving", "resolved"}:
            sections[current_section].append(strip_html(line[4:]))
    return sections


def check_review_queue_hygiene(md_text: str) -> list[str]:
    """Check review-queue.md for items placed in mismatched section headers."""
    warnings: list[str] = []
    current_section = ""
    current_concept = ""
    for line in md_text.splitlines():
        if line.startswith("## "):
            current_section = line[3:].strip().lower()
        elif line.startswith("- **Concept:**"):
            current_concept = strip_html(line.split("**Concept:**", 1)[1])
        elif "**Status:**" in line and current_concept:
            status = line.split("**Status:**", 1)[1].strip().lower()
            if current_section == "upcoming" and status != "upcoming":
                warnings.append(f"review-queue.md: '{current_concept}' has Status '{status}' under ## Upcoming")
            elif current_section == "due" and status != "due":
                warnings.append(f"review-queue.md: '{current_concept}' has Status '{status}' under ## Due")
            elif current_section == "resolved" and status != "resolved":
                warnings.append(f"review-queue.md: '{current_concept}' has Status '{status}' under ## Resolved")
    return warnings


def validate_tiers(tiers: list[dict]) -> list[str]:
    """Validate the ordered `tiers` ladder (column order of the explorer)."""
    errors: list[str] = []
    if not isinstance(tiers, list) or not tiers:
        return ["'tiers' must be a non-empty list"]
    seen: set[str] = set()
    for tier in tiers:
        key, title = tier.get("key"), tier.get("title")
        if not isinstance(key, str) or not key or not isinstance(title, str) or not title:
            errors.append(f"tier entry needs non-empty 'key' and 'title': {tier}")
        elif key in seen:
            errors.append(f"duplicate tier key '{key}'")
        else:
            seen.add(key)
    return errors


def validate_graph(
    nodes: list[dict], tiers: list[dict] | None = None
) -> tuple[dict[str, dict], list[str]]:
    """Validate schema fields, edge references, tier order, and strict DAG acyclicity."""
    errors: list[str] = []
    by_id: dict[str, dict] = {}
    tiers = tiers or LEGACY_TIERS
    errors.extend(validate_tiers(tiers))
    tier_index = {t.get("key"): i for i, t in enumerate(tiers)}

    for node in nodes:
        nid = node.get("id", "")
        if not nid or nid in by_id:
            errors.append(f"Duplicate or empty node id: '{nid}'")
            continue
        by_id[nid] = node
        if not isinstance(node.get("label"), str) or not node["label"].strip():
            errors.append(f"{nid}: missing or empty 'label'")
        if not isinstance(node.get("field"), str) or not node["field"].strip():
            errors.append(f"{nid}: missing or empty 'field'")
        if node.get("status") not in VALID_STATUSES:
            errors.append(f"{nid}: invalid status '{node.get('status')}'")
        if node.get("tier") not in tier_index:
            errors.append(f"{nid}: invalid tier '{node.get('tier')}'")
        if node.get("depth") not in VALID_DEPTHS:
            errors.append(f"{nid}: invalid depth '{node.get('depth')}'")

    # Reference checks + Kahn's topological sort on prerequisite edges (requires_all + requires_any).
    indegree: dict[str, int] = {nid: 0 for nid in by_id}
    children: dict[str, list[str]] = defaultdict(list)

    for nid, node in by_id.items():
        prereqs: list[str] = list(node.get("requires_all", []))
        for group in node.get("requires_any", []):
            prereqs.extend(group)
        for pid in prereqs:
            if pid not in by_id:
                errors.append(f"{nid}: unknown prerequisite '{pid}'")
            else:
                children[pid].append(nid)
                indegree[nid] += 1
                # A node may not sit on an earlier tier than any of its prerequisites.
                p_tier, n_tier = by_id[pid].get("tier"), node.get("tier")
                if p_tier in tier_index and n_tier in tier_index and tier_index[p_tier] > tier_index[n_tier]:
                    errors.append(
                        f"{nid} (tier '{n_tier}') requires '{pid}' on a later tier '{p_tier}'; "
                        f"move one of them so prerequisites never sit to the right"
                    )
        for rid in node.get("reinforces", []):
            if rid not in by_id:
                errors.append(f"{nid}: unknown reinforces target '{rid}'")

    queue = deque([nid for nid, deg in indegree.items() if deg == 0])
    visited = 0
    while queue:
        cur = queue.popleft()
        visited += 1
        for nxt in children[cur]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    if visited != len(by_id):
        cyclic = [nid for nid, deg in indegree.items() if deg > 0]
        errors.append(f"Cycle detected in prerequisite DAG involving: {', '.join(cyclic)}")

    return by_id, errors


def validate_sync(by_id: dict[str, dict], gaps_by_sec: dict[str, list[str]]) -> list[str]:
    """Verify strict 1-to-1 sync between gap-graph.json nodes and concept-gaps.md entries."""
    errors: list[str] = []
    status_to_sec = {"active_gap": "active", "improving": "improving", "resolved": "resolved"}
    claimed_by: dict[tuple[str, str], list[str]] = defaultdict(list)

    for nid, node in by_id.items():
        status = node["status"]
        if status not in status_to_sec:
            continue
        sec = status_to_sec[status]
        gap_ref = node.get("gap_ref")
        if not gap_ref:
            # Allow nodes backed purely by daily evidence when explicitly marked.
            if not node.get("evidence_ref"):
                errors.append(f"{nid} ({status}): missing 'gap_ref' or 'evidence_ref'")
            continue
        matches = [h for h in gaps_by_sec.get(sec, []) if gap_ref.lower() in h.lower()]
        if not matches:
            errors.append(f"{nid}: gap_ref '{gap_ref}' not found under ## {sec.title()} in concept-gaps.md")
        elif len(matches) > 1:
            errors.append(
                f"{nid}: gap_ref '{gap_ref}' is ambiguous under ## {sec.title()} "
                f"(matched {len(matches)} headings: {', '.join(matches)})"
            )
        else:
            claimed_by[(sec, matches[0])].append(nid)

    for (sec, heading), claimers in claimed_by.items():
        if len(claimers) > 1:
            errors.append(
                f"Multiple nodes claim '{heading}' under ## {sec.title()}: {', '.join(claimers)}"
            )

    for sec, headings in gaps_by_sec.items():
        for h in headings:
            if (sec, h) not in claimed_by:
                errors.append(f"Orphaned entry in concept-gaps.md (## {sec.title()}): '{h}'")

    return errors


def is_node_unblocked(node: dict, by_id: dict[str, dict], allow_improving: bool = False) -> bool:
    """Return True if all AND prerequisites and each OR group are satisfied."""
    ok_states = SATISFIED_STATUSES | ({"improving"} if allow_improving else set())
    if any(by_id[p]["status"] not in ok_states for p in node.get("requires_all", [])):
        return False
    for or_group in node.get("requires_any", []):
        if not any(by_id[p]["status"] in ok_states for p in or_group):
            return False
    return True


def compute_dependents(by_id: dict[str, dict]) -> dict[str, list[str]]:
    """Map each node to every system node that transitively requires it (foundational need)."""
    children: dict[str, list[str]] = defaultdict(list)
    for nid, node in by_id.items():
        for p in node.get("requires_all", []):
            children[p].append(nid)
        for grp in node.get("requires_any", []):
            for p in grp:
                children[p].append(nid)

    impact: dict[str, list[str]] = {}
    for nid in by_id:
        seen: set[str] = set()
        q = deque(children[nid])
        while q:
            cur = q.popleft()
            if cur not in seen:
                seen.add(cur)
                q.extend(children[cur])
        impact[nid] = sorted(seen)
    return impact


def render_gap_dag_md(by_id: dict[str, dict]) -> str:
    """Render compact training/gap-dag.md frontier summary from gap-graph.json."""
    lines = [
        "# Gap Dependency Frontier (`gap-flow`)",
        "",
        "> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.",
        "",
    ]

    # Frontier Summary
    ready_strict = [n for n in by_id.values() if n["status"] == "horizon" and is_node_unblocked(n, by_id, False)]
    ready_near = [
        n
        for n in by_id.values()
        if n["status"] == "horizon"
        and not is_node_unblocked(n, by_id, False)
        and is_node_unblocked(n, by_id, True)
    ]
    active_ready = [n for n in by_id.values() if n["status"] == "active_gap" and is_node_unblocked(n, by_id, False)]
    impact = compute_dependents(by_id)

    lines.extend(["## Computed `gap-flow` Frontier", ""])
    lines.append("### Unblocked `HORIZON` Nodes (Ready for Broad Scan)")
    if ready_strict:
        for n in ready_strict:
            lines.append(f"- `{n['id']}` — {n['label']} (`{n['field']}`)")
    else:
        lines.append("- None strictly unblocked (`pass`/`resolved` only).")
    if ready_near:
        for n in ready_near:
            lines.append(f"- `{n['id']}` *(unblocked once `improving` deps finish)* — {n['label']}")

    lines.extend(["", "### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)"])
    for n in active_ready:
        lines.append(f"- `{n['id']}` — {n['label']} $\\to$ {len(impact[n['id']])} dependents")

    lines.extend(["", "### Foundational Blockers (Ranked by Number of Dependent Concepts)", "", "| Blocker Node | Status | Dependents |", "| --- | --- | --- |"])
    blockers = [n for n in by_id.values() if n["status"] in {"active_gap", "improving"} and impact[n["id"]]]
    blockers.sort(key=lambda n: (-len(impact[n["id"]]), n["id"]))
    for n in blockers:
        lines.append(f"| `{n['id']}` ({escape_md_cell(n['label'])}) | `{n['status']}` | {len(impact[n['id']])} |")

    # Reinforcement Loops
    lines.extend(["", "## Reinforcement Loops (Non-DAG Backward Insights)", "", "| Source Concept | Reinforces |", "| --- | --- |"])
    for n in by_id.values():
        for rid in n.get("reinforces", []):
            lines.append(f"| `{n['id']}` ({escape_md_cell(n['label'])}) | `{rid}` ({escape_md_cell(by_id[rid]['label'])}) |")

    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate gap-graph.json and optionally sync training/gap-dag.md.")
    parser.add_argument("--sync", action="store_true", help="Regenerate training/gap-dag.md after validation.")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    graph_path = root / "training" / "gap-graph.json"
    gaps_path = root / "training" / "concept-gaps.md"
    queue_path = root / "training" / "review-queue.md"
    dag_md_path = root / "training" / "gap-dag.md"

    graph = json.loads(graph_path.read_text(encoding="utf-8"))
    by_id, schema_errors = validate_graph(graph["nodes"], graph.get("tiers"))
    sync_errors = (
        validate_sync(by_id, parse_concept_gaps(gaps_path.read_text(encoding="utf-8")))
        if gaps_path.exists()
        else []
    )
    queue_warnings = (
        check_review_queue_hygiene(queue_path.read_text(encoding="utf-8"))
        if queue_path.exists()
        else []
    )

    all_errors = schema_errors + sync_errors
    if all_errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in all_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    sync_label = "100% concept-gaps sync" if gaps_path.exists() else "concept-gaps.md absent (skipped)"
    print(f"OK: {len(by_id)} nodes validated (acyclic DAG + {sync_label}).")
    for warn in queue_warnings:
        print(f"WARN: {warn}")

    if args.sync:
        dag_md_path.write_text(render_gap_dag_md(by_id), encoding="utf-8")
        explorer_data_path = root / "artifacts" / "gap-explorer" / "graph-data.js"
        explorer_data_path.parent.mkdir(parents=True, exist_ok=True)
        js_payload = "// Auto-generated by scripts/validate_dag.py --sync\nwindow.GAP_GRAPH_DATA = " + json.dumps(graph, indent=2, ensure_ascii=False) + ";\n"
        explorer_data_path.write_text(js_payload, encoding="utf-8")
        print(f"SYNCED: {dag_md_path}")
        print(f"SYNCED: {explorer_data_path}")
        lean_path = root / "training" / "lean4.json"
        lean = json.loads(lean_path.read_text(encoding="utf-8")) if lean_path.exists() else {"refs": {}, "nodes": {}}
        (explorer_data_path.parent / "lean4.js").write_text(
            "window.GAP_LEAN4 = " + json.dumps(lean, ensure_ascii=False) + ";\n", encoding="utf-8"
        )
        markers_path = root / "training" / "markers.json"
        markers = json.loads(markers_path.read_text(encoding="utf-8")) if markers_path.exists() else {"nodes": {}, "codes": {}}
        (explorer_data_path.parent / "markers.js").write_text(
            "window.GAP_MARKERS = " + json.dumps(markers, indent=1, ensure_ascii=False) + ";\n", encoding="utf-8"
        )
        artifacts_path = root / "training" / "artifacts.json"
        artifacts = json.loads(artifacts_path.read_text(encoding="utf-8")) if artifacts_path.exists() else {"items": []}
        artifacts_root = root / "artifacts"
        for item in artifacts.get("items", []):
            rel = item.get("path", "")
            if rel and not (artifacts_root / rel).exists():
                print(f"WARN: artifacts.json: missing file 'artifacts/{rel}'")
            for nid in item.get("nodes", []):
                if nid not in by_id:
                    print(f"WARN: artifacts.json: '{item.get('id')}' references unknown node '{nid}'")
        (explorer_data_path.parent / "artifacts.js").write_text(
            "window.GAP_ARTIFACTS = " + json.dumps(artifacts, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8"
        )
        print(f"SYNCED: {explorer_data_path.parent / 'artifacts.js'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
