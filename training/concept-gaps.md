# Concept Gaps

Record only persistent, evidence-based gaps.

## Active

### Universal impossibility proof (`invariant` / `parity`)

- **Evidence:** Found a valid construction on Problem 3 (2026-12-16) but stalled on the parity-invariant proof; on Session 6 Set 5 Item 4 (`{1,2,3,4,5}`, replace `a, b` with `|a - b|`, 2026-12-20), still reported not understanding (`还是理解不了`).
- **Diagnosis:** Has not locked in the concrete even-drop identity (`(a + b) - |a - b| = 2·min(a, b)` is always even), so odd/even conservation still feels abstract rather than arithmetic.
- **Repair:** Show 3 concrete pairs `(5,2) -> 3`, `(4,2) -> 2`, `(5,3) -> 2` alongside total sum changes (`-4`, `-4`, `-6` — all even) before generalizing to parity.
- **Next check:** Later Combinatorics rotation (tiny 2-step numeric parity check).

### Bounded integer compositions (`Stars and Bars` & `Complementary Counting`)

- **Evidence:** On Session 3 Item 1 ($x_1+x_2+x_3+x_4=12,\, x_1\ge 2,\, x_2\le 3$), misread *"Find the number of"* as finding a sample tuple (`(2, 3, 3, 4)`), and reported not understanding the **<span style="color: #64B5F6;">Stars and Bars</span>** / **<span style="color: #64B5F6;">Complementary Counting</span>** derivation.
- **Diagnosis:** Can verify single solutions by hand, but lacks (1) the star-and-divider slot bijection for $\binom{n+k-1}{k-1}$ when $0$ is allowed, (2) upper-bound subtraction ($\text{total} - \{x_2 \ge 4\}$), and (3) disciplined parsing of exact problem targets (`ordered tuple` count).
- **Repair:** Concrete $a + b = 3$ star/bar bijection (`|* * *`, `*|**`, ...) $\to$ lower-bound pre-allocation $\to$ complementary subtraction; follow up with a small finite check.
- **Next check:** Immediate 1-item micro-check ($a + b + c = 4,\; a,b,c \ge 0$), plus future combinatorics rotation.

### **<span style="color: #64B5F6;">Topological Space</span>** & **<span style="color: #81C784;">Open Set Axioms</span>** (finite set topology)

- **Evidence:** Marked `gap pass` on 3-element topology axioms (2026-12-18). On Session 6 Set 2 Item 1 (2026-12-20), blind-guessed `y` then looked up axioms (`jit`) and revised to `n`, claiming `{1}, {2}, {1,3}` were missing.
- **Diagnosis:** Caught failure after lookup, but over-added subsets: only $\{1,2\} \cap \{2,3\} = \{2\}$ is forced by the finite-intersection axiom (`{1}` and `{1,3}` are not required).
- **Repair:** Check *only* pairwise unions and intersections of sets already inside $\mathcal{T}$ rather than forcing the discrete topology.
- **Next check:** Cold unaided 3-element topology check (`{∅, {a}, {a,b}, X}`).

### **<span style="color: #64B5F6;">Group</span>**, **<span style="color: #64B5F6;">Subgroup</span>** & **<span style="color: #81C784;">Inverse Element ($a^{-1}$)</span>**

- **Evidence:** Asked what $a^{-1}$ means (2026-12-18). On Session 6 Set 2 Item 2 (2026-12-20), blind-guessed `0?` and `y` without writing $5^{-1} = -5$ or any subgroup axiom check (`gap pass` — blind guesses do not qualify as `empirical`).
- **Diagnosis:** Still missing concrete **<span style="color: #64B5F6;">Subgroup</span>** verification (identity, closure, inverses) and additive inverse notation ($5^{-1} = -5$ in $(\mathbb{Z}, +)$, not $1/5$).
- **Repair:** Explicit 3-line subgroup check on $2\mathbb{Z}$ contrasted with a failing subset ($\mathbb{Z}_{\ge 0}$ or $2\mathbb{Z}+1$).
- **Next check:** Future Abstract Algebra rotation (3-axiom check on $3\mathbb{Z}$ vs. $\mathbb{Z}_{\ge 0}$).

### **<span style="color: #64B5F6;">Ordinary Differential Equation (ODE)</span>** uniqueness & **<span style="color: #CE93D8;">Picard–Lindelöf Theorem</span>**

