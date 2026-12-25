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

### **<span style="color: #FFB74D;">Compactness</span>** & **<span style="color: #CE93D8;">Heine–Borel Theorem</span>** *(c. 1895)*

- **Evidence:** Reported not understanding any of Set 1 (`全没看懂`, `gap pass`, 2026-12-21) on `metric_compactness` `[pitfall]` probe.
- **Diagnosis:** First exposure to **open cover / finite subcover** wording and the distinction between general metric spaces vs. $\mathbb{R}^n$.
- **Repair:** Contrast standard open-cover compactness vs. $\mathbb{R}^n$-only "closed and bounded", with the discrete metric on $\mathbb{Z}$ as a concrete counterexample.
- **Next check:** Later Real Analysis / Topology rotation (finite subcover check on $[0,1]$ vs. $(0,1)$).

### **<span style="color: #64B5F6;">Field Axioms</span>** & **<span style="color: #64B5F6;">Commutative Ring</span>**

- **Evidence:** Reported not understanding any of Set 1 (`全没看懂`, `gap pass`, 2026-12-21) on `ring_axioms` `[read]` probe.
- **Diagnosis:** Blocked by prerequisite `group_subgroup` (inverse element / abelian group notation) and translating prose axioms into explicit $\forall/\exists$ quantifiers.
- **Repair:** Translate multiplicative inverse ($\forall a \neq 0, \exists b,\; ab = 1$), contrast $(\mathbb{Z}, +, \cdot)$ ($2$ has no integer inverse) vs. $(\mathbb{Q}, +, \cdot)$, and note $1 \neq 0$ excludes the trivial zero ring $\{0\}$.
- **Next check:** Later Abstract Algebra rotation (after `group_subgroup` stabilizes).

### **<span style="color: #64B5F6;">Linear Homogeneous PDE</span>** & **<span style="color: #FFB74D;">Superposition Principle</span>**

- **Evidence:** Reported not understanding any of Set 1 (`全没看懂`, `gap pass`, 2026-12-21) on `pde_core` `[read]` probe.
- **Diagnosis:** First exposure to PDE notation ($u_t, u_{xx}$), homogeneity vs. forcing term $f(x)$, and linearity vs. nonlinear $u u_x$.
- **Repair:** Substitute $w = \alpha u + \beta v$ directly into $u_t = k u_{xx} + f(x)$ to show the extra $(\alpha + \beta - 1)f(x)$ mismatch.
- **Next check:** Later Differential Equations rotation (linearity / homogeneity check).

### **<span style="color: #CE93D8;">Topological Manifold</span>** & **<span style="color: #64B5F6;">Homeomorphism</span>** *(local vs. global)*

- **Evidence:** Reported not understanding any of Set 1 (`全没看懂`, `gap pass`, 2026-12-21) on `manifolds_riemann` `[audit]` probe.
- **Diagnosis:** Unfamiliar with **homeomorphism**, **locally Euclidean**, and **topological invariants** (compactness / removing one point splits $\mathbb{R}$ but not $S^1$).
- **Repair:** Contrast local open arc vs. global loop using the one-point-removal test ($S^1 \setminus \{p\}$ stays connected; $\mathbb{R} \setminus \{p\}$ splits into two pieces).
- **Next check:** Later Geometric Topology rotation (local-to-global audit).

### **<span style="color: #64B5F6;">Category & Functor</span>** *(1945, Eilenberg–Mac Lane)*

- **Evidence:** On Session 7 Set 2 Item 1 (2026-12-21), wrote `atobtoctod？idb？` (`gap pass`) — recognized arrow chaining, missed exact $\operatorname{cod}(f)=\operatorname{dom}(g)$ ($B=C$) condition and $\operatorname{id}_A(x)=x$.
- **Diagnosis:** First exposure to formal category axioms and unit law notation.
- **Repair:** Explicit arrow diagram $A \xrightarrow{f} B \xrightarrow{g} C$ showing $B$ must match, plus $\operatorname{id}_A : A \to A,\; x \mapsto x$.
- **Next check:** Later Foundations / Algebra rotation (check composition domain/codomain match).

### **<span style="color: #64B5F6;">Hilbert Space</span>** ($\mathcal{H}$) *(c. 1906–1929)*

