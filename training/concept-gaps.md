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
- **Diagnosis:** Strong constructive intuition, but unfamiliar with how a single **<span style="color: #FFB74D;">invariant</span>** proves an outcome is impossible across *every* possible sequence without brute-force checking.
- **Repair:** Small-step contrast between *existence by example* and *impossibility by invariant* on 3-number boards.
- **Next check:** Next session (1 short parity/invariant proof drill).

### Modular arithmetic base (`mod m` vs `mod 10` last-digit cycles)

- **Evidence:** On Probe 2 (`2^2026 mod 7`), used the `mod 10` last-digit cycle `2, 4, 8, 6` (`2026 ≡ 2 mod 4 -> tail 4`) and stopped.
- **Diagnosis:** Has periodicity intuition for base-10 units digits, but did not generalize modular reduction to an arbitrary modulus `m` (`mod 7` cycle of length 3).
- **Repair:** Contrast `mod 10` cycle vs `mod 7` cycle; drill reducing powers modulo `5` or `7`.
- **Next check:** Session 3 (1 quick `a^n mod m` probe).

### Quantifier order (`∀` vs `∃`) & `injective / surjective / bijective`

- **Evidence:** Reported not understanding Probe 3 (`∀x ∃y` vs `∃y ∀x`, **<span style="color: #FFB74D;">Pigeonhole Principle</span>**, and surface-level familiarity with **<span style="color: #81C784;">injective / surjective / bijective</span>**). On Session 4 Item 3 (2026-12-18), correctly disproved $\forall x \exists y$ via counterexample $x = 0$, but left negation as outer `neg(...)` instead of pushing $\neg$ inward.
- **Diagnosis:** Improving on reading $\forall x \exists y$ counterexamples, but still needs mechanical **<span style="color: #64B5F6;">De Morgan's Laws</span>** push-in ($\neg\forall \equiv \exists\neg$, $\neg(A \land B) \equiv \neg A \lor \neg B$) and `injective / surjective / bijective` arrow check.
- **Repair:** Show 3-step quantifier-negation push-in; drill `injective / surjective / bijective` on a finite map.
- **Next check:** Later Logic rotation (`∃/∀` negation push-in + finite map check).

### Bounded integer compositions (`Stars and Bars` & `Complementary Counting`)

- **Evidence:** On Session 3 Item 1 ($x_1+x_2+x_3+x_4=12,\, x_1\ge 2,\, x_2\le 3$), misread *"Find the number of"* as finding a sample tuple (`(2, 3, 3, 4)`), and reported not understanding the **<span style="color: #64B5F6;">Stars and Bars</span>** / **<span style="color: #64B5F6;">Complementary Counting</span>** derivation.
- **Diagnosis:** Can verify single solutions by hand, but lacks (1) the star-and-divider slot bijection for $\binom{n+k-1}{k-1}$ when $0$ is allowed, (2) upper-bound subtraction ($\text{total} - \{x_2 \ge 4\}$), and (3) disciplined parsing of exact problem targets (`ordered tuple` count).
- **Repair:** Concrete $a + b = 3$ star/bar bijection (`|* * *`, `*|**`, ...) $\to$ lower-bound pre-allocation $\to$ complementary subtraction; follow up with a small finite check.
- **Next check:** Immediate 1-item micro-check ($a + b + c = 4,\; a,b,c \ge 0$), plus future combinatorics rotation.

### Binomial coefficient notation ($\binom{n}{k}$ / "$n$ choose $k$")

- **Evidence:** Reported not recognizing the $\binom{n}{k}$ notation (`我连(xx)格式都看不懂`) in the Stars-and-Bars explanation (2026-12-17).
- **Diagnosis:** Junior-secondary baseline has not yet covered **<span style="color: #81C784;">Binomial Coefficient</span>** combinations $C_n^k = \binom{n}{k} = \frac{n!}{k!(n-k)!}$, blocking any combinatorics or binomial-theorem formulas.
- **Repair:** Concrete small-set subset counting ("pick 2 from $\{A, B, C, D\}$") linked to $\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!}$.
- **Next check:** Future combinatorics micro-drill before revisiting Stars and Bars.

### Ordered vs. unordered equiprobable sample spaces (dice / multi-object probability)

