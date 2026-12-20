# Review Queue

Items enter this queue only after a concept gap has been identified through observed work.

## Due

*(None currently due.)*

## Upcoming

- **Concept:** **<span style="color: #64B5F6;">Eigenvalues, Eigenvectors & Diagonalizability</span>** (& **<span style="color: #81C784;">Matrix Multiplication</span>**)
  - **Supporting evidence:** Rusty multiply & `(0,0)` (2026-12-19); on Session 6 Set 2 Item 4 (2026-12-20), computed $Mv = (2, -2)^T$ accurately, missed recognizing $2v$, and got discriminant `5` instead of `1` (`det = 6`, not `5`).
  - **Review prompt:** For a non-triangular $2 \times 2$ matrix, verify an eigenvector via $Mv = \lambda v$ and cross-check both eigenvalues against $\operatorname{tr}$ and $\det$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Proof by invariant (`parity` / universal impossibility)
  - **Supporting evidence:** Could not follow parity-invariant proof (2026-12-16) and still stalled on `{1,2,3,4,5}` sum-parity conservation in Session 6 Set 5 Item 4 (`gap pass`, 2026-12-20).
  - **Review prompt:** Compute `(a + b) - |a - b|` for `(7, 3)` and `(8, 3)` to see why the sum always drops by an even amount.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Bounded integer compositions (`Stars and Bars` & `Complementary Counting`)
  - **Supporting evidence:** Found `(2,3,3,4)` on Session 3 Item 1 but could not count all solutions (2026-12-17).
  - **Review prompt:** Count nonnegative integer solutions to $a + b + c = 10$ with $a \ge 1$ and $b \le 4$.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #81C784;">Binomial Coefficient</span>** notation ($\binom{n}{k}$ / "$n$ choose $k$")
  - **Supporting evidence:** Unfamiliar with notation (2026-12-17); on Session 6 Set 6 Item 1 (2026-12-20), computed $\binom{4}{2} = 6$ and $\binom{5}{2} = 10$ accurately, slipping on $\binom{6}{3}$ (`60` instead of `20`, missing $3! = 6$).
  - **Review prompt:** Compute $\binom{6}{3}$ and $\binom{7}{3}$ explicitly dividing by $3! = 6$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Formal graph-theory degree counting (`Handshaking Lemma`, $E = V - 1$)
  - **Supporting evidence:** Got `3` hubs (2026-12-19); on Session 6 Set 6 Item 3 ($V=22$, deg $\in\{1,5\}$, `jit`/`empirical`, 2026-12-20), built 5-hub tree (`5hub 12v` typo vs. $17$ leaves) and verified Handshaking Lemma.
  - **Review prompt:** Solve $a + b = V$ and $a + kb = 2(V - 1)$ directly without drawing the tree.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Linearity of Expectation</span>** & **<span style="color: #81C784;">Indicator Random Variable</span>**
  - **Supporting evidence:** Earlier multiplied instead of adding (2026-12-18, 2026-12-20 Set 1); in Session 6 Set 6 Item 4 (2026-12-20), correctly assigned `×` to $P(\text{all 6 Heads})$ and `+` to $\mathbb{E}[\text{Heads}]$.
  - **Review prompt:** Compute $\mathbb{E}[\text{number of fixed points}]$ on a random permutation of $5$ elements (dependent indicators).
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Eulerian Path & Circuit Theorem</span>** *(1736, Euler)*
  - **Supporting evidence:** Constructed valid `(2,4,3,2,3,4)` hexagon in Session 6 Item 4 (2026-12-20) but could not decide/find trail vs. circuit (`gap pass`).
  - **Review prompt:** A connected graph has degree sequence $(2, 2, 2, 4, 4)$; decide Eulerian circuit vs. trail using the odd-degree count.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Fourier Series</span>** & **<span style="color: #64B5F6;">Orthogonality</span>**
  - **Supporting evidence:** Skipped orthogonality and odd-function parity check in Session 6 Set 4 Item 2 (`gap pass`, 2026-12-20).
  - **Review prompt:** For an even function $f(x)$ on $[-\pi, \pi]$, decide whether $a_n$ or $b_n$ vanish, and evaluate $\int_{-\pi}^{\pi} \sin(x)\cos(2x)\,dx$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Riemann Zeta Function ($\zeta(s)$)</span>** & **<span style="color: #CE93D8;">PNT</span>**
  - **Supporting evidence:** Answered `converge converge` for $\zeta(1), \zeta(2)$ and skipped $\pi(x)/x$ in Session 6 Set 4 Item 3 (`gap pass`, 2026-12-20).
  - **Review prompt:** State the $p$-series convergence threshold for $\sum n^{-s}$, and estimate the fraction of primes up to $x$ from $\pi(x) \sim x / \ln x$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Order-Theoretic Lattice</span>** ($\preceq, \lor, \land$)
  - **Supporting evidence:** First exposure to poset/lattice symbols (`gap pass`) in Session 6 Set 5 Item 1 (2026-12-20).
  - **Review prompt:** In $(D_{18}, \mid)$, compute join $6 \lor 9$ and meet $6 \land 9$, and check if it is a total order.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Cantor's Diagonal Argument</span>** *(1891)*
  - **Supporting evidence:** Skipped $4 \times 4$ anti-diagonal construction in Session 6 Set 5 Item 2 (`gap pass`, 2026-12-20).
  - **Review prompt:** Given 3 binary strings `010`, `110`, `101`, construct a 3-bit string guaranteed to differ from all three.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Topological Space</span>** & **<span style="color: #81C784;">Open Set Axioms</span>**
  - **Supporting evidence:** `gap pass` (2026-12-18); on Session 6 Set 2 Item 1 (`jit`, 2026-12-20), switched `y → n` after lookup but listed `{1}, {2}, {1,3}` as missing (only `{2}` is forced by $\{1,2\}\cap\{2,3\}$).
  - **Review prompt:** Cold check: on $X = \{a, b, c\}$, decide whether $\mathcal{T} = \{\emptyset, \{a\}, \{a, b\}, X\}$ is a topology (justify via unions and intersections).
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">De Moivre's Theorem</span>** & complex powers
  - **Supporting evidence:** Missed $z^6 = 64$ (2026-12-18); on Session 6 Set 2 Item 3 (`jit`, 2026-12-20), got $|w|=\sqrt{2}$, $\theta=\pi/4$, and negative sign, slipping only on $(\sqrt{2})^4 = 4$ (wrote `-2`).
  - **Review prompt:** Cold check: let $z = 1 - i$. Compute $|z|$, $\theta$, and $z^4$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Group</span>**, **<span style="color: #64B5F6;">Subgroup</span>** & **<span style="color: #81C784;">Inverse Element ($a^{-1}$)</span>**
  - **Supporting evidence:** Unfamiliar with $a^{-1}$ (`gap pass`, 2026-12-18); blind-guessed `0?` and `y` without writing $5^{-1} = -5$ or subgroup checks in Session 6 Set 2 Item 2 (`gap pass`, 2026-12-20).
  - **Review prompt:** In $(\mathbb{Z}, +)$, give $e$, $7^{-1}$, and run the 3-line subgroup check on $H = 3\mathbb{Z}$ vs. $K = \mathbb{Z}_{\ge 0}$.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Ordinary Differential Equation (ODE)</span>** uniqueness & **<span style="color: #64B5F6;">Lipschitz Continuity</span>**
  - **Supporting evidence:** Plotted single trajectory on $dy/dt = y^{2/3}$ without seeing $y \equiv 0$ branching (`gap pass`) in Session 4 Set 5 Item 2 (2026-12-18).
  - **Review prompt:** Check whether $f(y) = |y|$ satisfies Lipschitz continuity near $y = 0$, vs. $f(y) = \sqrt{|y|}$.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Nash Equilibrium (NE)</span>** vs. **<span style="color: #64B5F6;">Pareto Efficiency</span>** vs. **<span style="color: #64B5F6;">Minimax</span>**
  - **Supporting evidence:** `gap pass` (2026-12-18); on Session 6 Set 3 Item 3 (`jit`, 2026-12-20), got `(A, A)` Pareto-efficient right, but called NE `draw` (missed `{(A,A), (B,B)}`) and inverted `dominant` vs. `dominated`.
  - **Review prompt:** Use best-response underlines on a $2 \times 2$ Stag Hunt or Battle-of-the-Sexes matrix to list pure **<span style="color: #CE93D8;">NE</span>** and Pareto-efficient cells.
  - **Last checked:** 2026-12-20
  - **Next review:** Later rotation
  - **Status:** upcoming