- **Evidence:** On Session 4 Set 5 Item 2 ($dy/dt = y^{2/3},\, y(0)=0$), plotted a single slope-field trajectory $y = (t/3)^3$ and could not interpret why uniqueness breaks (`看了个寂寞`) (`gap pass`, 2026-12-18).
- **Diagnosis:** Did not recognize two valid curves ($y \equiv 0$ and $y = (t/3)^3$) sharing $(0,0)$, and unfamiliar with **<span style="color: #64B5F6;">Lipschitz Continuity</span>** ($\frac{|f(y)-f(0)|}{|y|} \to \infty$ as $y \to 0$).
- **Repair:** Dual-curve plot from $(0,0)$ + contrast $y'=y$ (unique) vs. $y'=y^{2/3}$ (non-unique).
- **Next check:** Future ODE / Calculus reading probe after basic derivatives/integrals stabilize.

### Game-theoretic equilibrium concepts (**<span style="color: #CE93D8;">Nash Equilibrium (NE)</span>**, **<span style="color: #64B5F6;">Pareto Efficiency</span>**, **<span style="color: #64B5F6;">Minimax</span>**)

- **Evidence:** Looked up concepts and stalled on Prisoner's Dilemma (`gap pass`, 2026-12-18). On Session 6 Set 3 Item 3 (Coordination game, `jit`, 2026-12-20), correctly picked `(A, A)` as **<span style="color: #64B5F6;">Pareto-efficient</span>**, but answered `应该是draw` instead of the two pure **<span style="color: #CE93D8;">NE</span>** `{(A, A), (B, B)}` and inverted `dominant` vs. `dominated` (`其他是dominant`).
- **Diagnosis:** Getting **<span style="color: #64B5F6;">Pareto Efficiency</span>** right; still needs unilateral best-response arrow checks for **<span style="color: #CE93D8;">NE</span>** and direction of **Pareto-dominated** (`strictly worse than another cell`).
- **Repair:** Best-response underline trick on a $2 \times 2$ matrix (`double-underlined cell = pure NE`).
- **Next check:** Cold unaided $2 \times 2$ matrix best-response check.

### **<span style="color: #CE93D8;">Eulerian Path & Circuit Theorem</span>** *(1736, Euler)*

- **Evidence:** On Session 6 Item 4 (degree sequence $(2,2,3,3,4,4)$, 2026-12-20), constructed a valid `(2,4,3,2,3,4)` hexagon variant, but could not find an Eulerian trail or circuit (`gap pass` on the criterion).
- **Diagnosis:** Strong graph construction, but unfamiliar with the odd-degree parity criterion (`0` odd vertices $\iff$ circuit; `2` odd vertices $\iff$ open trail starting/ending at the odd vertices).
- **Repair:** Explicit 9-edge trace on the `(2,4,3,2,3,4)` hexagon from one degree-$3$ vertex to the other, paired with the in/out edge-pairing invariant.
- **Next check:** Future Graph Theory rotation (odd-degree count check on a small graph).

### **<span style="color: #CE93D8;">Fourier Series</span>** & **<span style="color: #64B5F6;">Orthogonality</span>** *(1822, Fourier)*

- **Evidence:** Skipped both orthogonality integral and odd-function vanishing coefficient check on Session 6 Set 4 Item 2 (`gap pass`, 2026-12-20).
- **Diagnosis:** First horizon scan; unfamiliar with trigonometric orthogonality ($\int_{-\pi}^{\pi} \cos(mx)\cos(nx)\,dx = 0$ for $m \neq n$) and even/odd parity symmetry eliminating $a_n$ or $b_n$.
- **Repair:** Quick contrast of even ($\cos$, constant) vs. odd ($\sin$) terms over $[-\pi, \pi]$ plus product-to-sum orthogonality check.
- **Next check:** Later Harmonic Analysis rotation (even/odd symmetry + orthogonality).

### **<span style="color: #CE93D8;">Riemann Zeta Function ($\zeta(s)$)</span>** *(1859)* & **<span style="color: #CE93D8;">Prime Number Theorem (PNT)</span>** *(1896)*

- **Evidence:** On Session 6 Set 4 Item 3 (2026-12-20), answered `converge converge` for $\zeta(1)$ and $\zeta(2)$ and skipped the prime density fraction $\pi(x)/x$ (`gap pass`).
- **Diagnosis:** Did not recognize **<span style="color: #64B5F6;">Harmonic Series</span>** divergence ($\zeta(1) = \sum 1/n = \infty$, vs. $\zeta(2) = \pi^2/6$) or dividing $\pi(x) \sim x/\ln x$ by $x$ to get density $1/\ln x$.
- **Repair:** Oresme's power-of-$2$ grouping proof for $\sum 1/n = \infty$ + $p$-series threshold ($s > 1$ converges, $s \le 1$ diverges).
- **Next check:** Later Analytic Number Theory rotation ($p$-series threshold + prime density estimate).

