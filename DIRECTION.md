# Direction

The owner's intent for how this project grows and is maintained. Read before changing the structure. Change these statements only when the owner says so.

## Purpose

- Build a comprehensive modern mathematical system first: expose gaps broadly, then close them efficiently.
- Reading historical, modern and arXiv works comes later, to find inspiration for new mathematics and to consolidate understanding.
- Training is driven by foundational need and interest, **not by goals**.
- Hard problems are parked as `horizon` only because their difficulty cannot yet be judged.

## Architecture

- **System and materials are separate.** The system is the reusable base layer; problem materials are loaded selectively, so the design holds up with thousands of Erdős problems.
- **Materials are disposable and updated lazily.** Changing the system as mathematical level grows must never break the material library.

## Analysis

- The key question about a problem is its generality: is it a **trunk** (通路, leads elsewhere) or a **leaf** (枝叶)?
- Analysis is mountable: it can be shown, hidden, or handed to an agent to produce.
- The simplest relative difficulty signal is age: how long a problem has resisted.

## Names and markers

- With mathematics industrializing and proofs becoming abundant, individual names matter less. An original name is not used casually for material that is not well understood.
- Short markers (year / author, codes such as `h5`, `e359`) are switchable and manageable.
- They serve global trunk / leaf analysis without being drowned by the wording of the materials, which helps work on the base system and develop new mathematics.

## Postponed

Planned, but do not start until the owner asks.

- A scheduled task that periodically pulls and updates the materials.
- Upgrading static artifact diagrams (`img` / SVG) to dynamic/interactive diagrams when static figures are not expressive enough.