- **Evidence:** On Session 3 Set 2 Item 2 (two fair dice, $P(\text{at least one } 3 \mid \text{sum}=8)$), answered `2/3` instead of `2/5` (2026-12-17).
- **Diagnosis:** Treated unordered sum partitions ($\{2,6\}, \{3,5\}, \{4,4\}$) as equally likely outcomes rather than **<span style="color: #64B5F6;">Ordered Equiprobable Sample Space</span>** pairs $(d_1, d_2)$ where $(3,5)$ and $(5,3)$ each have probability $\frac{1}{36}$ while $(4,4)$ has $\frac{1}{36}$.
- **Repair:** Explicitly list ordered pairs $(d_1, d_2)$ for small dice events and verify unequal weights of unordered pairs.
- **Next check:** Future probability probe with two dice or two coin flips.

### Algebraic divisibility reduction ($(ax+b) \mid P(x)$)

- **Evidence:** On Session 3 Set 3 Item 1 ($(n+4) \mid (n^2+10)$), tested $n = 1 \dots 10$ brute-force (missed $n=9$ via $91 = 7 \times 13$) and asked how $n \equiv -4 \pmod{n+4}$ is derived (2026-12-17).
- **Diagnosis:** Has not yet connected **<span style="color: #81C784;">Modular Congruence</span>** ($m \mid (a - b)$) or polynomial factoring ($n^2 - 16 = (n+4)(n-4)$) to reduce variable divisibility into a constant divisor check ($(n+4) \mid 26$).
- **Repair:** Show $n = (n+4) - 4 \implies n \equiv -4 \pmod{n+4}$, $n = k - 4$ substitution, and **<span style="color: #64B5F6;">Polynomial Remainder Theorem</span>** ($P(-4) = (-4)^2 + 10 = 26$).
- **Next check:** Future Number Theory probe of form $(n+a) \mid (n^2+b)$.

### AM-GM inequality & derivative-free optimization

- **Evidence:** On Session 3 Set 3 Item 2 ($\min_{x>1}(x + \frac{9}{x-1})$), sketched branches and spotted two turning points, stalled without calculus derivatives, and asked what `AM-GM` means and whether fraction tricks have high ROI vs. derivatives (2026-12-17).
- **Diagnosis:** Assumes extrema require differentiation; unfamiliar with **<span style="color: #FFB74D;">Arithmetic Mean–Geometric Mean Inequality (AM-GM)</span>** and confused `rational function` with `elliptic function` / `local extremum` with `saddle point`.
- **Repair:** Clarify AM-GM ($\frac{a+b}{2} \ge \sqrt{ab}$) as a lightweight proof bound while acknowledging derivatives as the primary industrial optimization tool.
- **Next check:** Future Algebra optimization probe (`a x + b / x`).

### Formal graph-theory definitions (`degree`, `Handshaking Lemma`, $E = V - 1$)

- **Evidence:** On Session 3 Set 3 Item 3 (tree with given vertex degrees), reported algorithm background but could not parse the problem and noted `V, E` geometric concepts felt tangled (`听不懂，v e几何概念都很乱`) (2026-12-17).
- **Diagnosis:** Confused Euclidean geometry corners/segments with abstract graph **<span style="color: #81C784;">Vertex / Edge / Degree</span>**, and lacks a concrete small-tree ($4$-node) anchor for **<span style="color: #64B5F6;">Handshaking Lemma</span>** ($\sum \deg(v) = 2E$) and **<span style="color: #81C784;">Tree Edge-Vertex Identity</span>** ($E = V - 1$).
- **Repair:** Contrast geometric vs. abstract network graphs using a $4$-node `Y`-shaped tree ($V=4, E=3, \sum \deg = 6$).
- **Next check:** Future $4$-to-$6$ node concrete tree degree-count micro-drill.

### Expected value & **<span style="color: #64B5F6;">Linearity of Expectation</span>** ($\mathbb{E}[X]$, **<span style="color: #81C784;">Indicator Random Variable</span>**)

- **Evidence:** On Session 4 Item 1 ($4$ fair coin tosses, $X =$ adjacent matching pairs), answered `x^4？（记得同时概率是乘法关系）`, missed what $X$ represents, and reported persistent confusion on when to add vs. multiply in probability/expectation (`我是真看不懂什么时候加什么时候乘`) (2026-12-18).
- **Diagnosis:** Core gap in distinguishing additive rules (disjoint event unions, **<span style="color: #64B5F6;">Linearity of Expectation</span>** $\mathbb{E}[\sum I_k] = \sum \mathbb{E}[I_k]$) from multiplicative rules (independent joint events $P(A \cap B) = P(A)P(B)$), plus parsing **<span style="color: #81C784;">Random Variable</span>** $X$.
- **Repair:** Concrete future micro-drills contrasting "AND (simultaneous independent events $\to$ multiply)" vs. "OR / sum of counts ($\to$ add)".
- **Next check:** Future Probability rotation (short add-vs-multiply check).