- **Evidence:** Skipped Session 7 Set 2 Item 2 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to inner-product spaces plus analytic **completeness** (Cauchy sequences converging inside the space).
- **Repair:** Contrast algebraic layer (vector space + inner product) vs. analytic layer (completeness), using $\mathbb{Q}^n$ failing on $\sqrt{2}$ approximations.
- **Next check:** Later Functional Analysis rotation (identify why $\mathbb{Q}^n$ is not complete).

### **<span style="color: #FFB74D;">Almost Surely vs. Certain</span>** (`a.s.`, $P(E)=0$ vs. impossible)

- **Evidence:** On Session 7 Set 2 Item 3 (2026-12-21), associated with `1/9 * 9 = 0.9999?` (`gap pass`) — suspected a gap between $0.999\dots$ and $1$.
- **Diagnosis:** Unfamiliar with measure-theoretic $P(E)=0$ on infinite sample spaces, plus a lingering misconception about decimal representation ($0.999\dots = 1$ exactly in $\mathbb{R}$).
- **Repair:** Show $X \sim \operatorname{Uniform}[0,1] \implies P(X = 0.5) = 0$ despite being possible; briefly note $0.999\dots = 1$ (no gap in $\mathbb{R}$).
- **Next check:** Later Probability / Measure rotation.

### **<span style="color: #CE93D8;">abc Conjecture</span>** *(1985, Oesterlé–Masser)*

- **Evidence:** On Session 7 Set 2 Item 4 (2026-12-21), computed $2 \cdot 3^2 \cdot 5^3 = 2250$ instead of $\operatorname{rad} = 30$ (missed inline definition "distinct prime factors") and skipped Part (a) (`gap pass`).
- **Diagnosis:** Skipped the `coprime` + `quantitative bound` + $\forall \varepsilon > 0, \exists K(\varepsilon)$ comparison and missed stripping exponents in $\operatorname{rad}(n)$.
- **Repair:** Highlight `distinct` = drop exponents ($\operatorname{rad}(2 \cdot 3^2 \cdot 5^3) = 2 \cdot 3 \cdot 5 = 30$) and contrast popular claim vs. standard inequality.
- **Next check:** Later Number Theory rotation (compute $\operatorname{rad}$ and verify coprimality condition).

### **<span style="color: #64B5F6;">Sheaf & Gluing Axiom</span>** *(1945–1955, Leray / Serre)*

- **Evidence:** Skipped Session 7 Set 3 Item 2 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to sheaf gluing; missed the overlap-agreement hypothesis $s_1|_{U_1 \cap U_2} = s_2|_{U_1 \cap U_2}$.
- **Repair:** Show two constant functions $s_1 = 0$ on $U_1$ and $s_2 = 1$ on $U_2$ disagreeing on $U_1 \cap U_2 \neq \emptyset$.
- **Next check:** Later Algebraic Geometry rotation (check overlap agreement).

### **<span style="color: #CE93D8;">Lie Algebra & Lie Bracket</span>** *(c. 1870s, Sophus Lie)*

- **Evidence:** Skipped Session 7 Set 3 Item 3 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to alternating / Jacobi axioms and the matrix commutator $[A, B] = AB - BA$.
- **Repair:** Contrast $I \cdot I = I \neq 0$ (fails alternating) vs. $[I, I] = II - II = 0$.
- **Next check:** Later Algebra / Geometry rotation.

### **<span style="color: #64B5F6;">Sobolev Space & Weak Derivative</span>** *(1936, Sobolev)*

- **Evidence:** Skipped Session 7 Set 3 Item 4 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to integration-by-parts weak derivatives ignoring isolated corners/measure-zero points.
- **Repair:** Show $g(x) = \operatorname{sgn}(x)$ ($-1$ for $x<0$, $+1$ for $x>0$) works inside the integral for $f(x) = |x|$.
- **Next check:** Later PDE / Functional Analysis rotation.

### **<span style="color: #CE93D8;">Faltings' Theorem (Mordell Conjecture)</span>** *(1922 / 1983)*

- **Evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 1 (2026-12-21).
- **Diagnosis:** Unfamiliar with the distinction between **existence/finiteness** proofs and **effective/constructive** algorithms.
- **Repair:** Contrast "finitely many exist" vs. "algorithm gives explicit height bound/list" (`effective Mordell`).
- **Next check:** Later Arithmetic Geometry rotation.

### **<span style="color: #CE93D8;">Continuum Hypothesis (CH)</span>** & **<span style="color: #FFB74D;">ZFC Independence</span>** *(1940 / 1963)*