### **<span style="color: #64B5F6;">Order-Theoretic Lattice</span>** (**<span style="color: #81C784;">Poset</span>**, Join $\lor$, Meet $\land$) *(1890s–1930s)*

- **Evidence:** Marked `gap pass` on $(D_{12}, \mid)$ due to first exposure to $\preceq, \lor, \land$ symbols in Session 6 Set 5 Item 1 (2026-12-20).
- **Diagnosis:** Symbol-vocabulary gap: $\preceq$ (partial order), $\lor$ (least upper bound / $\operatorname{lcm}$), $\land$ (greatest lower bound / $\gcd$), and total vs. partial order.
- **Repair:** Map divisibility lattice symbols to familiar $\operatorname{lcm}$/$\gcd$ and subset $\cup$/$\cap$ examples.
- **Next check:** Later Order Theory rotation (`lcm/gcd` join/meet or power-set poset).

### **<span style="color: #CE93D8;">Cantor's Diagonal Argument</span>** *(1891)*

- **Evidence:** Skipped $4 \times 4$ decimal anti-diagonal construction in Session 6 Set 5 Item 2 (`gap pass`, 2026-12-20).
- **Diagnosis:** First horizon scan; unfamiliar with picking the $k$-th digit of row $k$ and changing it to rule out the entire list simultaneously.
- **Repair:** Highlight diagonal digits `(1, 7, 4, 2)` and shift each by `+1` avoiding `0/9` (`0.2853...`).
- **Next check:** Later Foundations rotation (finite $3 \times 3$ binary diagonalization).

## Improving

### **<span style="color: #CE93D8;">De Moivre's Theorem</span>** & complex powers ($r e^{i\theta}$ rotation)

- **Evidence:** Got $|z|=2$ only on $1 + i\sqrt{3}$ (2026-12-18). On Session 6 Set 2 Item 3 ($w = 1 + i$, `jit`, 2026-12-20), computed $|w| = \sqrt{2}$ and $\theta = \frac{\pi}{4}$ accurately, got the $-1$ sign right, and slipped only on $(\sqrt{2})^4 = 4$ (wrote `-2` instead of `-4`). Self-reported rusty unit-circle trig values.
- **Diagnosis:** Polar form + angle-scaling ($n\theta$) workflow works with lookup; needs cold unaided check and trig unit-circle refresh (`sin/cos` at $\pi/6, \pi/4, \pi/3, \pi/2, \pi$).
- **Repair:** Double-check modulus power rule $(r)^n$ separately from $\cos(n\theta) + i\sin(n\theta)$, and cross-check small powers algebraically ($(1+i)^2 = 2i \implies (2i)^2 = -4$).
- **Next check:** Cold unaided polar-power check (`(1 - i)^4` or `(√3 + i)^3`).

### **<span style="color: #64B5F6;">Eigenvalues, Eigenvectors & Diagonalizability</span>** (and **<span style="color: #81C784;">Matrix Multiplication</span>**)

- **Evidence:** Rusty matrix multiply and `(0,0)` vector (2026-12-19). On Session 6 Set 2 Item 4 ($M = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}, v = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$, 2026-12-20), computed $Mv = \begin{pmatrix} 2 \\ -2 \end{pmatrix}$ **accurately**, set up the quadratic for $\lambda$, and suspected their own error `(5 ± √5)/2` (actual discriminant $25 - 4(6) = 1 \implies \{2, 3\}$).
- **Diagnosis:** Matrix–vector multiply recovered; missed recognizing $Mv = (2, -2)^T = 2(1, -1)^T = 2v$ (so $v$ *is* an eigenvector with $\lambda_1 = 2$), plus minor determinant slip (`5` instead of `6`) and unfamiliarity with triangular-matrix diagonal shortcut.
- **Repair:** Always test `Mv / v` component-wise ratio for eigenvectors and cross-check $\lambda_1 + \lambda_2 = \operatorname{tr}(M)$, $\lambda_1 \lambda_2 = \det(M)$.
- **Next check:** Cold $2 \times 2$ non-triangular eigenpair + diagonalizability check.

### Formal graph-theory definitions (`degree`, `Handshaking Lemma`, $E = V - 1$)

