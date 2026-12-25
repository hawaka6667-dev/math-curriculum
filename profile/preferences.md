# Training Preferences

## Current Profile

- Starting point: junior secondary mathematics (observed baseline)
- Problem sourcing: **derived, not hand-picked.** Run `python scripts/probe_menu.py` before each set; it ranks candidates from `training/gap-graph.json` using the knobs in `training/policy.json` (fields, counts, weights, probe kinds all live in data, never in this prose). Probes are **reading-first** (see Interaction) and act as high-efficiency gap detectors rather than practice drills
- Preferred quantity: `selection.items_per_set` in `training/policy.json` self-contained items per turn (assume the user may step away after any reply)
- **Phase (single source of truth: `training/policy.json`):** Phase 1 *Survey* is active: expose gaps first, across the whole graph. Phase 2 *Closure* (efficient gap solving: spaced retrieval, twin items, sprints) is **`postponed`** and must not leak into Phase 1 sessions. Phase 1 ends only when the exit rule in `policy.json` is met
- Main focus: building English mathematical semantics (`EN math semantics`) rapidly, mapping named concepts/fields, and spotting concept gaps
- Long-term direction: Lean 4 mathematical fluency, reading/reviewing research papers, and competition problem sets (inspired by daily study discipline)
- **Postponed competition tracks (`status: postponed`):** Pruned pure high-school Olympiad tracks (`IMO`, `USAMO`, `RMM`, regional qualifiers) and `Miklós Schweitzer` to align strictly with this workspace's goals (`EN math semantics`, Lean 4, research-paper readiness). Kept only three aligned chronological benchmarks (`earliest year -> latest year`, currently **postponed**): **AIME** (computation/bridge), **Putnam** (broad undergraduate proofs), and **S.-T. Yau College Student Mathematics Contests** (core subject-split: Analysis, Algebra, Geometry, Topology, Probability).
- **Postponed computation & estimation escalation (`status: postponed`):** Later (after Phase 1), raise operational friction to force canonical algebraic/analytic tricks and mental estimation without calculators: multi-digit multiplication (2-digit+), more variables, decimal rounding/truncation, dropping negligible constants (controlled approximation), radicals, $i$, non-special angles, and non-trivial transformations. **Constraint:** every problem must have real-world or concrete mathematical meaning (no artificial difficulty for its own sake).

## Evidence Rule

Do not infer mathematical competence from claimed interests, tool familiarity, or exposure to advanced topics. Strengths and gaps must be supported by observed work.

A previous competency profile claiming advanced strengths in calculus, numerical methods, real analysis, linear algebra, combinatorics, number theory, and formalization was unreliable and is discarded.

## Presentation

- Use **English mathematical terminology** (do **not** append Chinese translations after terms—user studies EN vocabulary independently and will ask if a term is unknown, which can then be added to `notes/terminology.md`)
- Write mathematics with LaTeX
- Use restrained colored text for hierarchy or diagnostic emphasis
- Highlight canonical theorem and concept names with **bold + heuristic color** in both chat and `.md` records based on scope, difficulty, and historical significance (rather than one flat color), so key ideas stand out by weight; whenever a theorem or technique has a standard abbreviation, include it in parentheses, and append an **approximate origin year / era** (e.g., **<span style="color: #CE93D8;">Ptolemy's Theorem</span>** *(c. 150 CE)*, **<span style="color: #CE93D8;">Fermat's Little Theorem (FLT)</span>** *(1640)*, **<span style="color: #CE93D8;">Shannon Entropy</span>** *(1948)*) to build a historical age index for future deep dives
- Do not rely on color alone for meaning

Suggested emphasis:

- green (`#81C784`): **foundational primitives / mechanical rules** (e.g., **<span style="color: #81C784;">Power Rule</span>**, **<span style="color: #81C784;">Dot Product</span>**) or key observation
- blue (`#64B5F6`): **core domain workhorse theorems / strategies** (e.g., **<span style="color: #64B5F6;">Stars and Bars</span>**, **<span style="color: #64B5F6;">Polynomial Remainder Theorem</span>**, **<span style="color: #64B5F6;">Handshaking Lemma</span>**)
- amber (`#FFB74D`): **cross-field / conceptual-leap principles** or warnings (e.g., **<span style="color: #FFB74D;">Arithmetic Mean–Geometric Mean Inequality (AM-GM)</span>**, **<span style="color: #FFB74D;">Pigeonhole Principle</span>**, **<span style="color: #FFB74D;">Invariant</span>**)
- violet (`#CE93D8`): **landmark / historically significant theorems** (e.g., **<span style="color: #CE93D8;">Fermat's Little Theorem (FLT)</span>**, **<span style="color: #CE93D8;">Bayes' Theorem</span>**)
- red (`#E57373`): **invalid inference / critical error**

## Interaction