- **Evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 2 (2026-12-21).
- **Diagnosis:** Unfamiliar with independence from a fixed axiom system vs. absolute truth/unknowability.
- **Repair:** Analogy: the Parallel Postulate is independent of Euclid's first 4 axioms (both Euclidean and non-Euclidean geometries are consistent models).
- **Next check:** Later Foundations rotation.

### **<span style="color: #CE93D8;">Abel–Ruffini Theorem</span>** *(1824)*

- **Evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 3 (2026-12-21).
- **Diagnosis:** Missed the quantifier jump from "the **general** quintic has no formula in radicals" to "**no** specific quintic can be solved by radicals" (counterexample: $x^5 - 1 = 0$ or $x^5 = 2$).
- **Repair:** Highlight `general` (universal formula for all coefficients) vs. `specific` solvable instances ($x^5 = 2 \implies x = \sqrt[5]{2}$).
- **Next check:** Later Algebra / Galois Theory rotation.

### **<span style="color: #CE93D8;">Brachistochrone</span>** *(1696, Johann Bernoulli)*

- **Evidence:** `gap pass` (`全不行`) on Session 7 Set 4 Item 4 (2026-12-21).
- **Diagnosis:** Confused shortest **distance** (straight line) with shortest **time** under gravity (**cycloid** dips steeply early to build speed).
- **Repair:** Contrast steep early drop (higher average speed) vs. constant gentle slope on a straight line; name the **cycloid**.
- **Next check:** Later Calculus of Variations rotation.

### **<span style="color: #CE93D8;">Dedekind Zeta Function</span>** & **ERH**

- **Evidence:** Skipped Session 7 Set 5 Item 1 (`gap pass`, 2026-12-21).
- **Diagnosis:** Did not catch the missing $L(s, \chi)$ factor in $\zeta_K(s) = \zeta(s) L(s, \chi)$ (Step 3 jumps from zeros of $\zeta(s)$ to zeros of the product).
- **Repair:** Show $AB = 0 \implies A = 0 \lor B = 0$: knowing only $A$'s zeros says nothing about $B$'s zeros.
- **Next check:** Later Analytic Number Theory rotation.

### **<span style="color: #CE93D8;">Angle Trisection</span>** *(1837, Wantzel)*

- **Evidence:** Skipped Session 7 Set 5 Item 2 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to the two exact constraints ("general angle" + "unmarked straightedge and compass only") and constructible counterexamples ($90^\circ \to 30^\circ$).
- **Repair:** Contrast popular myth vs. Wantzel's exact wording + $90^\circ$ / $180^\circ$ constructible examples.
- **Next check:** Later Field / Galois Theory rotation.

### **<span style="color: #64B5F6;">Euclidean Lattice</span>** *(1896, Minkowski)*

- **Evidence:** Skipped Session 7 Set 5 Item 3 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to discrete integer span ($z_i \in \mathbb{Z}$) vs. continuous real span ($z_i \in \mathbb{R}$, giving the whole space $\mathbb{R}^n$).
- **Repair:** Contrast discrete grid of points ($\mathbb{Z}^2$) vs. entire continuous plane ($\mathbb{R}^2$).
- **Next check:** Later Geometry of Numbers rotation.

### **<span style="color: #CE93D8;">Four Color Theorem</span>** *(1852 / 1976 / 2005)*

- **Evidence:** Skipped Session 7 Set 6 Item 1 (`gap pass`, 2026-12-21).
- **Diagnosis:** Unfamiliar with the exact graph-theoretic hypotheses (`loopless` + `planar`).
- **Repair:** Contrast self-loop (vertex touches itself $\implies$ uncolorable) and $K_5$ (non-planar, requires $5$ colors) vs. loopless planar graphs.
- **Next check:** Later Graph Theory rotation.

### **<span style="color: #CE93D8;">Constructible Numbers</span>** & **<span style="color: #CE93D8;">Angle Trisection (Degree Test)</span>** *(1837)*

- **Evidence:** Skipped Session 7 Set 6 Item 3 (`gap pass`, 2026-12-21); note connected to regular 7-gon vs. 17-gon on Item 4.
- **Diagnosis:** Needs practice checking degree-$3$ vs. power-of-$2$ criterion ($2^k$, not merely "algebraic").
- **Repair:** Link directly to user's own 7-gon ($\varphi(7)=6=2\cdot 3$, fails) vs. 17-gon ($\varphi(17)=16=2^4$, succeeds) intuition.
- **Next check:** Later Field / Galois Theory rotation.

