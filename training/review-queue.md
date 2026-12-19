# Review Queue

Items enter this queue only after a concept gap has been identified through observed work.

## Due

*(None currently due.)*

## Upcoming

- **Concept:** Arbitrary-modulus exponent cycles (`mod m` vs `mod 10`) & **<span style="color: #CE93D8;">FLT</span>** converse
  - **Supporting evidence:** Used `mod 10` tail on `2^2026 mod 7` (2026-12-16); improved to genuine `mod 5` remainders on `3^100 mod 5` in Session 5 Item 2 (2026-12-19) but slipped on $3^4 \equiv 1$ (writing `342424... -> 4`) and skipped the $341$ converse audit.
  - **Review prompt:** Compute $2^{50} \pmod 7$ by explicitly writing each step $r_{k+1} \equiv 2r_k \pmod 7$, and verify $2^{340} \equiv 1 \pmod{341}$.
  - **Last checked:** 2026-12-19
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Eigenvalues, Eigenvectors & Diagonalizability</span>** (& **<span style="color: #81C784;">Matrix Multiplication</span>**)
  - **Supporting evidence:** Answered `1 3?` and `(0, 0)` on $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ in Session 5 Item 1 (2026-12-19), self-reported rusty matrix multiplication, and skipped the diagonalizability check.
  - **Review prompt:** Multiply $\begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ and find the eigenvalues and nonzero eigenvectors of $\begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$.
  - **Last checked:** 2026-12-19
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Quantifiers (`∀/∃`) & `injective / surjective / bijective`
  - **Supporting evidence:** Unfamiliar with quantifier flip, Pigeonhole Principle, and arrow-level meaning of `injective` (2026-12-16); disproved $\forall x \exists y$ by counterexample $x=0$ (2026-12-18) without pushing $\neg$ inward; blind-guessed `injective` on $f(1)=f(2)=x, f(3)=y$ (`No / No / No`) in Session 5 Set 2 Item 1 (2026-12-19).
  - **Review prompt:** Push $\neg$ inward across $\forall x \in \mathbb{R}, \exists y \in \mathbb{R}, (x + y > 0 \land xy > 0)$ via De Morgan's Laws, and classify a tiny finite map as injective/surjective/bijective.
  - **Last checked:** 2026-12-19
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Proof by invariant (`parity` / universal impossibility)
  - **Supporting evidence:** Could not follow the 4-step parity-invariant proof in Problem 3 (2026-12-16).
  - **Review prompt:** Given a 3-step board operation, identify an odd/even quantity that never changes and decide whether `0` is reachable.
  - **Last checked:** 2026-12-16
  - **Next review:** Session 3
  - **Status:** upcoming

