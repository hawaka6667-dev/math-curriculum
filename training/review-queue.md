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

- **Concept:** **<span style="color: #FFB74D;">Compactness</span>** & **<span style="color: #CE93D8;">Heine–Borel Theorem</span>** *(c. 1895)*
  - **Supporting evidence:** `gap pass` (`全没看懂`) on `metric_compactness` `[pitfall]` probe in Session 7 Set 1 (2026-12-21).
  - **Review prompt:** Distinguish the general open-cover definition of compactness from the $\mathbb{R}^n$ closed-and-bounded shortcut, and give one counterexample in a non-Euclidean metric space.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Field Axioms</span>** & **<span style="color: #64B5F6;">Commutative Ring</span>**
  - **Supporting evidence:** `gap pass` (`全没看懂`) on `ring_axioms` `[read]` probe in Session 7 Set 1 (2026-12-21).
  - **Review prompt:** State the multiplicative-inverse axiom with $\forall/\exists$, say why $\mathbb{Z}$ fails to be a field, and say what happens if $1 \neq 0$ is dropped.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Linear Homogeneous PDE</span>** & **<span style="color: #FFB74D;">Superposition Principle</span>**
  - **Supporting evidence:** `gap pass` (`全没看懂`) on `pde_core` `[read]` probe in Session 7 Set 1 (2026-12-21).
  - **Review prompt:** Substitute $w = u + v$ into $u_t = k u_{xx} + f(x)$ and into $u_t = u u_x$ to see why superposition fails.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Topological Manifold</span>** & **<span style="color: #64B5F6;">Homeomorphism</span>**
  - **Supporting evidence:** `gap pass` (`全没看懂`) on `manifolds_riemann` `[audit]` probe in Session 7 Set 1 (2026-12-21).
  - **Review prompt:** Explain why $S^1$ is locally Euclidean of dimension $1$ yet not homeomorphic to $\mathbb{R}$ (using connectedness after removing one point, or compactness).
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Category & Functor</span>**
  - **Supporting evidence:** `atobtoctod？idb？` (`gap pass`) on Session 7 Set 2 Item 1 (2026-12-21).
  - **Review prompt:** Given $f: A \to B$ and $g: C \to D$, state when $g \circ f$ is defined and define $\operatorname{id}_A$ in $\mathbf{Set}$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Hilbert Space</span>** ($\mathcal{H}$)
  - **Supporting evidence:** Skipped Session 7 Set 2 Item 2 (`gap pass`, 2026-12-21).
  - **Review prompt:** Name the algebraic and analytic layers of a Hilbert space and explain why $\mathbb{Q}^n$ fails completeness.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #FFB74D;">Almost Surely vs. Certain</span>** (`a.s.`)
  - **Supporting evidence:** Associated with `0.9999?` (`gap pass`) on Session 7 Set 2 Item 3 (2026-12-21).
  - **Review prompt:** Give one nonempty event with probability $0$ in a continuous sample space and explain why $P(E)=0$ differs from impossible.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">abc Conjecture</span>** & $\operatorname{rad}(n)$
  - **Supporting evidence:** Computed $2250$ instead of $\operatorname{rad}=30$ (`gap pass`) on Session 7 Set 2 Item 4 (2026-12-21).
  - **Review prompt:** Compute $\operatorname{rad}(2^4 \cdot 3 \cdot 7^2)$ and state the three pieces missing from the popular claim of the abc conjecture.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Prime Ideal</span>**
  - **Supporting evidence:** `jit` pass on Session 7 Set 3 Item 1 (2026-12-21) — correctly refuted $4\mathbb{Z}$ via $2 \cdot 2 = 4 \in 4\mathbb{Z}$ with $2 \notin 4\mathbb{Z}$.
  - **Review prompt:** Cold check: in $\mathbb{Z}$, decide whether $6\mathbb{Z}$ and $5\mathbb{Z}$ are prime ideals using the definition.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Sheaf & Gluing Axiom</span>**
  - **Supporting evidence:** Skipped Session 7 Set 3 Item 2 (`gap pass`, 2026-12-21).
  - **Review prompt:** State the missing overlap condition required to glue $s_1$ on $U_1$ and $s_2$ on $U_2$ into a global section on $U_1 \cup U_2$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Lie Algebra & Lie Bracket</span>**
  - **Supporting evidence:** Skipped Session 7 Set 3 Item 3 (`gap pass`, 2026-12-21).
  - **Review prompt:** Show why $[A,B]=AB$ fails the alternating axiom at $A=I$, whereas $[A,B]=AB-BA$ satisfies it.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Sobolev Space & Weak Derivative</span>**
  - **Supporting evidence:** Skipped Session 7 Set 3 Item 4 (`gap pass`, 2026-12-21).
  - **Review prompt:** Name the weak derivative of $f(x)=|x|$ on $(-1,1)$ and explain why a corner at $x=0$ does not break the integral identity.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Faltings' Theorem (Mordell Conjecture)</span>**
  - **Supporting evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 1 (2026-12-21).
  - **Review prompt:** Contrast "finitely many rational points" with "effectively computable list of rational points".
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Continuum Hypothesis (CH)</span>** & **<span style="color: #FFB74D;">ZFC Independence</span>**
  - **Supporting evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 2 (2026-12-21).
  - **Review prompt:** Explain why "independent of ZFC" is not the same as "unknowable", using the Parallel Postulate analogy.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Abel–Ruffini Theorem</span>** *(1824)*
  - **Supporting evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 3 (2026-12-21).
  - **Review prompt:** Give one degree-$5$ polynomial solvable by radicals and state why it does not contradict Abel–Ruffini.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Brachistochrone</span>** *(1696)*
  - **Supporting evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 4 (2026-12-21).
  - **Review prompt:** Explain why the straight line is not the fastest descent curve under gravity and name the optimal curve (cycloid).
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Dedekind Zeta Function</span>** & **ERH**
  - **Supporting evidence:** Skipped Session 7 Set 5 Item 1 (`gap pass`, 2026-12-21).
  - **Review prompt:** Given $\zeta_K(s) = \zeta(s) L(s, \chi)$, explain why RH for $\zeta(s)$ alone does not imply RH for $\zeta_K(s)$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Angle Trisection</span>** *(1837)*
  - **Supporting evidence:** Skipped Session 7 Set 5 Item 2 (`gap pass`, 2026-12-21).
  - **Review prompt:** Name the two conditions omitted by "trisecting an angle is impossible" and give one trisectable angle.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Euclidean Lattice</span>**
  - **Supporting evidence:** Skipped Session 7 Set 5 Item 3 (`gap pass`, 2026-12-21).
  - **Review prompt:** Contrast $\{\sum z_i b_i : z_i \in \mathbb{Z}\}$ vs. $\{\sum z_i b_i : z_i \in \mathbb{R}\}$ for linearly independent $b_1, \dots, b_n \in \mathbb{R}^n$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Euler's Polyhedron Formula</span>** & $\chi = 2 - 2g$
  - **Supporting evidence:** Hand-computed $0$ and looked up Euler characteristic (`jit`) on Session 7 Set 5 Item 4 (2026-12-21).
  - **Review prompt:** Cold check: compute $\chi = V - E + F$ for a genus-$2$ surface (double torus) without lookup.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Four Color Theorem</span>**
  - **Supporting evidence:** Skipped Session 7 Set 6 Item 1 (`gap pass`, 2026-12-21).
  - **Review prompt:** Give one reason why the theorem specifies "loopless" and "planar" graphs.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Fractal / Self-Similarity Dimension</span>**
  - **Supporting evidence:** Got $D=2$ exact, slipped on $\log 2 / \log 3 < 1$ (2026-12-21).
  - **Review prompt:** Cold check: decide whether $D = \frac{\log 2}{\log 3}$ (Cantor set) and $D = \frac{\log 4}{\log 3}$ (Koch curve) are $< 1$ or $> 1$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Constructible Numbers</span>** & **<span style="color: #CE93D8;">Gauss–Wantzel Theorem</span>**
  - **Supporting evidence:** Skipped Item 3, self-connected 7-gon vs. 17-gon on Item 4 (2026-12-21).
  - **Review prompt:** Why is a regular $17$-gon constructible ($\varphi(17)=16$) while a regular $7$-gon ($\varphi(7)=6$) and trisecting $60^\circ$ ($\deg 3$) are not?
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Squaring the Circle</span>** & **<span style="color: #CE93D8;">Transcendental Numbers</span>**
  - **Supporting evidence:** `jit` pass identifying $\sqrt{\pi}$ unconstructible; asked for transcendental definition (2026-12-21).
  - **Review prompt:** Cold check: state the difference between an algebraic number (like $\sqrt{2}$) and a transcendental number (like $\pi$).
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Continuum Hypothesis (CH)</span>** negation
  - **Supporting evidence:** Kept `≤` instead of strict `<` in $\neg\text{CH}$ on Session 7 Set 7 Item 1 (2026-12-21).
  - **Review prompt:** Negate $\neg\exists S,\; |\mathbb{N}| < |S| < |\mathbb{R}|$ cleanly without changing strict inequalities.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Dehn Invariant</span>** *(Hilbert's 3rd Problem)*
  - **Supporting evidence:** Skipped Session 7 Set 7 Item 2 (`gap pass`, 2026-12-21).
  - **Review prompt:** State whether equal volume suffices for 3D scissors-congruence and name the second required invariant.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Hilbert's 5th Problem</span>** *(Gleason–Montgomery–Zippin)*
  - **Supporting evidence:** Skipped Session 7 Set 7 Item 3 (`gap pass`, 2026-12-21).
  - **Review prompt:** Name the two hypotheses on $G$ and which extra layer (algebraic / topological / smooth) the theorem yields.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Doubling the Cube</span>** *(1837)*
  - **Supporting evidence:** `gap pass` on Session 7 Set 8 Item 1 (2026-12-21) — pictured 3D construction instead of 2D power-of-$2$ degree restriction.
  - **Review prompt:** State why $\sqrt[3]{2}$ is not constructible by unmarked straightedge and compass in 2D.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">MRDP Theorem</span>** *(1970)*
  - **Supporting evidence:** Skipped math attempt on Session 7 Set 8 Item 3 (`gap pass`, 2026-12-21).
  - **Review prompt:** Distinguish "no general algorithm over $\mathbb{Z}$" from deciding $x^2 + y^2 = 5$, and note what happens over $\mathbb{R}$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Hasse–Minkowski Theorem</span>** *(1921)*
  - **Supporting evidence:** Skipped Session 7 Set 8 Item 4 (`gap pass`, 2026-12-21).
  - **Review prompt:** Use the local–global `iff` on $x^2 + y^2 = 0$ via $\mathbb{R}$ to rule out nontrivial solutions in $\mathbb{Q}$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Taxicab ($L^1$) Metric</span>**
  - **Supporting evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 1 (2026-12-21).
  - **Review prompt:** Compute $d_1((0,0),(2,2))$ and decide if $(2,0)$ lies on a shortest path under $d_1$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Goldbach</span>** & **<span style="color: #CE93D8;">Twin Primes</span>** quantifiers
  - **Supporting evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 2 (2026-12-21).
  - **Review prompt:** Translate both statements into $\forall/\exists$ quantifier prefixes.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Kolmogorov–Arnold Representation Theorem</span>**
  - **Supporting evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 3 (2026-12-21).
  - **Review prompt:** State the regularity guaranteed (`continuous`, not smooth) and input arity (`1` variable) of $\Phi_q, \psi_{q,p}$.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Nagata's Counterexample</span>** *(1959)*
  - **Supporting evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 4 (2026-12-21).
  - **Review prompt:** Explain why one counterexample refutes $\forall G, k[x_1,\dots,x_n]^G$ finitely generated.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Gelfond–Schneider Theorem</span>** *(1934)*
  - **Supporting evidence:** Downgraded from `pass` → `improving` on user self-audit (Session 7 Set 7 Item 4, 2026-12-21) — checked hypotheses accurately *from quoted text*, not cold recall.
  - **Review prompt:** Cold check (no statement quoted): state the hypotheses on $a$ and $b$ for $a^b$ to be transcendental.
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Quadratic Reciprocity</span>** *(Gauss, 1801)*
  - **Supporting evidence:** Downgraded from `pass` → `improving` on user self-audit (Session 7 Set 8 Item 2, 2026-12-21) — evaluated formula accurately *from quoted text*, not cold recall.
  - **Review prompt:** Cold check (no formula quoted): for distinct odd primes $p, q$, when does $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = -1$?
  - **Last checked:** 2026-12-21
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #81C784;">Trigonometry & Identities</span>** *(unit circle, half-angle)*
  - **Supporting evidence:** Self-reported weak trig exposure/manipulation on Session 8 Brachistochrone image (2026-12-22), echoing earlier unit-circle rustiness (2026-12-20).
  - **Review prompt:** Recall $\sin/\cos$ at $\pi/6, \pi/4, \pi/3$ and simplify $\sqrt{1 - \cos\varphi}$ using $1 - \cos\varphi = 2\sin^2(\varphi/2)$.
  - **Last checked:** 2026-12-22
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Snell's Law & Energy Conservation</span>** *($\sin\theta/v = \text{const}$, $v = \sqrt{2gy}$)*
  - **Supporting evidence:** Reported not knowing any of the 3 optical Brachistochrone steps (2026-12-22).
  - **Review prompt:** State which axis $\theta$ is measured from in Snell's Law and solve $\frac{1}{2}mv^2 = mgy$ for $v$.
  - **Last checked:** 2026-12-22
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Lindemann–Weierstrass Theorem</span>** *(1882 / 1885)*
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Item 1 (2026-12-23).
  - **Review prompt:** Using the corollary ($e^\alpha$ transcendental for nonzero algebraic $\alpha$), explain why $e^{i\pi} = -1$ forces $\pi$ to be transcendental.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Non-Euclidean Geometry</span>** *(Gaussian curvature $K$, angle sum)*
  - **Supporting evidence:** `jit` on Session 9 Item 2 (2026-12-23); flagged missing prereqs (`K`) and requested more intro problems.
  - **Review prompt:** Distinguish spherical ($K>0$), Euclidean ($K=0$), and hyperbolic ($K<0$) geometry by triangle angle sum and parallel lines through an external point.
  - **Last checked:** 2026-12-23
  - **Next review:** Next intro geometry set (user-requested)
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Quantum Linear Algebra</span>** (bra-ket $|\psi\rangle$, **<span style="color: #CE93D8;">Born Rule</span>**)
  - **Supporting evidence:** `jit` on Session 9 Item 3 (2026-12-23); unfamiliar with bra-ket notation.
  - **Review prompt:** Translate $|\psi\rangle = \frac{3}{5}|0\rangle + \frac{4}{5}i|1\rangle$ into a column vector in $\mathbb{C}^2$ and compute measurement probabilities $|\alpha_0|^2, |\alpha_1|^2$.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Calabi Conjecture / Yau's Theorem</span>** *(1954 / 1977)*
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Item 4 (2026-12-23).
  - **Review prompt:** From the compact Kähler statement, identify the two metric guarantees, the choice of $R$ when $c_1(M)=0$, and the word excluding $\mathbb{C}^n$.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Cellular Automata</span>** & **Turing-completeness**
  - **Supporting evidence:** `jit` on Session 9 Set 2 Item 1 (2026-12-23) — got `deterministic` and `local`; Turing-completeness intuition still forming.
  - **Review prompt:** Name which keyword breaks if a rule depends on the entire infinite grid, and explain what Turing-completeness means via signals/logic gates.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Classification of Finite Simple Groups (CFSG)</span>** *(1983 / 2004)*
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Set 2 Item 2 (2026-12-23).
  - **Review prompt:** State why $C_4$ is not a simple group and what `simple` means in group theory.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Finite Fields</span>** *($\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$)*
  - **Supporting evidence:** Correctly computed $2 \cdot 3 \equiv 1 \pmod 5$ (labeled `3a`) on Session 9 Set 2 Item 3 (2026-12-23); other parts rusty.
  - **Review prompt:** Give a pair of nonzero zero divisors in $\mathbb{Z}/6\mathbb{Z}$ and explain what happens when you add $1$ repeatedly in $\mathbb{F}_5$.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Five Color Theorem</span>** *(1890, Heawood)*
  - **Supporting evidence:** Terminology barrier (`gap pass`) on Session 9 Set 2 Item 4 (2026-12-23).
  - **Review prompt:** In a proper $5$-coloring, explain why you cannot blindly recolor $v_1$ from color $1$ to color $3$, and name the fixing idea (**Kempe chain**).
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Homotopy Type Theory (HoTT)</span>**
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 1 (2026-12-23).
  - **Review prompt:** State what geometric object represents $a = b$ in HoTT and what Univalence asserts about $A \simeq B$.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Injectivity Radius</span>** ($\operatorname{inj}$)
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 2 (2026-12-23).
  - **Review prompt:** Compare $\operatorname{inj}(p)$ on flat $\mathbb{R}^2$ vs. the unit sphere $S^2$.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #64B5F6;">Inverse Tangent Problems</span>** *(ODEs)*
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 3 (2026-12-23).
  - **Review prompt:** Label $y = x^2 \to y' = 2x$ vs. $y' = 2x \to y = x^2$ as forward or inverse.
  - **Last checked:** 2026-12-23
  - **Next review:** Later rotation
  - **Status:** upcoming

- **Concept:** **<span style="color: #CE93D8;">Heat & Laplace Equations</span>**
  - **Supporting evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 4 (2026-12-23).
  - **Review prompt:** Set $v_t = 0$ in $v_t = \alpha \nabla^2 v$ ($\alpha > 0$) and name the resulting steady-state equation.
  - **Last checked:** 2026-12-23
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