### **<span style="color: #64B5F6;">Topological Space</span>** & **<span style="color: #81C784;">Open Set Axioms</span>** (finite set topology)

- **Evidence:** On Session 4 Set 2 Item 1 ($X=\{a,b,c\},\; \mathcal{T}=\{\emptyset,\{a\},\{b\},\{a,b,c\}\}$), reported not understanding (`1没听懂`) and marked as `gap pass` (2026-12-18).
- **Diagnosis:** First exposure to formal **<span style="color: #64B5F6;">Topological Space</span>** axioms (`∅, X ∈ T`, closure under unions and finite intersections).
- **Repair:** Small finite 3-element set union/intersection verification drills.
- **Next check:** Future Topology rotation (`3-element subset closure check`).

### **<span style="color: #64B5F6;">Inclusion–Exclusion Principle (IEP)</span>** (`union` vs. `intersection` counting)

- **Evidence:** On Session 4 Set 3 Item 3 ($\{1,\dots,100\}$ divisible by $2$ or $3$, not $5$), first answered `16 - 3` (`AND` instead of `OR`), then revised to `50 + 33 - 10 - 6 + 3` (`= 70`, omitting `-16` for double-counted multiples of $6$) (2026-12-18).
- **Diagnosis:** Subtracted the excluded set (`÷5` overlap `-10 - 6 + 3`) cleanly on the second try, but still omitted the pairwise intersection `-16` (`÷6`) inside $|A \cup B| = |A| + |B| - |A \cap B|$.
- **Repair:** 3-circle Venn diagram + checking pairwise overlaps (`- |A ∩ B|`) on a `{1..30}` IEP check.
- **Next check:** Future Combinatorics rotation (`2-set or 3-set IEP`).

### **<span style="color: #CE93D8;">De Moivre's Theorem</span>** & complex powers ($r e^{i\theta}$ rotation)

- **Evidence:** On Session 4 Set 3 Item 2 ($z = 1 + i\sqrt{3}$), found $|z| = 2$ and spotted a pattern, but gave `12(-1 + sqrt(3)i)` instead of $z^6 = 64$ (2026-12-18).
- **Diagnosis:** Knows $|a+bi| = \sqrt{a^2+b^2}$, but has not mastered multiplying modulus ($r^n$) and angles ($n\theta$) or factoring via $z^3 = -8$.
- **Repair:** Argand rotation diagram ($+60^\circ$ and $\times 2$ per power) + $z^6 = (z^3)^2$.
- **Next check:** Future Complex Algebra rotation (`(1+i)^n` or polar power).

### Auxiliary-function reduction ($g(x) = f(x) - x$) & **<span style="color: #64B5F6;">Intermediate Value Theorem (IVT)</span>**

- **Evidence:** On Session 4 Set 4 Item 3 (1D **<span style="color: #CE93D8;">Brouwer Fixed-Point Theorem</span>** on $f: [0,1] \to [0,1]$), asked why `let f(x)=x` fails and why an extra $g(x) = f(x) - x$ is not redundant, then called `pass` (`gap pass`) (2026-12-18).
- **Diagnosis:** Unfamiliar with turning an existence equation $f(c) = c$ into a root-finding problem $g(c) = 0$ so **<span style="color: #64B5F6;">IVT</span>** applies to a constant target $0$.
- **Repair:** Small concrete check finding $c$ where $f(x) = 2x$ or $f(x) = x^2$ on $[a,b]$ via $g(x) = f(x) - h(x)$ sign change.
- **Next check:** Future Topology / Analysis rotation (`IVT` auxiliary-difference check).

### **<span style="color: #64B5F6;">Group</span>**, **<span style="color: #64B5F6;">Subgroup</span>** & **<span style="color: #81C784;">Inverse Element ($a^{-1}$)</span>**

- **Evidence:** On Session 4 Set 5 Item 1 (subgroup closure audit), reported unfamiliarity with subgroups and asked what $a^{-1}$ means (`a^-1是啥东西`) (`gap pass`, 2026-12-18).
- **Diagnosis:** Unfamiliar with abstract **<span style="color: #64B5F6;">Group</span>** axioms (`identity e`, `inverse a⁻¹` as the undo element rather than $1/a$) and why non-empty multiplication closure alone fails for infinite groups ($\mathbb{Z}_{\ge 0} \subset \mathbb{Z}$).
- **Repair:** Concrete contrast between $(\mathbb{Z}, +)$ (where inverse of $1$ is $-1$) and $(\mathbb{Q}^\times, \cdot)$, plus checking $H = \mathbb{Z}_{\ge 0}$.
- **Next check:** Future Abstract Algebra reading/audit probe.

