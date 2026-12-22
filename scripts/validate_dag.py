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
    "long_horizon",
}
# Fallback ladder for graph files that predate the data-driven `tiers` array.
LEGACY_TIERS = [
    {"key": key, "title": key.replace("_", " ").title(), "blurb": ""}
    for key in ("primitive", "core", "bridge", "target", "long_horizon")
]
VALID_LANDMARK_STATES = {"solved", "partial", "open", "vague", "independent"}
VALID_DEPTHS = {"exposure", "reading", "operational", "proof"}
SATISFIED_STATUSES = {"pass", "resolved"}

STATUS_TAG = {
    "resolved": "RESOLVED",
    "pass": "PASS",
    "improving": "IMPROVING",
    "active_gap": "ACTIVE GAP",
    "horizon": "HORIZON",
    "target": "TARGET",
    "long_horizon": "LONG HORIZON",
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


def node_memberships(node: dict) -> list[tuple[str, int]]:
    """Return all (collection_key, number) memberships from primary collection and optional also_in."""
    items: list[tuple[str, int]] = []
    lm = node.get("landmark")
    if node.get("collection") and lm and isinstance(lm.get("number"), int):
        items.append((node["collection"], lm["number"]))
    for extra in node.get("also_in", []):
        if isinstance(extra, dict) and extra.get("collection") and isinstance(extra.get("number"), int):
            items.append((extra["collection"], extra["number"]))
    return items


def validate_collections(by_id: dict[str, dict], collections: list[dict]) -> list[str]:
    """Check collection membership and landmark numbering across primary + also_in memberships."""
    errors: list[str] = []
    keys = {c.get("key") for c in collections}
    for nid, node in by_id.items():
        if node.get("collection") is not None and node["collection"] not in keys:
            errors.append(f"{nid}: unknown collection '{node['collection']}'")
        lm = node.get("landmark")
        if lm:
            if not isinstance(lm.get("number"), int):
                errors.append(f"{nid}: landmark.number must be an integer")
            if lm.get("state") not in VALID_LANDMARK_STATES:
                errors.append(f"{nid}: invalid landmark.state '{lm.get('state')}'")
            if lm.get("year") is not None and not isinstance(lm.get("year"), int):
                errors.append(f"{nid}: landmark.year must be an integer or null")
            for field in ("by", "outcome"):
                if not isinstance(lm.get(field), str) or not lm[field].strip():
                    errors.append(f"{nid}: landmark.{field} must be a non-empty string")
        for extra in node.get("also_in", []):
            if not isinstance(extra, dict) or extra.get("collection") not in keys:
                errors.append(f"{nid}: invalid also_in collection '{extra}'")
            elif not isinstance(extra.get("number"), int):
                errors.append(f"{nid}: also_in.number must be an integer")
            if not lm:
                errors.append(f"{nid}: also_in requires 'landmark' metadata on the canonical node")
    for coll in collections:
        key = coll.get("key")
        umbrella = coll.get("umbrella")
        if umbrella and umbrella not in by_id:
            errors.append(f"collection '{key}': unknown umbrella node '{umbrella}'")
        numbers = [num for node in by_id.values() for ckey, num in node_memberships(node) if ckey == key]
        size = coll.get("size")
        if size is not None and sorted(numbers) != list(range(1, size + 1)):
            errors.append(f"collection '{key}': landmark numbers must be exactly 1..{size}, got {sorted(numbers)}")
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


def compute_downstream_targets(by_id: dict[str, dict]) -> dict[str, list[str]]:
    """Map each node to reachable target/long_horizon nodes along prerequisite edges."""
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
        targets: list[str] = []
        while q:
            cur = q.popleft()
            if cur in seen:
                continue
            seen.add(cur)
            # `"scoring": false` keeps index/umbrella nodes out of the leverage ranking.
            if by_id[cur]["status"] in {"target", "long_horizon"} and by_id[cur].get("scoring", True):
                targets.append(cur)
            q.extend(children[cur])
        impact[nid] = sorted(targets)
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
    impact = compute_downstream_targets(by_id)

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
        downstream = ", ".join(impact[n["id"]]) or "none"
        lines.append(f"- `{n['id']}` — {n['label']} $\\to$ downstream horizons: `{downstream}`")

    lines.extend(["", "### Highest-Leverage Blockers (Ranked by Target Horizon Reach)", "", "| Blocker Node | Status | Downstream Targets Reached |", "| --- | --- | --- |"])
    blockers = [n for n in by_id.values() if n["status"] in {"active_gap", "improving"} and impact[n["id"]]]
    blockers.sort(key=lambda n: (-len(impact[n["id"]]), n["id"]))
    for n in blockers:
        lines.append(f"| `{n['id']}` ({escape_md_cell(n['label'])}) | `{n['status']}` | {', '.join(impact[n['id']])} |")

    # Reinforcement Loops
    lines.extend(["", "## Reinforcement Loops (Non-DAG Backward Insights)", "", "| Source Concept | Reinforces |", "| --- | --- |"])
    for n in by_id.values():
        for rid in n.get("reinforces", []):
            lines.append(f"| `{n['id']}` ({escape_md_cell(n['label'])}) | `{rid}` ({escape_md_cell(by_id[rid]['label'])}) |")

    lines.append("")
    return "\n".join(lines)


def collect_ancestors(by_id: dict[str, dict], nid: str) -> set[str]:
    """All transitive prerequisites (AND and OR members) of a node."""
    seen: set[str] = set()
    stack = [nid]
    while stack:
        node = by_id[stack.pop()]
        parents = list(node.get("requires_all", []))
        for group in node.get("requires_any", []):
            parents.extend(group)
        for pid in parents:
            if pid not in seen:
                seen.add(pid)
                stack.append(pid)
    return seen


def render_collection_md(coll: dict, by_id: dict[str, dict]) -> str:
    """Render a landmark collection (primary + also_in memberships) with live readiness figures."""
    key = coll["key"]
    prefix = coll.get("prefix", "#")
    pairs: list[tuple[int, dict]] = []
    for n in by_id.values():
        if not n.get("landmark"):
            continue
        for ckey, num in node_memberships(n):
            if ckey == key:
                pairs.append((num, n))
    pairs.sort(key=lambda item: item[0])
    lines = [
        f"# {coll['title']}",
        "",
        f"> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`; do not edit by hand. "
        f"Each problem is a `reading`-depth node placed by its real prerequisites (the number is historical metadata only; umbrella: `{coll.get('umbrella', 'none')}`).",
        "",
        "*Readiness* = share of a problem's transitive prerequisites currently `pass`/`resolved`. "
        "*Next* lists unmet prerequisites whose own prerequisites are all met, i.e. what to learn next on the way there.",
        "",
        "## Readiness",
        "",
        "| # | Problem | Historical state | Readiness | Next |",
        "| --- | --- | --- | --- | --- |",
    ]
    for num, n in pairs:
        lm = n["landmark"]
        ups = collect_ancestors(by_id, n["id"])
        done = sum(1 for p in ups if by_id[p]["status"] in SATISFIED_STATUSES)
        pct = round(100 * done / len(ups)) if ups else 100
        frontier = sorted(
            p for p in ups if by_id[p]["status"] not in SATISFIED_STATUSES and is_node_unblocked(by_id[p], by_id, False)
        )
        nxt = ", ".join(f"`{p}`" for p in frontier[:4]) + (" …" if len(frontier) > 4 else "")
        if not frontier:
            nxt = "ready to read" if is_node_unblocked(n, by_id, False) else "—"
        label = escape_md_cell(n["label"])
        lines.append(f"| {num} | {label} | {lm['state']} | {done}/{len(ups)} ({pct}%) | {nxt} |")

    lines.extend(["", "## Outcomes", ""])
    for num, n in pairs:
        lm = n["landmark"]
        when = f" ({lm['year']})" if lm.get("year") else ""
        lines.append(f"- **{prefix}{num}**{when} — {lm['outcome']} *Key names: {lm['by']}.*")
    lines.extend(
        [
            "",
            "## Historical state legend",
            "",
            "- `solved` — settled under the standard reading of the problem (the answer may be negative).",
            "- `independent` — shown to be neither provable nor refutable from the standard axioms.",
            "- `partial` — a major case is settled; the general problem is not.",
            "- `open` — unsolved.",
            "- `vague` — too loosely posed, or programmatic, to call solved.",
            "",
        ]
    )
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
    collections = graph.get("collections", [])
    schema_errors += validate_collections(by_id, collections)
    gaps_by_sec = parse_concept_gaps(gaps_path.read_text(encoding="utf-8"))
    sync_errors = validate_sync(by_id, gaps_by_sec)
    queue_warnings = check_review_queue_hygiene(queue_path.read_text(encoding="utf-8"))

    all_errors = schema_errors + sync_errors
    if all_errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in all_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(f"OK: {len(by_id)} nodes validated (acyclic DAG + 100% concept-gaps sync).")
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
        for coll in collections:
            coll_path = root / "notes" / f"{coll['key'].replace('_', '-')}.md"
            coll_path.write_text(render_collection_md(coll, by_id), encoding="utf-8")
            print(f"SYNCED: {coll_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
