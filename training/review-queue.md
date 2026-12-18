# Review Queue

Items enter this queue only after a concept gap has been identified through observed work.

## Due

- **Concept:** Arbitrary-modulus exponent cycles (`mod m` vs `mod 10`)
  - **Supporting evidence:** Used `mod 10` tail cycle (`2,4,8,6`) on `2^2026 mod 7` in Session 2 Probe 2 (2026-12-16).
  - **Review prompt:** Compute $3^{100} \pmod 5$ using the mod-5 remainder cycle.
  - **Last checked:** 2026-12-16
  - **Next review:** Session 3
  - **Status:** due

## Upcoming

- **Concept:** Quantifiers (`∀/∃`) & `injective / surjective / bijective`
  - **Supporting evidence:** Unfamiliar with quantifier flip, Pigeonhole Principle, and arrow-level meaning of `injective` in Session 2 Probe 3 (2026-12-16); disproved $\forall x \exists y$ by counterexample $x=0$ in Session 4 Item 3 (2026-12-18) but left negation unpushed (`neg(...)`).
  - **Review prompt:** Push $\neg$ inward across $\forall x \in \mathbb{R}, \exists y \in \mathbb{R}, (x + y > 0 \land xy > 0)$ via De Morgan's Laws, and classify a tiny finite map as injective/surjective/bijective.
  - **Last checked:** 2026-12-18
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** Absolute value as unordered difference (`|a - b|`)
  - **Supporting evidence:** Blocked on `|a - b|` and `$a \ge b$` reduction in Problem 3 (2026-12-16).
  - **Review prompt:** Rewrite `|x - y|` without bars when $x < y$, and interpret `|x - 3|` as distance on a number line.
  - **Last checked:** 2026-12-16
  - **Next review:** Session 2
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

- **Concept:** Ordered vs. unordered equiprobable sample spaces
  - **Supporting evidence:** Answered `2/3` instead of `2/5` on $P(\text{at least one } 3 \mid \text{sum}=8)$ for two fair dice (2026-12-17).
  - **Review prompt:** Two fair 6-sided dice are rolled; given the sum is $7$, find the probability that both dice show prime numbers (or a similar ordered-pair sample space check).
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
  - **Supporting evidence:** Could not parse tree degree-count problem in Session 3 Set 3 despite algorithm background (2026-12-17).
  - **Review prompt:** A finite tree has $8$ vertices of degree $1$, $2$ vertices of degree $3$, and all other vertices of degree $2$; find total vertices $V$.
  - **Last checked:** 2026-12-17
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

- **Concept:** Auxiliary-function reduction & **<span style="color: #64B5F6;">Intermediate Value Theorem (IVT)</span>**
  - **Supporting evidence:** Marked `gap pass` on constructing $g(x) = f(x) - x$ for 1D Brouwer fixed-point proof in Session 4 Set 4 Item 3 (2026-12-18).
  - **Review prompt:** Use **<span style="color: #64B5F6;">IVT</span>** with an auxiliary difference function to prove $x^3 + x = 1$ has a root in $(0, 1)$.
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