### **<span style="color: #64B5F6;">Ordinary Differential Equation (ODE)</span>** uniqueness & **<span style="color: #CE93D8;">Picard–Lindelöf Theorem</span>**

- **Evidence:** On Session 4 Set 5 Item 2 ($dy/dt = y^{2/3},\, y(0)=0$), plotted a single slope-field trajectory $y = (t/3)^3$ and could not interpret why uniqueness breaks (`看了个寂寞`) (`gap pass`, 2026-12-18).
- **Diagnosis:** Did not recognize two valid curves ($y \equiv 0$ and $y = (t/3)^3$) sharing $(0,0)$, and unfamiliar with **<span style="color: #64B5F6;">Lipschitz Continuity</span>** ($\frac{|f(y)-f(0)|}{|y|} \to \infty$ as $y \to 0$).
- **Repair:** Dual-curve plot from $(0,0)$ + contrast $y'=y$ (unique) vs. $y'=y^{2/3}$ (non-unique).
- **Next check:** Future ODE / Calculus reading probe after basic derivatives/integrals stabilize.

### Game-theoretic equilibrium concepts (**<span style="color: #CE93D8;">Nash Equilibrium (NE)</span>**, **<span style="color: #64B5F6;">Pareto Efficiency</span>**, **<span style="color: #64B5F6;">Minimax</span>**)

- **Evidence:** On Session 4 Set 5 Item 3 (Prisoner's Dilemma payoff matrix), looked up concepts on the fly and reported pop-science exposure had muddled **<span style="color: #CE93D8;">NE</span>**, **<span style="color: #64B5F6;">Pareto Efficiency</span>**, and **<span style="color: #64B5F6;">Minimax</span>** (`完全无法投入实际使用`) (`gap pass`, 2026-12-18).
- **Diagnosis:** Informal familiarity without formal quantifier/payoff definitions (unilateral best-response stability vs. joint dominance vs. zero-sum worst-case maximization).
- **Repair:** Compute best responses directly on a $2 \times 2$ matrix to separate **<span style="color: #CE93D8;">NE</span>**, **<span style="color: #64B5F6;">Pareto Efficiency</span>**, and **<span style="color: #64B5F6;">Minimax</span>**.
- **Next check:** Future Game Theory matrix-audit probe.

## Improving

### Differentiation & calculus optimization (`power rule`, `stationary points`)

- **Evidence:** On Session 4 Set 3 Item 1 ($f(x) = x^3 - 6x^2 + 9x + 2$), correctly computed $f'(x) = 3x^2 - 12x + 9$ and stationary points $2 \pm 1 \in \{1, 3\}$, omitting only **<span style="color: #64B5F6;">Second Derivative Test</span>** max/min classification (2026-12-18).
- **Diagnosis:** Mechanical polynomial **<span style="color: #81C784;">Power Rule</span>** and $f'(x)=0$ solving are working; still needs **<span style="color: #64B5F6;">Second Derivative Test</span>** ($f''(x) < 0$ max vs. $> 0$ min) and negative-exponent / **<span style="color: #64B5F6;">Chain Rule</span>** practice.
- **Repair:** Check $f''(x)$ sign at stationary points and escalate to rational/chain-rule functions next.
- **Next check:** Future Calculus rotation (`Chain Rule` + classification).

## Resolved

### **<span style="color: #64B5F6;">Vieta's Formulas</span>** (cubic / degree-$n$ **<span style="color: #64B5F6;">Elementary Symmetric Polynomials ($e_k$)</span>**)

- **Evidence:** Recovered full cubic Vieta's formulas cleanly on Session 4 Set 4 Item 1 ($x^3 - 6x^2 + 10x - 3 = 0$), solving $(r+1)(s+1)(t+1) = 6 + 10 + 3 + 1 = 20$ and $r^2 + s^2 + t^2 = 6^2 - 2(10) = 16$ (2026-12-18).
- **Outcome:** Resolved; introduced formal notation $e_1, e_2, e_3$ and **<span style="color: #81C784;">Power Sums ($p_k$)</span>** / **<span style="color: #CE93D8;">Newton's Sums</span>** as next-level extension.

## Entry Template

### Concept / English term

- **Evidence:** specific observed attempt
- **Diagnosis:** what is actually missing
- **Repair:** targeted explanation or minimal exercise
- **Next check:** when and how to revisit it