### **<span style="color: #CE93D8;">Dehn Invariant</span>** *(Hilbert's 3rd Problem, 1900)*

- **Evidence:** Skipped Session 7 Set 7 Item 2 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to 3D scissors-congruence requiring **both** equal volume **AND** equal Dehn invariant.
- **Repair:** Contrast 2D (equal area $\iff$ scissors-congruent) vs. 3D (cube and regular tetrahedron have equal volume but different Dehn invariants).
- **Next check:** Later Geometry rotation.

### **<span style="color: #CE93D8;">Hilbert's 5th Problem</span>** *(Gleason–Montgomery–Zippin, 1952)*

- **Evidence:** Skipped Session 7 Set 7 Item 3 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to topological group + locally Euclidean hypotheses automatically yielding a unique smooth (Lie group) structure.
- **Repair:** Break into 2 hypotheses (topological group + locally Euclidean) $\implies$ 1 conclusion (smooth/differentiable layer gained automatically).
- **Next check:** Later Lie Theory rotation.

### **<span style="color: #CE93D8;">Doubling the Cube</span>** *(Delian Problem, 1837)*

- **Evidence:** On Session 7 Set 8 Item 1 (`greek02_doubling_cube`, `gap pass`, 2026-12-21), answered `1是y的（2弄个3维线2然后边就是3sqrt2）` — imagined 3D construction instead of 2D unmarked straightedge-and-compass degree-$2^k$ restriction.
- **Diagnosis:** Did not lock in that classical straightedge-and-compass is strictly 2D Euclidean, generating only field extensions of degree $2^k$ ($\deg(\sqrt[3]{2}) = 3 \neq 2^k$).
- **Repair:** Same degree test as angle trisection ($\cos 20^\circ$) and regular 7-gon ($\varphi(7)=6$).
- **Next check:** Later Field / Galois Theory rotation.

### **<span style="color: #CE93D8;">MRDP Theorem</span>** *(1970; resolved Hilbert's 10th Problem, 1900)*

- **Evidence:** Skipped math attempt on Session 7 Set 8 Item 3 (`gap pass`, 2026-12-21); noted canonical theorem (**MRDP**) should lead instead of the historical problem label.
- **Diagnosis:** First exposure to undecidability of general Diophantine equations over $\mathbb{Z}$ (vs. decidability over $\mathbb{R}$, **Tarski–Seidenberg Theorem** *(1948)*).
- **Repair:** Contrast "no single general algorithm for all polynomials over $\mathbb{Z}$" vs. individual solvable cases ($1^2 + 2^2 = 5$) and decidability over $\mathbb{R}$.
- **Next check:** Later Logic / Number Theory rotation.

### **<span style="color: #CE93D8;">Hasse–Minkowski Theorem</span>** *(1921)*

- **Evidence:** Skipped Session 7 Set 8 Item 4 (`gap pass`, 2026-12-21).
- **Diagnosis:** First exposure to the local–global `iff` principle for quadratic forms over $\mathbb{Q}$.
- **Repair:** Show contrapositive use: failing in $\mathbb{R}$ ($x^2+y^2=0$ has only $(0,0)$) immediately rules out nontrivial solutions in $\mathbb{Q}$.
- **Next check:** Later Number Theory / Algebra rotation.

### **<span style="color: #64B5F6;">Taxicab ($L^1$) Metric</span>** & **Non-Unique Shortest Paths**

- **Evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 1 (`hp04_straight_line_geometries`, 2026-12-21).
- **Diagnosis:** Did not plug coordinates into $d_1 = |x_1-x_2|+|y_1-y_2|$ to compare $d_1(A,C)=4$ vs. $d_1(A,B)+d_1(B,C)=2+2=4$.
- **Repair:** Contrast Manhattan grid walking (many equal-length paths) vs. Euclidean straight line (unique shortest path).
- **Next check:** Later Metric Geometry rotation.

### **<span style="color: #CE93D8;">Goldbach's Conjecture</span>** & **<span style="color: #CE93D8;">Twin Prime Conjecture</span>** *(quantifiers)*