## Resolved

- **Concept:** Arbitrary-modulus exponent cycles (`mod m` vs `mod 10`) & **<span style="color: #CE93D8;">FLT</span>** converse
  - **Supporting evidence:** Reduced $2^{50} \pmod 7$ via period `3` (`50 ≡ 2 mod 3`, final value $2^2 = 4$) and refuted the **<span style="color: #CE93D8;">FLT</span>** converse using $n = 341$ in Session 6 Set 6 Item 2 (2026-12-20).
  - **Review prompt:** Reduce $2^{50} \pmod 7$ and audit the **<span style="color: #CE93D8;">FLT</span>** converse at $n = 341$.
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Differentiation & stationary points (`power rule`, `Second Derivative Test`, `Chain Rule`)
  - **Supporting evidence:** Solved $f(x)=x^3-3x$ stationary points $\pm 1$, $f''(x)=6x$ (`+6 min`, `-6 max`), and $\frac{d}{dx}(x^2+1)^5 = 10x(x^2+1)^4$ in Session 6 Set 5 Item 3 (2026-12-20).
  - **Review prompt:** Classify stationary points via $f''(x)$ and apply the Chain Rule to $(x^2+1)^5$.
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** **<span style="color: #64B5F6;">Inclusion–Exclusion Principle (IEP)</span>** (`union` vs. `intersection`)
  - **Supporting evidence:** Cleared `{1..30}` divisible by `2` or `3` as `25 - 5 = 20` in Session 6 Set 3 Item 2 (2026-12-20).
  - **Review prompt:** How many integers in $\{1, 2, \dots, 30\}$ are divisible by $2$ or $3$?
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** **<span style="color: #FFB74D;">AM-GM Inequality</span>** & derivative-free optimization
  - **Supporting evidence:** Found minimum `8` on $2x + \frac{8}{x}$ ($x > 0$) without calculus in Session 6 Set 3 Item 4 (2026-12-20).
  - **Review prompt:** Find the minimum of $2x + \frac{8}{x}$ for $x > 0$ using AM-GM without calculus.
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Quantifiers (`∀/∃`) & `injective / surjective / bijective`
  - **Supporting evidence:** Pushed $\neg$ completely inward to $\exists x,\; \forall y,\; (x + y \le 0 \lor xy \le 0)$ and classified $g(1)=b, g(2)=c, g(3)=a$ as bijective in Session 6 Item 1 (2026-12-20).
  - **Review prompt:** Push $\neg$ inward across $\forall x \in \mathbb{R}, \exists y \in \mathbb{R}, (x + y > 0 \land xy > 0)$ via De Morgan's Laws, and classify a tiny finite map.
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Algebraic divisibility reduction
  - **Supporting evidence:** Completed the square via $(n+2)^2$ to reduce $(n+2) \mid (n^2+7)$ to $(n+2) \mid 11 \implies n = 9$ in Session 6 Item 2 (2026-12-20).
  - **Review prompt:** Find all positive integers $n$ such that $(n + 2) \mid (n^2 + 7)$.
  - **Last checked:** 2026-12-20
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Auxiliary-function reduction & **<span style="color: #64B5F6;">Intermediate Value Theorem (IVT)</span>**
  - **Supporting evidence:** Cleared $g(x) = x^3 + x - 1$, $g(0)=-1 < 0 < 1 = g(1)$, continuity $\implies$ root in $(0, 1)$ in Session 5 Set 3 Item 3 (2026-12-19).
  - **Review prompt:** Use **<span style="color: #64B5F6;">IVT</span>** with $g(x) = x^3 + x - 1$ to show $x^3 + x = 1$ has a root in $(0, 1)$.
  - **Last checked:** 2026-12-19
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Absolute value as unordered difference (`|a - b|`)
  - **Supporting evidence:** Cleared `|a - b| = b - a` ($a < b$) and `|x - 3| = 5 => {8, -2}` in Session 5 Set 2 Item 2 (2026-12-19).
  - **Review prompt:** Rewrite `|x - y|` without bars when $x < y$, and solve $|x - 3| = 5$.
  - **Last checked:** 2026-12-19
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Ordered vs. unordered equiprobable sample spaces
  - **Supporting evidence:** Cleared `P(doubles | sum = 6) = 1/5` on two fair dice in Session 5 Set 2 Item 3 (2026-12-19).
  - **Review prompt:** Two fair 6-sided dice are rolled; given the sum is $6$, find the probability of doubles.
  - **Last checked:** 2026-12-19
  - **Next review:** Resolved
  - **Status:** resolved

- **Concept:** Full Vieta's Formulas (cubic / degree-$n$ elementary symmetric sums)
  - **Supporting evidence:** Forgot Vieta's formulas on Session 2 Probe 1 (2026-12-16); cleanly solved cubic $(r+1)(s+1)(t+1) = 20$ and $r^2+s^2+t^2 = 16$ in Session 4 Set 4 Item 1 (2026-12-18).
  - **Review prompt:** Given $x^3 - 4x^2 + 5x - 2 = 0$ with roots $r, s, t$, state $r+s+t$, $rs+st+tr$, $rst$, and $r^2+s^2+t^2$.
  - **Last checked:** 2026-12-18
  - **Next review:** Resolved
  - **Status:** resolved

## Format

- Concept
- Supporting evidence
- Review prompt
- Last checked
- Next review
- Status: due / upcoming / resolved