- **Evidence:** Tangled on `V, E` (2026-12-17); drew 3-hub tree getting $3$ hubs (2026-12-19); on Session 6 Set 6 Item 3 ($V=22$, deg $\in\{1,5\}$, `jit` + `empirical`, 2026-12-20), constructed a 5-hub tree (`5hub 12v` typo vs. $17$ leaves), self-verified Handshaking Lemma, and asked why math trees are unrooted vs. CS rooted trees.
- **Diagnosis:** Intuition and hub count solid; still needs one unaided execution of the 2-equation system ($a+b=22,\; a+5b=42 \implies b=5, a=17$).
- **Repair:** Clarified undirected unrooted tree degree (all incident edges, leaf = $1$) vs. CS directed rooted out-degree (children, leaf = $0$).
- **Next check:** Future Graph Theory rotation (solve 2-equation system directly).

### Binomial coefficient notation ($\binom{n}{k}$ / "$n$ choose $k$")

- **Evidence:** Did not recognize $\binom{n}{k}$ notation (2026-12-17). On Session 6 Set 6 Item 1 (2026-12-20), computed $\binom{4}{2} = 6$ and $\binom{5}{2} = 10$ accurately, slipping only on $\binom{6}{3}$ (wrote `60` instead of `20` — divided by `2` instead of $3! = 6$).
- **Diagnosis:** Notation and $k=2$ case mastered; needs habit of dividing by full $k!$ (not $2$) for $k \ge 3$.
- **Repair:** Explicit cancellation $\frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$.
- **Next check:** Later Combinatorics rotation ($\binom{n}{k}$ with $k = 3$ or $4$).

### Expected value & **<span style="color: #64B5F6;">Linearity of Expectation</span>** ($\mathbb{E}[X]$, **<span style="color: #81C784;">Indicator Random Variable</span>**)

- **Evidence:** Confused `×` vs `+` on 2026-12-18 and Session 6 Item 3 (2026-12-20). On Session 6 Set 6 Item 4 (2026-12-20), cleanly distinguished `×` for $P(\text{all 6 Heads})$ and `+` for $\mathbb{E}[\text{Heads}]$ (`x +`) while asking about the practical meaning of summing expectations.
- **Diagnosis:** Operator distinction (`×` vs `+`) unlocked; still needs one numerical evaluation + dependent-variable example (e.g., Hat-Check problem) to cement intuition.
- **Repair:** Contrast long-run average interpretation + why linearity avoids full $2^n$ joint probability tables.
- **Next check:** Later Probability rotation (evaluate $\mathbb{E}[X]$ numerically on a dependent indicator problem).

## Resolved

### Modular arithmetic base (`mod m` cycles & **<span style="color: #CE93D8;">FLT</span>** converse)

- **Evidence:** Switched from `mod 10` tails (2026-12-16) to `mod 5` (2026-12-19). On Session 6 Set 6 Item 2 (2026-12-20), reduced $2^{50} \pmod 7$ via period `3` (`50 ≡ 2 mod 3`, final value $2^2 = 4$) and cleanly refuted the **<span style="color: #CE93D8;">FLT</span>** converse using counterexample $n = 341$.
- **Outcome:** Resolved; clears `mod_m_cycles` (3 downstream horizons: `godel_incompleteness, p_vs_np, wiles_flt`).

### Differentiation & calculus optimization (`power rule`, `Second Derivative Test`, `Chain Rule`)