- **Evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 2 (`hp08_prime_number_problems`, 2026-12-21).
- **Diagnosis:** Needs practice reading canonical prose sentences into quantifier prefixes (`∀ even n > 2, ∃ p, q` vs. `∀ N, ∃ p > N`).
- **Repair:** Side-by-side prose → quantifier mapping table.
- **Next check:** Later Number Theory / Logic rotation.

### **<span style="color: #CE93D8;">Kolmogorov–Arnold Representation Theorem</span>** *(1957)*

- **Evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 3 (`hp13_seventh_degree_functions`, 2026-12-21).
- **Diagnosis:** First exposure to the theorem statement; just needed to extract two words directly from the quoted text (`continuous`, `one variable`).
- **Repair:** Practice locating exact hypothesis/regularity keywords directly inside a theorem statement.
- **Next check:** Later Analysis rotation.

### **<span style="color: #CE93D8;">Nagata's Counterexample</span>** *(1959)*

- **Evidence:** `gap pass` (`全看不懂`) on Session 7 Set 9 Item 4 (`hp14_invariant_ring_finiteness`, 2026-12-21).
- **Diagnosis:** First exposure to invariant rings; missed that $\exists$ counterexample directly refutes a $\forall$ statement ($\neg\forall x, P(x) \equiv \exists x, \neg P(x)$).
- **Repair:** Highlight the universal-vs-existential refutation pattern independent of ring theory details.
- **Next check:** Later Invariant Theory / Logic rotation.

### **<span style="color: #81C784;">Trigonometry & Identities</span>** *(unit circle, half-angle, algebraic manipulation)*

- **Evidence:** On Session 8 Brachistochrone image upload (2026-12-22), explicitly reported insufficient exposure/manipulation with trigonometric identities (`鬼畜的三角函数见过的捏过的也太少`); previously also noted rusty unit-circle values on De Moivre's Theorem (2026-12-20).
- **Diagnosis:** Missing fluent recall and algebraic manipulation of unit-circle values, $\sin^2\theta + \cos^2\theta = 1$, and half-angle identity $1 - \cos\varphi = 2\sin^2(\varphi/2)$.
- **Repair:** One-screen identity sheet anchored on the unit circle + small hand substitutions (no calculator).
- **Next check:** Later Trigonometry / Geometry rotation.

### **<span style="color: #64B5F6;">Snell's Law & Energy Conservation</span>** *(Fermat's Principle, $v = \sqrt{2gy}$)*

- **Evidence:** On Session 8 Brachistochrone image upload (2026-12-22), reported not knowing any of the 3 derivation steps (`我3个都不会`).
- **Diagnosis:** Unfamiliar with optical refraction ($\frac{\sin\theta}{v} = \text{const}$ with $\theta$ from the normal) and gravitational energy conservation ($\frac{1}{2}mv^2 = mgy \implies v = \sqrt{2gy}$).
- **Repair:** Contrast straight path vs. bent ray through two speed layers, then derive $v = \sqrt{2gy}$ from kinetic/potential energy equality.
- **Next check:** Later Mathematical Physics / Calculus of Variations rotation.

### **<span style="color: #CE93D8;">Lindemann–Weierstrass Theorem</span>** *(1882 / 1885)*

- **Evidence:** Reported `clueless` (`gap pass`) on Session 9 Item 1 (`lindemann_weierstrass` `[read]` probe, 2026-12-23).
- **Diagnosis:** First exposure to linear independence over $\overline{\mathbb{Q}}$ and proving transcendence of $\pi$ via contradiction with $e^{i\pi} = -1$.
- **Repair:** Show the corollary ($e^\alpha$ transcendental for nonzero algebraic $\alpha$), $\alpha = 0$ counterexample ($e^0 = 1$), and the 2-line proof for $\pi$.
- **Next check:** Later Transcendental Number Theory rotation.

### **<span style="color: #CE93D8;">Calabi Conjecture / Yau's Theorem</span>** *(1954 / 1977)*

- **Evidence:** Reported `clueless` (`gap pass`) on Session 9 Item 4 (`calabi_yau_conjecture` `[read]` probe, 2026-12-23).
- **Diagnosis:** First exposure to Kähler geometry terminology (`compact`, `Kähler class`, `Ricci form`, `c_1(M)`); blocked by missing prerequisites `manifolds_riemann` and `pde_core`.
- **Repair:** Read-only keyword extraction (existence + uniqueness, $R = 0$ when $c_1(M) = 0$, `compact` excludes $\mathbb{C}^n$) without needing PDE details.
- **Next check:** Later Differential / Complex Geometry rotation (after `manifolds_riemann` and `pde_core`).

