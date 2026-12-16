# Concept Gaps

Record only persistent, evidence-based gaps.

## Active

### Absolute value as unordered difference (`|a - b|`)

- **Evidence:** Blocked on Problem 3's `|a - b|` rule and reported unfamiliarity with absolute value in the direct proof (`a >= b` reduction).
- **Diagnosis:** Not yet fluent in reading `|a - b|` as **"larger minus smaller"** (distance on the number line) or splitting by $a \ge b$ vs. $a < b$.
- **Repair:** Short number-line distance & bar-removal drills (rewriting `|a - b|` without bars).
- **Next check:** Next session warm-up (1 quick `|x - y|` rewrite drill).

### Universal impossibility proof (`invariant` / `parity`)

- **Evidence:** Found a valid construction (`→ 11111 → 1`) on Problem 3, but could not follow the 4-step parity-invariant proof ruling out `0` for all move sequences.
- **Diagnosis:** Strong constructive intuition, but unfamiliar with how a single **`invariant`** proves an outcome is impossible across *every* possible sequence without brute-force checking.
- **Repair:** Small-step contrast between *existence by example* and *impossibility by invariant* on 3-number boards.
- **Next check:** Next session (1 short parity/invariant proof drill).

### Vieta's Formulas (`r + s = -b/a, rs = c/a`)

- **Evidence:** Recognized root-symmetry variants on Probe 1, but reported forgetting Vieta's formulas (`viete忘光了`).
- **Diagnosis:** Needs quick recall anchor linking factored form $a(x-r)(x-s)$ to coefficients.
- **Repair:** Derive sum/product of roots from $a(x-r)(x-s)$ once, then drill 1 symmetric expression.
- **Next check:** Session 3 warm-up (1 quick Vieta check).

### Modular arithmetic base (`mod m` vs `mod 10` last-digit cycles)

- **Evidence:** On Probe 2 (`2^2026 mod 7`), used the `mod 10` last-digit cycle `2, 4, 8, 6` (`2026 ≡ 2 mod 4 -> tail 4`) and stopped.
- **Diagnosis:** Has periodicity intuition for base-10 units digits, but did not generalize modular reduction to an arbitrary modulus `m` (`mod 7` cycle of length 3).
- **Repair:** Contrast `mod 10` cycle vs `mod 7` cycle; drill reducing powers modulo `5` or `7`.
- **Next check:** Session 3 (1 quick `a^n mod m` probe).

### Quantifier order (`∀` vs `∃`) & `injective / surjective / bijective`

- **Evidence:** Reported not understanding Probe 3 (`∀x ∃y` vs `∃y ∀x`, Pigeonhole Principle, and surface-level familiarity with `injective / surjective / bijective`).
- **Diagnosis:** Core foundational gap blocking Lean 4 doc reading: order dependence of quantifiers and translating `f(a) = f(b) => a = b` into "no collisions".
- **Repair:** Direct game-order interpretation of `∀`/`∃`, arrow-diagram definitions of `injective / surjective / bijective`, and Pigeonhole Principle.
- **Next check:** Session 3 (1 quantifier flip + 1 injective/surjective check).

## Improving

None.

## Resolved

None.

## Entry Template

### Concept / English term

- **Evidence:** specific observed attempt
- **Diagnosis:** what is actually missing
- **Repair:** targeted explanation or minimal exercise
- **Next check:** when and how to revisit it