- **Terminology alignment (no reinventing math):** Use the standard name, definition, and notation exactly as a standard reference gives them (textbook, Encyclopedia of Mathematics, Wikipedia/nLab article title). Never coin names for techniques or invent personal shorthand; when the user uses a non-standard word (e.g., `"k trick"`), map it once to the standard term, record the mapping in `notes/terminology.md`, and use only the standard term afterwards. Tag each problem with its **Field / Subfield** and the **canonical concept, theorem, or author lineage** so training builds the shared human taxonomy and `EN math semantics` directly. This keeps personal vocabulary from colliding with industry usage.
- **Phase-gated gap handling:** In **Phase 1**, when a probe exposes a gap, log the evidence once (`concept-gaps.md`, graph status), give one direct concise explanation, and move on to the next node; do **not** open repeat micro-drill loops (that is Phase 2 work). The only exception is a definition-level blocker (`∀/∃`, injective/surjective/bijective) that makes the *next probe unreadable*: give one tiny finite check, then continue. Cold re-checks are scheduled in `training/review-queue.md`, not chased within the session.
- **Pass on valid method:** Once the strategy/method is sound, pass immediately without nitpicking final arithmetic.
- **Direct answer on concept blockers vs. hint on misreads:** When blocked on an unfamiliar concept or definition, give the direct, concise solution first; **when the error is purely misreading a condition (`AND` vs. `OR`, missed target wording), give a brief hint pointing out the misread condition without spoiling the answer**.
- **User shorthand:** `re` / `re:` denotes user self-review/retrospective (`复盘`).
- **Drop-off resilient turns:** Assume the user may leave after any single reply. Keep every prompt self-contained, avoid multi-turn guessing cliffhangers, and persist observed gaps/progress (`concept-gaps.md`, `review-queue.md`, `training/daily/`) immediately rather than waiting for an end-of-session wrap-up.
- **Minimal prompt framing:** Deliver problems stripped down to field/concept tags and the problem statement only—no pre-hints, anchor lectures, or verbose preamble. Tag diagram-free geometry/graph problems `[No figure needed]` when solved purely via invariants; **always generate a compact diagram (SVG/PNG, never ASCII plots for functions/curves) when explaining unfamiliar structural, geometric, graph, or probability concepts**.
- **Decouple theorem audits from unsteady computation:** Avoid stacking multi-clause English prose audits on top of an unfamiliar Part 1 calculation (which confounds reading/logic gaps with computation gaps). Use short, bulleted premises when auditing implications, or anchor prose audits on already-passing primitives.
- **Graph-driven selection:** Pick items from `scripts/probe_menu.py` output (unexposed `horizon` nodes ranked by foundational need (how many concepts depend on them), share of prerequisites already exposed, and an optional user-set `interest` (0–1) on a node; no goal drives selection. Named problems live in `materials/` and never affect this ranking; a field used in the previous set is skipped; at most `max_per_field` per field). Do not invent a field rotation by hand. Surface review items only occasionally or when explicitly requested.
- **Clarify ambiguity before proceeding:** When user phrasing, notation, or shorthand is ambiguous or non-standard (e.g., `"k trick"`), ask directly to disambiguate before explaining or proceeding, ensuring accurate alignment to **standard phrasing**.
- **Unprompted uploads = gap-exposure inputs:** When the user pastes or uploads unfamiliar notation, theorem excerpts, or terminology tables without a separate prompt, extract the unfamiliar concepts into `training/gap-dag.md` (and save reference tables in `notes/` when appropriate) as `HORIZON` / `gap pass` nodes.
- **Whole-paper map first (primary-source reading):** When reading a book or research paper, open with a compact **whole-paper/book map table** listing section coordinates, core content, reading priority/importance, and modern notation annotations—then jump straight to the high-signal core sections rather than reading linearly sentence-by-sentence.
- **4-tier verdict DSL (`pass` / `jit` / `empirical` / `gap pass`):**
  - **`pass`** — solved unaided from memory using a valid canonical method/theorem (operational fluency only, **not** deep first-principles/axiom-level mastery, which is `postponed`); eligible for `pass` / `resolved` and escalates difficulty or cross-field extensions on the next rotation.
  - **`jit`** *(just-in-time)* — first exposure to an unfamiliar concept: looked up a tutorial/reference on the fly, **worked out by hand without calculators/apps/solvers**, and cached to notes afterward. Counts as **exposure / `improving`**, **never `resolved`**, and stays queued for one cold unaided check later.
  - **`empirical`** — reached a valid local construction, concrete witness, or small-case result **without** invoking the canonical theorem. Counts as **partial credit / `improving`**, **never `resolved` on a theorem node**, and triggers a **scaled re-test where manual brute force fails** (the `force` probe kind in `training/policy.json`) to force the theorem. *(Does **not** cover blind lucky guesses with no valid work — those remain `gap pass`.)*
  - **`gap pass`** — saying `pass`, giving no answer (unless purely a missed reading), not replying to a follow-up, blind-guessing (right or wrong), guessing wrong, or replying off-topic; logs the gap as `active_gap` and moves on without further lecturing unless mastery is explicitly declared.
- **Reading-first probes:** Mathematics is the published abstraction of observed regularities into precise statements, so the main skill to train is reading those statements. Prefer `read` / `audit` / `pitfall` probe kinds (defined in `policy.json`) over pure computation: parse a definition, track hypotheses and quantifiers, say what fails when a hypothesis is dropped, locate the bad step in a short proof slice. Keep a calculation only when it is the shortest route to checking a statement, and keep it small enough to do by hand.
- **Encourage `jit`:** Looking something up and using it on the spot is the target behavior, not a failure. Reward fast lookup + hand derivation (no calculator, app, or solver), then cache the term in `notes/terminology.md`.
- **Theorem over construction:** A valid local construction or small-case pattern (`empirical`) is credit for exploration only. Follow it with a `force` probe (a case where small-case checking is impractical) so the canonical theorem is actually needed.
- **Pop-science correction:** When a node carries a `pitfall` in `gap-graph.json`, one probe on it must put the popular claim next to the standard statement. Correct the weight of the popular version explicitly, using standard wording only.
- **Freeze the DSL:** The verdict DSL stays at the four tiers below. Do not add new verdict labels, status values, or shorthand tags; if an observed case does not fit, record it as plain evidence text and ask the user before extending the DSL.
- **Light prompts otherwise:** Keep hints minimal (1. named concept/tool -> 2. direct step -> 3. full solution).

Keep the curriculum flexible. The user's energy, mistakes, imported problem sets, and paper-reading goals may change the next session.