### **<span style="color: #CE93D8;">Classification of Finite Simple Groups (CFSG)</span>** *(1983 / 2004)*

- **Evidence:** Reported `clueless` (`gap pass`) on Session 9 Set 2 Item 2 (`cfsg_finite_simple_groups` `[read]` probe, 2026-12-23).
- **Diagnosis:** First exposure to finite simple groups; blocked by `group_subgroup` prerequisite (`normal subgroup`).
- **Repair:** Read-only contrast: `simple` = no nontrivial proper normal subgroup (like prime "atoms"), and $C_4$ fails because $4$ is not prime ($2\mathbb{Z}/4\mathbb{Z}$ is a normal subgroup).
- **Next check:** Later Abstract Algebra rotation (after `group_subgroup`).

### **<span style="color: #CE93D8;">Five Color Theorem</span>** *(1890, Heawood)*

- **Evidence:** Reported terminology overload (`看不懂术语所以语义崩溃`, `gap pass`) on Session 9 Set 2 Item 4 (`five_color_theorem` `[audit]` probe, 2026-12-23).
- **Diagnosis:** Blocked by vocabulary (`simple loopless planar graph`, `deg(v)`, `induction`, `proper k-coloring`) rather than the Kempe-chain argument itself.
- **Repair:** Translate each word into plain visual meaning first (no crossings, no self-loops, adjacent dots get different colors), then show why recoloring $v_1$ to color $3$ might clash with a neighbor of $v_1$ already colored $3$.
- **Next check:** Later Graph Theory rotation (after `graph_primitives` and `euler_characteristic`).

### **<span style="color: #64B5F6;">Homotopy Type Theory (HoTT)</span>** *(2000s, Voevodsky et al.)*

- **Evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 1 (`homotopy_type_theory` `[read]` probe, 2026-12-23).
- **Diagnosis:** First exposure to type-as-space interpretation and Voevodsky's Univalence Axiom.
- **Repair:** Read-only extraction: proof of $a = b$ ↔ **path** from $a$ to $b$; Univalence says $A \simeq B \implies A = B$.
- **Next check:** Later Foundations / Formalization rotation.

### **<span style="color: #64B5F6;">Injectivity Radius</span>** ($\operatorname{inj}$)

- **Evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 2 (`injectivity_radius` `[read]` probe, 2026-12-23).
- **Diagnosis:** First exposure to geodesic collision scale on manifolds ($\mathbb{R}^2$ vs. $S^2$).
- **Repair:** Contrast flat plane rays (never re-collide, $\operatorname{inj} = \infty$) vs. Earth meridians from North Pole meeting at South Pole ($\operatorname{inj} = \pi$ on unit sphere).
- **Next check:** Later Riemannian Geometry rotation.

### **<span style="color: #64B5F6;">Inverse Tangent Problems</span>** *(1638, Debeaune / Descartes)*