- **Evidence:** Earlier requested derivative solution (2026-12-17) and omitted max/min classification (2026-12-18). On Session 6 Set 5 Item 3 (2026-12-20), solved $f(x)=x^3-3x$ stationary points $\pm 1$, $f''(x)=6x$ (`+6 min`, `-6 max`), and $\frac{d}{dx}(x^2+1)^5 = 10x(x^2+1)^4$.
- **Outcome:** Resolved; clears `calc_power_rule` (**#1 highest-leverage blocker**, 9 downstream horizons in `gap-dag.md`). Escalate to product/quotient rule and implicit differentiation later.

### **<span style="color: #64B5F6;">Inclusion–Exclusion Principle (IEP)</span>** (`union` vs. `intersection` counting)

- **Evidence:** Earlier omitted `- |A ∩ B|` on `{1..100}` (2026-12-18). In Session 6 Set 3 Item 2 (2026-12-20), solved `{1..30}` divisible by `2` or `3` as `25 - 5 = 20`.
- **Outcome:** Resolved on 2-set IEP (`inclusion_exclusion` cleared, 2 downstream horizons). Escalate to 3-set IEP on future combinatorics rotation.

### **<span style="color: #FFB74D;">AM-GM Inequality</span>** & derivative-free optimization

- **Evidence:** Earlier stalled without derivatives on $x + \frac{9}{x-1}$ (2026-12-17). In Session 6 Set 3 Item 4 (2026-12-20), found minimum **`8`** on $2x + \frac{8}{x}$ ($x > 0$) without calculus.
- **Outcome:** Resolved (`am_gm` cleared, 2 downstream horizons). Revisit equality condition ($2x = 8/x \implies x = 2$) and shifted terms ($x + \frac{9}{x-1}$) later.

### Quantifier order (`∀` vs `∃`) & `injective / surjective / bijective`

- **Evidence:** Earlier blind-guessed `injective` on a colliding map (2026-12-19) and left negation outside `neg(...)` (2026-12-18). In Session 6 Item 1 (2026-12-20), pushed $\neg$ completely inward to $\exists x,\; \forall y,\; (x + y \le 0 \lor xy \le 0)$ and classified $g(1)=b, g(2)=c, g(3)=a$ as **bijective**.
- **Outcome:** Resolved; clears `quantifier_maps` (#1 highest-leverage blocker, 12 downstream horizons in `gap-dag.md`). Escalate to `first_order_logic` and non-bijective finite-map audits later.

### Algebraic divisibility reduction ($(ax+b) \mid P(x)$)

- **Evidence:** Earlier brute-forced $(n+4)\mid(n^2+10)$ (2026-12-17). In Session 6 Item 2 (2026-12-20), completed the square via $(n+2)^2$ to reduce $(n+2)\mid(n^2+7)$ to $(n+2)\mid 11 \implies n = 9$.
- **Outcome:** Resolved; clears `divisibility_prt` (7 downstream horizons in `gap-dag.md`).

### Auxiliary-function reduction ($g(x) = f(x) - x$) & **<span style="color: #64B5F6;">Intermediate Value Theorem (IVT)</span>**

- **Evidence:** Marked `gap pass` on constructing $g(x) = f(x) - x$ in 1D **<span style="color: #CE93D8;">Brouwer Fixed-Point Theorem</span>** (2026-12-18); cleanly constructed $g(x) = x^3 + x - 1$, evaluated $g(0)=-1, g(1)=1$, and applied continuity + **<span style="color: #64B5F6;">IVT</span>** in Session 5 Set 3 Item 3 (2026-12-19).
- **Outcome:** Resolved; clears `ivt_auxiliary` (7 downstream targets in `gap-dag.md`). Revisit on general $f(x) - x$ fixed-point proofs later.

### Absolute value as unordered difference (`|a - b|`)

- **Evidence:** Blocked on Problem 3's `|a - b|` proof step (2026-12-16); cleanly solved $|a - b| = b - a$ ($a < b$) and $|x - 3| = 5 \implies x \in \{8, -2\}$ in Session 5 Set 2 Item 2 (2026-12-19).
- **Outcome:** Resolved; escalate to upper-level uses of $|a - b|$ (triangle inequality, Lipschitz / $\varepsilon$-$\delta$ distance bounds).

### Ordered vs. unordered equiprobable sample spaces (dice / multi-object probability)

- **Evidence:** Answered `2/3` instead of `2/5` on two dice (2026-12-17); cleanly solved $P(\text{doubles} \mid \text{sum}=6) = 1/5$ in Session 5 Set 2 Item 3 (2026-12-19).
- **Outcome:** Resolved; unblocks **<span style="color: #64B5F6;">Linearity of Expectation</span>** (`expectation_linearity`) in `gap-dag.md`.

### **<span style="color: #64B5F6;">Vieta's Formulas</span>** (cubic / degree-$n$ **<span style="color: #64B5F6;">Elementary Symmetric Polynomials ($e_k$)</span>**)

- **Evidence:** Recovered full cubic Vieta's formulas cleanly on Session 4 Set 4 Item 1 ($x^3 - 6x^2 + 10x - 3 = 0$), solving $(r+1)(s+1)(t+1) = 6 + 10 + 3 + 1 = 20$ and $r^2 + s^2 + t^2 = 6^2 - 2(10) = 16$ (2026-12-18).
- **Outcome:** Resolved; introduced formal notation $e_1, e_2, e_3$ and **<span style="color: #81C784;">Power Sums ($p_k$)</span>** / **<span style="color: #CE93D8;">Newton's Sums</span>** as next-level extension.

## Entry Template

### Concept / English term

- **Evidence:** specific observed attempt
- **Diagnosis:** what is actually missing
- **Repair:** targeted explanation or minimal exercise
- **Next check:** when and how to revisit it
