# Training Preferences

## Current Profile

- Starting point: junior secondary mathematics (observed baseline)
- Problem sourcing: start directly from full-strength upper-level / research-bridging problems across a **broad multi-field rotation** (Algebra, **Group Theory / Abstract Algebra**, Geometry, Number Theory, Combinatorics, **Probability & Statistics**, **Topology**, **Differential Equations (ODEs/PDEs)**, **Game Theory**, Calculus/Analysis, Logic/Foundations) as high-efficiency gap detectors—prioritizing **theorem-audit and paper-slice reading/inference probes** (parsing definitions, tracking hypotheses, finding counterexamples, auditing proof steps) over rote calculation
- Preferred quantity: 4 self-contained items per turn (assume the user may step away after any reply)
- Progression: unabridged canonical theorems + gap-driven micro-drill backfilling (prioritize exposing real upper-level gaps directly over comfort-zone drills)
- Main focus: building English mathematical semantics (`EN math semantics`) rapidly, mapping named concepts/fields, and spotting concept gaps
- Long-term direction: Lean 4 mathematical fluency, reading/reviewing research papers, and competition problem sets (inspired by daily study discipline)
- **Postponed competition tracks (`status: postponed`):** Pruned pure high-school Olympiad tracks (`IMO`, `USAMO`, `RMM`, regional qualifiers) and `Miklós Schweitzer` to align strictly with this workspace's goals (`EN math semantics`, Lean 4, research-paper readiness). Kept only three aligned chronological benchmarks (`earliest year -> latest year`, currently **postponed**): **AIME** (computation/bridge), **Putnam** (broad undergraduate proofs), and **S.-T. Yau College Student Mathematics Contests** (core subject-split: Analysis, Algebra, Geometry, Topology, Probability).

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

- **Concept-anchored (no reinventing math):** Tag problems with their **Field / Subfield** and **canonical concept, theorem, or author lineage** (e.g., full degree-$n$ Vieta's formulas, Fermat's Little Theorem, Parity Invariant) so training builds standard human math taxonomy and `EN math semantics` directly rather than blind rediscovery.
- **Two-gear gap loop:** Start with competition/hard probes to expose gaps quickly; whenever a foundational **definition** gap surfaces (`∀/∃`, `injective/surjective/bijective`, `|a - b|`), immediately downshift into **small concrete finite drills** to lock in the definition rather than expecting one-shot visual mastery.
- **Pass on valid method:** Once the strategy/method is sound, pass immediately without nitpicking final arithmetic.
- **Direct answer on concept blockers vs. hint on misreads:** When blocked on an unfamiliar concept or definition, give the direct, concise solution first; **when the error is purely misreading a condition (`AND` vs. `OR`, missed target wording), give a brief hint pointing out the misread condition without spoiling the answer**.
- **User shorthand:** `re` / `re:` denotes user self-review/retrospective (`复盘`).
- **Drop-off resilient turns:** Assume the user may leave after any single reply. Keep every prompt self-contained, avoid multi-turn guessing cliffhangers, and persist observed gaps/progress (`concept-gaps.md`, `review-queue.md`, `training/daily/`) immediately rather than waiting for an end-of-session wrap-up.
- **Minimal prompt framing:** Deliver problems stripped down to field/concept tags and the problem statement only—no pre-hints, anchor lectures, or verbose preamble. Tag diagram-free geometry/graph problems `[No figure needed]` when solved purely via invariants; **always generate a compact diagram when explaining unfamiliar structural, geometric, graph, or probability concepts**.
- **Decouple theorem audits from unsteady computation:** Avoid stacking multi-clause English prose audits on top of an unfamiliar Part 1 calculation (which confounds reading/logic gaps with computation gaps). Use short, bulleted premises when auditing implications, or anchor prose audits on already-passing primitives.
- **Randomized fresh rotation:** Draw fresh, varied problems across the multi-field rotation (**Algebra, Geometry, Number Theory, Combinatorics, Probability & Statistics, Topology, Calculus/Analysis, Logic/Foundations**) by default without repeating fields or problem types from the immediately preceding set; surface review items only occasionally or when explicitly requested.
- **Clarify ambiguity before proceeding:** When user phrasing, notation, or shorthand is ambiguous or non-standard (e.g., `"k trick"`), ask directly to disambiguate before explaining or proceeding, ensuring accurate alignment to **standard phrasing**.
- **Unprompted uploads = gap-exposure inputs:** When the user pastes or uploads unfamiliar notation, theorem excerpts, or terminology tables without a separate prompt, extract the unfamiliar concepts into `training/gap-dag.md` (and save reference tables in `notes/` when appropriate) as `HORIZON` / `gap pass` nodes.
- **4-tier verdict DSL (`pass` / `jit` / `empirical` / `gap pass`):**
  - **`pass`** — solved unaided from memory using a valid canonical method/theorem (operational fluency only, **not** deep first-principles/axiom-level mastery, which is `postponed`); eligible for `pass` / `resolved` and escalates difficulty or cross-field extensions on the next rotation.
  - **`jit`** *(just-in-time)* — first exposure to an unfamiliar concept: looked up a tutorial/reference on the fly, **worked out by hand without calculators/apps/solvers**, and cached to notes afterward. Counts as **exposure / `improving`**, **never `resolved`**, and stays queued for one cold unaided check later.
  - **`empirical`** — reached a valid local construction, concrete witness, or small-case result **without** invoking the canonical theorem. Counts as **partial credit / `improving`**, **never `resolved` on a theorem node**, and triggers a **scaled re-test where manual brute force fails** (e.g., $V = 20$) to force the theorem. *(Does **not** cover blind lucky guesses with no valid work — those remain `gap pass`.)*
  - **`gap pass`** — saying `pass`, giving no answer (unless purely a missed reading), not replying to a follow-up, blind-guessing (right or wrong), guessing wrong, or replying off-topic; logs the gap as `active_gap` and moves on without further lecturing unless mastery is explicitly declared.
- **Light prompts otherwise:** Keep hints minimal (1. named concept/tool -> 2. direct step -> 3. full solution).

Keep the curriculum flexible. The user's energy, mistakes, imported problem sets, and paper-reading goals may change the next session.