- **Evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 3 (`inverse_tangent_problems` `[read]` probe, 2026-12-23).
- **Diagnosis:** Missed connecting slope-to-curve recovery (`inverse`) with solving an ODE (e.g., $y' = 2x \implies y = x^2$).
- **Repair:** Contrast $y = x^2 \to y' = 2x$ (forward / differentiate) vs. $y' = 2x \to y = x^2$ (inverse / ODE).
- **Next check:** Later Differential Equations rotation.

### **<span style="color: #CE93D8;">Heat & Laplace Equations</span>** *(1782 / 1822)*

- **Evidence:** `clueless` (`gap pass`) on Session 9 Set 3 Item 4 (`laplace_heat_bvp` `[read]` probe, 2026-12-23).
- **Diagnosis:** Unfamiliar with PDE time-derivative notation ($v_t = 0$ at steady state) linking Heat ($v_t = \alpha \nabla^2 v$) to Laplace ($\nabla^2 v = 0$).
- **Repair:** Show setting $v_t = 0$ directly cancels the left side (and dividing by $\alpha > 0$ yields $\nabla^2 v = 0$).
- **Next check:** Later PDE rotation.

## Improving

### **<span style="color: #CE93D8;">Gelfond–Schneider Theorem</span>** *(1934)*

- **Evidence:** On Session 7 Set 7 Item 4 (`hp07_transcendence_gelfond_schneider`, 2026-12-21), correctly checked $a=2, b=\sqrt{2}$ and $a \neq 1$ *from the quoted statement*; downgraded from `pass` to `improving` on user's self-audit (`那只是侥幸读题侥幸走了个简单工具用法`).
- **Diagnosis:** Good hypothesis-checking fluency on a quoted statement, but not yet cold recall from memory.
- **Repair:** Queue one cold check stating the hypotheses without quoting the theorem.
- **Next check:** Later Number Theory rotation (cold check).

### **<span style="color: #CE93D8;">Quadratic Reciprocity</span>** *(Gauss, 1801)*

- **Evidence:** On Session 7 Set 8 Item 2 (`hp09_reciprocity_laws`, 2026-12-21), evaluated `-1` and `+1` accurately *from the quoted formula*; downgraded from `pass` to `improving` on user's self-audit.
- **Diagnosis:** Formula substitution works accurately; needs cold check remembering the `p ≡ q ≡ 3 (mod 4) ⟹ -1` rule unaided.
- **Repair:** Queue one cold check without quoting $(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}$.
- **Next check:** Later Algebraic Number Theory rotation (cold check).

### **<span style="color: #CE93D8;">Continuum Hypothesis (CH)</span>** *(Hilbert's 1st Problem — negation)*

- **Evidence:** On Session 7 Set 7 Item 1 (`hp01_continuum_hypothesis`, 2026-12-21), wrote `es，nleqsleqr？` — correctly canceled $\neg\neg\exists S$ to $\exists S$, but relaxed strict `<` to `≤`.
- **Diagnosis:** Quantifier cancellation works; double negation does not flip the inner inequality `<` (which stays strictly `<`).
- **Repair:** $\neg(\neg\exists S,\; |\mathbb{N}| < |S| < |\mathbb{R}|) \equiv \exists S,\; |\mathbb{N}| < |S| < |\mathbb{R}|$.
- **Next check:** Later Set Theory rotation (cold check).

### **<span style="color: #64B5F6;">Fractal / Self-Similarity Dimension</span>** *(1918 / 1975)*

- **Evidence:** On Session 7 Set 6 Item 2 (`fractal_geometry`, 2026-12-21), got $D = 2$ exact for the square ($N=4, s=2$), and guessed `>1?` for the Cantor set ($N=2, s=3$).
- **Diagnosis:** Formula application works; slipped only on comparing $\frac{\log 2}{\log 3}$ to $1$ ($2 < 3 \implies 0 < D < 1$).
- **Repair:** Since $\log$ is strictly increasing, $N < s \implies \frac{\log N}{\log s} < 1$ ($\approx 0.631$).
- **Next check:** Later Geometry / Measure rotation (cold check).

### **<span style="color: #CE93D8;">Squaring the Circle</span>** & **<span style="color: #CE93D8;">Transcendental Numbers</span>** *(1882, Lindemann)*

- **Evidence:** On Session 7 Set 6 Item 4 (`greek03_squaring_circle`, `jit`, 2026-12-21), identified $\sqrt{\pi}$ as unconstructible and asked for the definition of transcendental numbers, why it was historically hard, and its link to the regular 7-gon and 17-gon.
- **Diagnosis:** Good `jit` lookup and cross-topic pattern connection (7-gon vs. 17-gon); needs clear locking of **algebraic vs. transcendental** definition.
- **Repair:** Contrast root of integer polynomial (algebraic) vs. root of none (transcendental: $\pi, e$); link constructible $n$-gons to Fermat primes (**Gauss–Wantzel Theorem**, $17$ vs. $7$).
- **Next check:** Later Field Theory rotation (cold check).

### **<span style="color: #CE93D8;">Euler's Polyhedron Formula</span>** *(1752)*

- **Evidence:** On Session 7 Set 5 Item 4 (`euler_characteristic`, `jit`, 2026-12-21), computed $V - E + F = 0$ by hand for a torus polyhedron and looked up **Euler characteristic** ($\chi = 2 - 2g$).
- **Diagnosis:** Strong hand-check + lookup (`jit` = `improving`, never `resolved`).
- **Repair:** Queue one cold check on genus-$2$ surface ($\chi = 2 - 2(2) = -2$) and why Step 2 violates convexity / genus-$0$.
- **Next check:** Later Graph Theory / Topology rotation (cold check).

### **<span style="color: #64B5F6;">Prime Ideal</span>** *(c. 1846–1871, Kummer / Dedekind)*

- **Evidence:** On Session 7 Set 3 Item 1 (`commutative_ring_ideals`, `jit`, 2026-12-21), looked up the definition and correctly refuted $4\mathbb{Z}$ via $2 \cdot 2 = 4 \in 4\mathbb{Z}$ with $2 \notin 4\mathbb{Z}$.
- **Diagnosis:** Fast lookup + clean counterexample execution (`jit` = exposure / `improving`, never `resolved`).
- **Repair:** Queue one cold unaided check comparing $6\mathbb{Z}$ vs. $5\mathbb{Z}$ (and maximal ideals later).
- **Next check:** Later Abstract Algebra rotation (cold check).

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

### **<span style="color: #CE93D8;">Non-Euclidean Geometry</span>** *(1830s / 1854)*

- **Evidence:** `jit` on Session 9 Item 2 (2026-12-23) — looked up the concept and flagged missing prerequisites (Gaussian curvature $K$, geodesics); requested more introductory non-Euclidean geometry problems.
- **Diagnosis:** Needs concrete surface intuition ($K > 0$ sphere, $K = 0$ plane, $K < 0$ saddle) and triangle angle-sum comparisons before formal axioms.
- **Repair:** Concrete Earth-globe triangle ($90^\circ + 90^\circ + 90^\circ = 270^\circ$) vs. plane ($180^\circ$) vs. saddle ($< 180^\circ$).
- **Next check:** Introductory Non-Euclidean Geometry follow-up (user-requested).

### **<span style="color: #64B5F6;">Quantum Linear Algebra</span>** (**Bra-Ket Notation** $|\psi\rangle$, **<span style="color: #CE93D8;">Born Rule</span>**)

- **Evidence:** `jit` on Session 9 Item 3 (2026-12-23) — looked up the statement; reported unfamiliarity with bra-ket notation (`|ψ⟩`), blocking semantic parsing.
- **Diagnosis:** Notation barrier: ket $|\psi\rangle$ is just a column vector $\begin{pmatrix}\alpha_0\\\alpha_1\end{pmatrix} \in \mathbb{C}^2$, and $|0\rangle, |1\rangle$ are the standard basis vectors $\begin{pmatrix}1\\0\end{pmatrix}, \begin{pmatrix}0\\1\end{pmatrix}$.
- **Repair:** Direct translation table between bra-ket notation and ordinary column/row vectors + dot product.
- **Next check:** Cold check computing $|\alpha_0|^2, |\alpha_1|^2$ from $|\psi\rangle = \frac{3}{5}|0\rangle + \frac{4}{5}i|1\rangle$.

### **<span style="color: #64B5F6;">Cellular Automata</span>** *(Conway's Game of Life, 1970)*

- **Evidence:** `jit` on Session 9 Set 2 Item 1 (2026-12-23) — correctly identified `deterministic` and `local`, quoted Turing-completeness definition while noting `无法理解`.
- **Diagnosis:** Definition reading works; intuition for how simple local rules encode logic gates / universal computation is still forming.
- **Repair:** Concrete analogy: gliders act like wires/signals, collisions act like logic gates (`AND`/`OR`/`NOT`), and chaining logic gates builds a computer.
- **Next check:** Later Computability rotation (which keyword breaks when a rule reads the global grid).

### **<span style="color: #64B5F6;">Finite Fields</span>** *($\mathbb{F}_p, \mathbb{F}_q$)*

- **Evidence:** On Session 9 Set 2 Item 3 (2026-12-23), wrote $2 \cdot 3 = 6 \equiv 1 \pmod 5$ (correctly solving part (b) under label `3a`); reported remaining parts rusty (`其他不熟练`).
- **Diagnosis:** Modular inverse check works; needs practice distinguishing **zero divisors** in composite $\mathbb{Z}/6\mathbb{Z}$ ($2 \cdot 3 \equiv 0 \pmod 6$) vs. wrap-around (`characteristic` $p$: adding $1$ $p$ times returns $0$).
- **Repair:** Side-by-side table of $2 \cdot 3$ in $\mathbb{Z}/6\mathbb{Z}$ ($= 0$, breaks field) vs. $\mathbb{Z}/5\mathbb{Z}$ ($= 1$, inverse exists).
- **Next check:** Later Algebra / Number Theory rotation.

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