- **Concept:** Bounded integer compositions (`Stars and Bars` & `Complementary Counting`)
  - **Supporting evidence:** Found `(2,3,3,4)` on Session 3 Item 1 but could not count all solutions (2026-12-17).
  - **Review prompt:** Count nonnegative integer solutions to $a + b + c = 10$ with $a \ge 1$ and $b \le 4$.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #81C784;">Binomial Coefficient</span>** notation ($\binom{n}{k}$ / "$n$ choose $k$")
  - **Supporting evidence:** Reported not recognizing $\binom{n}{k}$ notation during the Stars-and-Bars explanation in Session 3 Item 1 (2026-12-17).
  - **Review prompt:** List all $2$-element subsets of $\{A, B, C, D\}$ and compute $\binom{4}{2}$ and $\binom{5}{2}$ from $\frac{n!}{k!(n-k)!}$.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Algebraic divisibility reduction
  - **Supporting evidence:** Brute-forced $n=1\dots 10$ on $(n+4) \mid (n^2+10)$ in Session 3 Set 3 (2026-12-17).
  - **Review prompt:** Find all positive integers $n$ such that $(n + 2) \mid (n^2 + 7)$.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** AM-GM inequality & shifted optimization
  - **Supporting evidence:** Spotted extrema graphically on $x + \frac{9}{x-1}$ but blocked without derivatives in Session 3 Set 3 (2026-12-17).
  - **Review prompt:** Find the minimum of $2x + \frac{8}{x}$ for $x > 0$ using AM-GM without calculus.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Formal graph-theory degree counting (`Handshaking Lemma`, $E = V - 1$)
  - **Supporting evidence:** Tangled on `V, E` (2026-12-17); improved on Session 5 Set 3 Item 1 ($V=11$, deg $\in\{1,4\}$, 2026-12-19) by drawing the 3-hub tree and finding `3` degree-$4$ vertices, but miscounted leaves as `2` instead of `8`.
  - **Review prompt:** A finite tree has $V = 20$ vertices, each of degree $1$ or $5$; solve with $a + b = V$ and $\sum \deg = 2(V - 1)$.
  - **Last checked:** 2026-12-19
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Differentiation & stationary points (`power rule`, $f'(x) = 0$)
  - **Supporting evidence:** Requested derivative solution and noted gaps in differentiation on Session 3 Set 3 Item 2 (2026-12-17).
  - **Review prompt:** Find the stationary points of $f(x) = x + \frac{4}{x}$ ($x \ne 0$) via $f'(x) = 0$ and classify min vs. max.
  - **Last checked:** 2026-12-17
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Linearity of Expectation</span>** & **<span style="color: #81C784;">Indicator Random Variable</span>**
  - **Supporting evidence:** Answered `x^4` (confusing joint probability multiplication with expectation) on $4$ coin tosses in Session 4 Item 1 (2026-12-18).
  - **Review prompt:** A fair $6$-sided die is rolled $5$ times; find the expected number of rolls showing a $1$ or $2$.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Topological Space</span>** & **<span style="color: #81C784;">Open Set Axioms</span>**
  - **Supporting evidence:** Marked `gap pass` on finite-set topology axioms in Session 4 Set 2 Item 1 (2026-12-18).
  - **Review prompt:** On $X = \{1, 2, 3\}$, check whether $\mathcal{T} = \{\emptyset, \{1,2\}, \{2,3\}, \{1,2,3\}\}$ is a topology (which intersection fails?).
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Inclusion–Exclusion Principle (IEP)</span>** (`union` vs. `intersection`)
  - **Supporting evidence:** Answered `16 - 3` (`∩` instead of `∪`) on $\{1,\dots,100\}$ div by $2$ or $3$ not $5$ in Session 4 Set 3 Item 3 (2026-12-18).
  - **Review prompt:** How many integers in $\{1, 2, \dots, 30\}$ are divisible by $2$ or $3$?
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">De Moivre's Theorem</span>** & complex powers
  - **Supporting evidence:** Got $|z|=2$ and spotted pattern, but missed $z^6 = 64$ on $z = 1 + i\sqrt{3}$ in Session 4 Set 3 Item 2 (2026-12-18).
  - **Review prompt:** Let $w = 1 + i$. Compute $|w|$ and $w^4$.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Group</span>**, **<span style="color: #64B5F6;">Subgroup</span>** & **<span style="color: #81C784;">Inverse Element ($a^{-1}$)</span>**
  - **Supporting evidence:** Unfamiliar with subgroup axioms and general inverse $a^{-1}$ (`gap pass`) in Session 4 Set 5 Item 1 (2026-12-18).
  - **Review prompt:** In $(\mathbb{Z}, +)$, state the identity $e$, the inverse of $5$, and whether even integers $2\mathbb{Z}$ form a subgroup.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Ordinary Differential Equation (ODE)</span>** uniqueness & **<span style="color: #64B5F6;">Lipschitz Continuity</span>**
  - **Supporting evidence:** Plotted single trajectory on $dy/dt = y^{2/3}$ without seeing $y \equiv 0$ branching (`gap pass`) in Session 4 Set 5 Item 2 (2026-12-18).
  - **Review prompt:** Check whether $f(y) = |y|$ satisfies Lipschitz continuity near $y = 0$, vs. $f(y) = \sqrt{|y|}$.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Nash Equilibrium (NE)</span>** vs. **<span style="color: #64B5F6;">Pareto Efficiency</span>** vs. **<span style="color: #64B5F6;">Minimax</span>**
  - **Supporting evidence:** Reported pop-science muddling prevented formal matrix application (`gap pass`) in Session 4 Set 5 Item 3 (2026-12-18).
  - **Review prompt:** Given a $2 \times 2$ Coordination or Battle-of-the-Sexes payoff matrix, identify all pure **<span style="color: #CE93D8;">NE</span>** and Pareto-efficient cells.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

## Resolved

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
