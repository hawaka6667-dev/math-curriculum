# Mathematical Terminology

Add terms only when they appear in training. Prefer contextual meanings and examples over a large raw glossary.

## Alignment rules

- Use the name and definition a standard reference uses (textbook, Encyclopedia of Mathematics, Wikipedia/nLab article title). Do not coin names.
- If a non-standard word or personal shorthand shows up, add one row to *User shorthand → standard term* below and use only the standard term from then on.
- If the term has a well-known popular misuse, put it in `pitfall` on the matching node in `training/gap-graph.json` so a probe can correct it.

## User shorthand → standard term

| Shorthand | Standard term | Note |
| --- | --- | --- |
| `re` / `re:` | *(workflow word, not mathematics)* | user retrospective after an attempt |

## Terms

| English term | 中文 | Context |
| --- | --- | --- |
| absolute value | 绝对值 | distance from zero |
| hypothesis | 假设 | condition given at the start of an argument |
| conclusion | 结论 | statement an argument aims to establish |
| counterexample | 反例 | an example showing a general statement is false |
| solution set | 解集 | all values satisfying a condition |
| parity | 奇偶性 | whether an integer is even or odd |
| binomial square | 完全平方 | $(a + b)^2 = a^2 + 2ab + b^2$ |
| reciprocal | 倒数 | $\frac{1}{x}$ for nonzero $x$, with $x \cdot \frac{1}{x} = 1$ |
| complementary area | 补形面积法 | subtracting surrounding triangles from an enclosing rectangle |
| invariant | 不变量 | a property unchanged after every move (e.g., sum parity) |
| Vieta's formulas | 韦达定理 | relating polynomial roots to coefficients: $r+s=-b/a,\; rs=c/a$ |
| congruence modulo $m$ | 模 $m$ 同余 | $a \equiv b \pmod m$: $a$ and $b$ have the same remainder when divided by $m$ |
| universal quantifier ($\forall$) | 全称量词 | "for all / for every" |
| existential quantifier ($\exists$) | 存在量词 | "there exists at least one" |
| injective | 单射 | no collisions: distinct inputs map to distinct outputs ($f(a)=f(b) \implies a=b$) |
| surjective | 满射 | onto: every element in the codomain is hit at least once |
| bijective | 双射 | both injective and surjective (exact 1-to-1 pairing) |
| Pigeonhole Principle | 抽屉原理 | $n+1$ items in $n$ boxes $\implies$ at least one box holds $\ge 2$ items |
| radix / base $b$ | $b$ 进制 | positional representation $N = \sum c_k b^k$, where $c_0 \equiv N \pmod b$ |
| Fermat's Little Theorem | 费马小定理 | for prime $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$ |
| singular matrix | 奇异矩阵 / 不可逆矩阵 | a square matrix with $\det(A) = 0$ (no inverse $A^{-1}$ exists) |
| topological space | 拓扑空间 | a set $X$ plus open subsets $\mathcal{T}$ closed under unions and finite intersections |
| subgroup | 子群 | a subset $H \subseteq G$ that is itself a group under $G$'s operation |
| inverse element ($a^{-1}$) | 逆元 | the element undoing $a$ under the group operation ($a \cdot a^{-1} = e$; e.g., $-a$ under $+$) |
| Lipschitz continuous | 利普希茨连续 | $|f(y_1) - f(y_2)| \le L |y_1 - y_2|$ (bounded difference quotient; prevents ODE branching) |
| Nash Equilibrium (NE) | 纳什均衡 | strategy profile where no player can gain by unilaterally deviating |
| Pareto efficient | 帕累托最优 | outcome where no player can improve without making another worse off |
| prime ideal | 素理想 | proper ideal $P \subsetneq R$ where $ab \in P \implies a \in P$ or $b \in P$ |
| Euler characteristic ($\chi$) | 欧拉示性数 | topological invariant $\chi = V - E + F = 2 - 2g$ ($g$ = genus / holes; sphere $=2$, torus $=0$) |
| transcendental number | 超越数 | a number that is not a root of any nonzero polynomial with integer coefficients (e.g., $\pi, e, 2^{\sqrt{2}}$) |
| Fermat prime | 费马素数 | prime of the form $F_m = 2^{2^m} + 1$ (e.g., $3, 5, 17, 257, 65537$) |
| Gauss–Wantzel Theorem *(1796 / 1837)* | 高斯-旺策尔定理 | a regular $n$-gon is constructible by unmarked straightedge and compass iff the odd prime factors of $n$ are distinct Fermat primes ($17$ yes, $7$ no) |
| inverse tangent problems *(1638)* | 反切线问题 | Debeaune to Descartes: given a property of a curve's tangent, find the curve (pre-calculus origin of differential equations) |
| fluxion *(1671 / pub. 1736)* | 流数 | Newton's term for derivative ($\dot{x}$), solved systematically via infinite series in *Method of Fluxions* |
| Schanuel's conjecture *(1960s)* | 沙努尔猜想 | if $z_1,\dots,z_n \in \mathbb{C}$ are linearly independent over $\mathbb{Q}$, then $\operatorname{tr.deg}_{\mathbb{Q}}\mathbb{Q}(z_1,\dots,z_n, e^{z_1},\dots,e^{z_n}) \ge n$ (unproved; would imply Lindemann–Weierstrass and algebraic independence of $e$ and $\pi$) |
| Lindemann–Weierstrass Theorem *(1873 / 1882 / 1885)* | 林德曼-魏尔斯特拉斯定理 | if $\alpha_1,\dots,\alpha_n$ are algebraic and linearly independent over $\mathbb{Q}$, then $e^{\alpha_1},\dots,e^{\alpha_n}$ are algebraically independent over $\mathbb{Q}$ (1873 Hermite: $e$ transcendental; 1882 Lindemann: $\pi$ transcendental via $e^{i\pi}=-1$) |
| Euler–Mascheroni constant ($\gamma$) | 欧拉-马歇罗尼常数 | $\gamma = \lim_{n\to\infty}(H_n - \ln n) \approx 0.577215$; irrationality still open |
| Catalan's constant ($G$) | 卡塔兰常数 | $G = \sum_{n\ge 0} \frac{(-1)^n}{(2n+1)^2} \approx 0.915965$; irrationality still open |
| Gamma function ($\Gamma(s)$) | 伽马函数 | $\Gamma(s) = \int_0^\infty e^{-t} t^{s-1}\,dt$ ($\Gamma(n)=(n-1)!$ for positive integers); irrationality of $\Gamma(1/5)$ still open |
| paraconsistent logic | 次协调逻辑 | non-classical logic that rejects the principle of explosion ($P \land \neg P \vdash Q$), so a contradiction does not trivialize the entire theory |
| principle of explosion (*ex falso quodlibet*) | 爆炸原理 | classical logic rule: from a contradiction ($P$ and $\neg P$), any statement $Q$ follows |
| injectivity radius ($\operatorname{inj}$) | 单射半径 | in a Riemannian manifold, the largest radius $r$ such that the exponential map $\exp_p$ is a diffeomorphism on the open ball $B(0, r)$ in $T_p M$ (measures the scale before geodesics fold back / close up) |
| Five Color Theorem *(1890, Heawood)* | 五色定理 | every loopless planar graph is $5$-vertex-colorable; short elementary proof using Euler's formula (every planar graph has a vertex of degree $\le 5$) + Kempe chains |
| Calabi Conjecture / Calabi–Yau manifold *(1954 / 1977, Yau)* | 卡拉比猜想 / 卡拉比-丘流形 | on a compact Kähler manifold, any prescribed Ricci curvature form in the first Chern class $c_1(M)$ is realized by a unique Kähler metric in each Kähler class (proved via nonlinear complex Monge–Ampère PDE); when $c_1(M)=0$, gives Ricci-flat **Calabi–Yau manifolds** |
| additive basis (of order $h$) | 加法基 | a subset $A \subseteq \mathbb{N}$ such that every sufficiently large integer can be written as a sum of at most $h$ elements from $A$ (e.g., **Erdős Problem #339**, *proved*) |
| Nesterov Accelerated Gradient (NAG) *(1983)* | 涅斯捷罗夫加速梯度法 | first-order convex optimization method adding look-ahead momentum; improves convergence on $L$-smooth convex functions from $O(1/k)$ (gradient descent) to the optimal $O(1/k^2)$ |
| Classification of Finite Simple Groups (CFSG) *(1983 / 2004)* | 有限单群分类定理 | every finite simple group belongs to 18 infinite families ($C_p$, $A_n$ for $n \ge 5$, groups of Lie type) or is one of 26 sporadic simple groups (largest: the **Monster group** $M$) |
| simple group | 单群 | a nontrivial group whose only normal subgroups are $\{e\}$ and itself (multiplicative "atoms" of finite groups via Jordan–Hölder) |
| divide ($a \div b$) | 整除 / 除 | split $a$ into equal groups of size $b$: $a = qb + r$ with $0 \le r < b$ |
| quotient ($q$) | 商 | the integer number of full groups of size $b$ contained in $a$ (e.g., $13 = \mathbf{3}\cdot 4 + 1$) |
| remainder ($r$) | 余数 | the leftover integer $r$ ($0 \le r < b$) after dividing $a$ by $b$ (e.g., $13 \div 4$ leaves remainder $1$) |
| Isoperimetric Inequality | 等周不等式 | among all simple closed planar curves of perimeter $L$, the enclosed area satisfies $4\pi A \le L^2$, with equality iff the curve is a circle |
| numerator / denominator | 分子 / 分母 | in a fraction $\frac{a}{b}$, $a$ is the **numerator** (top) and $b$ is the **denominator** (bottom) |
| `#S` / `\|S\|` (cardinality) | 计数 / 集合元素个数 | the number of occurrences or elements in $S$ (e.g., `#Heads` = count of Heads) |
| three-valued logic | 三值逻辑 | non-classical logic with three truth values (`true`, `false`, `unknown`), e.g., SQL `NULL` comparisons |
| taxicab geometry ($L^1$ metric) | 出租车几何 | planar geometry with distance $d_1 = \|\Delta x\| + \|\Delta y\|$; unit circles are diamonds and $C/d = 4$ |
| $p$-adic numbers ($\mathbb{Q}_p$) | $p$ 进数 | completion of $\mathbb{Q}$ under the $p$-adic norm where high powers of prime $p$ are "small" (e.g., $1+2+4+8+\cdots = -1$ in $\mathbb{Q}_2$) |
| finite field ($\mathbb{F}_p$, $\mathbb{F}_q$) | 有限域 | field with finitely many elements supporting $+,-,\times,\div$ (e.g., integers mod a prime $p$) |
| linear logic | 线性逻辑 | substructural logic treating propositions as resources that cannot be freely duplicated or discarded |
| quantum logic | 量子逻辑 | logic of quantum measurements where the distributive law $A \land (B \lor C) = (A \land B) \lor (A \land C)$ fails |
| non-well-founded set theory | 非良基集合论 | set theory replacing the axiom of foundation with AFA so self-containing sets like $x = \{x\}$ exist |
| surreal / hyperreal numbers | 超实数 | ordered field extensions of $\mathbb{R}$ containing genuine infinitesimals $0 < \varepsilon < 1/n$ for all $n$ |
| smooth infinitesimal analysis | 光滑无穷小分析 | synthetic differential geometry with nilsquare infinitesimals ($\varepsilon^2 = 0, \varepsilon \neq 0$), consistent under intuitionistic logic |
| tropical arithmetic (min-plus semiring) | 热带算术 | arithmetic redefining $a \oplus b = \min(a,b)$ and $a \otimes b = a+b$, turning shortest paths into matrix multiplication |
| octonions ($\mathbb{O}$) | 八元数 | 8-dimensional normed division algebra over $\mathbb{R}$ where multiplication is non-commutative and non-associative |
| homotopy type theory (HoTT) | 同伦类型论 | foundational system interpreting identity types $a = b$ as paths/homotopies between points in a space |
| cellular automaton | 元胞自动机 | discrete grid system evolving by local update rules (e.g., Conway's Game of Life, which is Turing-complete) |
| Gaussian curvature ($K$) | 高斯曲率 | intrinsic measure of how a surface bends: $K > 0$ (sphere, bulges outward), $K = 0$ (flat plane), $K < 0$ (saddle, bends opposite ways) |
| geodesic | 测地线 | shortest / locally straightest curve on a surface (straight lines on a plane; great circles like the equator on a sphere) |
| bra-ket notation (Dirac notation) | 狄拉克符号 | quantum-mechanics vector notation: **ket** $\|v\rangle$ is a column vector, **bra** $\langle u\|$ is its conjugate transpose (row vector), and **bra-ket** $\langle u\|v\rangle$ is their inner product |
| Born rule *(1926)* | 玻恩定则 | for a unit state vector $\|\psi\rangle = \sum \alpha_i \|i\rangle$, projective measurement yields outcome $i$ with probability $\|\alpha_i\|^2$ |
| Ricci-flat | 里奇平坦 | a metric whose Ricci curvature form vanishes ($R = 0$); e.g., a Calabi–Yau manifold |
| zero divisor | 零因子 | a nonzero element $a$ such that $ab = 0$ for some nonzero $b$ (e.g., $2 \cdot 3 \equiv 0 \pmod 6$); prevents a ring from being a field |
| Kempe chain | 肯普链 | a maximal connected component of vertices colored with only two alternating colors (e.g., colors $1$ and $3$); swapping the two colors along the whole chain preserves a valid coloring |
| Turing-complete | 图灵完备 | able to simulate any Turing machine (hence compute any computable function) given enough memory/time |
| conic sections *(c. 200 BCE, Apollonius)* | 圆锥曲线 | degree-$2$ plane curves sliced from a double cone: **circle** ($e=0$), **ellipse** ($0<e<1$), **parabola** ($e=1$), **hyperbola** ($e>1$) |
| eccentricity ($e$) | 离心率 | ratio $e = \operatorname{dist}(P, F) / \operatorname{dist}(P, \ell)$ classifying conic sections ($e = c/a$ for ellipse and hyperbola) |
| hyperbola | 双曲线 | conic section $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with $e > 1$ (note spelling: **hyperbola**, distinct from *hyperbole* = rhetorical exaggeration) |
| elliptic curve | 椭圆曲线 | smooth degree-$3$ cubic $y^2 = x^3 + ax + b$ plus point at infinity $\mathcal{O}$ with chord-and-tangent group law (not an ellipse) |
| elliptic function | 椭圆函数 | doubly periodic meromorphic function on $\mathbb{C}$, inverting elliptic integrals (e.g., Weierstrass $\wp$) |
| rectification (arc length) | 曲线求长 | finding the exact length of a curve: $L = \int_a^b \sqrt{1 + (y')^2}\,dx$; van Heuraet (1659) reduced arc length to the area under the auxiliary curve $z = \sqrt{1 + (y')^2}$ |
| semicubical parabola | 半立方抛物线 | algebraic curve $y^2 = ax^3$ (cusp at the origin); first algebraic curve rectified in closed form (Neile 1657 / van Heuraet 1659) |
| Tarski's elementary geometry *(1948 / 1959)* | 塔斯基初等几何 | first-order axiomatization of Euclidean geometry using only **points**, **betweenness** $B(x,y,z)$, and **congruence** $xy \equiv zw$; **consistent, complete, and decidable** |
| betweenness relation $B(x, y, z)$ | 介于关系 | ternary primitive relation meaning point $y$ lies on the line segment between $x$ and $z$ (inclusive) |
| decidable theory | 可判定理论 | a formal theory with an algorithm that determines, for every sentence $\varphi$, whether $\varphi$ is provable or refutable |
| Hamiltonian cycle | 哈密顿回路 | a closed walk visiting every **vertex** exactly once and returning to start (contrast **Eulerian circuit**, which visits every **edge** once) |
| Boltzmann equation *(1872)* | 玻尔兹曼方程 | mesoscopic kinetic PDE $\partial_t f + v \cdot \nabla_x f = Q(f, f)$ describing the evolution of a gas's particle position–velocity distribution $f(t, x, v)$ |
| Navier–Stokes equations *(1822–1845)* | 纳维-斯托克斯方程 | macroscopic fluid PDE $\partial_t u + (u \cdot \nabla)u = -\nabla p + \nu \Delta u$ (with $\nabla \cdot u = 0$ when incompressible); global smoothness in 3D is a Millennium Prize Problem |
| Green–Tao Theorem *(2004)* | 格林-陶定理 | the primes contain **arbitrarily long** finite arithmetic progressions ($\forall k \ge 1, \exists a, d > 0$ such that $a, a+d, \dots, a+(k-1)d$ are all prime) |
| primorial ($p\#$) | 素数阶乘 | product of all primes $\le p$ (e.g., $7\# = 2 \cdot 3 \cdot 5 \cdot 7 = 210$); common differences of long prime arithmetic progressions must be divisible by small primorials |
| Ricci flow *(1982, Hamilton)* | 里奇流 | geometric evolution PDE $\frac{\partial g}{\partial t} = -2\operatorname{Ric}(g)$ acting like a heat equation for curvature; used with surgery by Perelman *(2002–2003)* to prove the **Poincaré Conjecture** |
| neckpinch singularity | 颈缩奇点 | finite-time singularity under Ricci flow where a positively curved thin neck (like the red middle rings on a dumbbell) shrinks to radius $0$, handled by **Ricci flow with surgery** |
| modular form | 模形式 | holomorphic function on the upper half-plane (or Poincaré disk) with infinite symmetry under $\operatorname{SL}_2(\mathbb{Z})$ (or congruence subgroups) |
| Frey curve *(1984)* | 弗雷曲线 | hypothetical elliptic curve $y^2 = x(x - a^p)(x + b^p)$ built from a counterexample $a^p + b^p = c^p$ to Fermat's Last Theorem; proved non-modular by **Ribet** *(1986)* |
| Besicovitch set (Kakeya set) | 贝西科维奇集 / 挂谷集 | subset of $\mathbb{R}^n$ containing a unit line segment in **every** direction; can have $n$-dimensional Lebesgue measure $0$ *(Besicovitch, 1919/1928)* |
| Perron tree *(1928)* | 佩龙树 | construction slicing a triangle into thin strips ($2^k$, e.g., $64$) and translating them to overlap heavily, keeping every direction while shrinking total area arbitrarily close to $0$ |
| scheme / $\operatorname{Spec}(\mathbb{Z})$ *(1960, Grothendieck)* | 概形 / 素谱 | geometric space attached to a commutative ring whose points are its **prime ideals**; turns every integer $n \in \mathbb{Z}$ into a "function" evaluated at each prime $p$ via $n \mapsto n \bmod p$ |
| Möbius transformation | 莫比乌斯变换 | fractional linear map $z \mapsto \frac{az+b}{cz+d}$ ($ad - bc \neq 0$); with $a,b,c,d \in \mathbb{Z}$ and $ad-bc=1$, forms the **modular group** $\operatorname{SL}_2(\mathbb{Z})$ acting on the upper half-plane $\mathbb{H}$ |
| Ramanujan's tau function ($\tau(n)$) *(1916)* | 拉马努金 τ 函数 | coefficients of the weight-$12$ cusp form $\Delta(q) = q\prod_{n\ge 1}(1-q^n)^{24} = \sum \tau(n)q^n$; satisfies $\|\tau(p)\| \le 2p^{11/2}$ for all primes $p$ (**Deligne**, *1974*) |
| Noether's Theorem *(1918)* | 诺特定理 | every differentiable (continuous) symmetry of the action $S = \int L(q,\dot{q},t)\,dt$ corresponds to a conserved quantity ($\frac{d}{dt}\big(\frac{\partial L}{\partial \dot{q}}\delta q\big) = 0$) |
| Lagrangian / action ($L, S$) | 拉格朗日量 / 作用量 | $L = T - V$ (kinetic minus potential energy) and action $S = \int L\,dt$; physical paths satisfy the **stationary action** condition $\delta S = 0$ |
| Minkowski spacetime *(1908)* | 闵可夫斯基时空 | 4D flat spacetime with indefinite **spacetime interval** $s^2 = (ct)^2 - x^2 - y^2 - z^2$; invariant under **Lorentz transformations** |
| light cone | 光锥 | set of events satisfying $s^2 = 0$ around an event; splits spacetime into **timelike** ($s^2 > 0$, causally connected) and **spacelike** ($s^2 < 0$, unreachable at speed $\le c$) regions |
| Weierstrass function *(1872)* | 魏尔斯特拉斯函数 | $W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x)$ ($0<a<1$, $b$ odd, $ab > 1 + \frac{3\pi}{2}$); classic counterexample that is **everywhere continuous yet nowhere differentiable** |
| Cauchy's Residue Theorem *(1826)* | 柯西留数定理 | $\oint_C f(z)\,dz = 2\pi i \sum_{p \text{ inside } C} \operatorname{Res}_p(f)$; turns complex contour integrals (and many real integrals) into simple algebraic residue lookups |
| residue ($\operatorname{Res}_p f$) | 留数 | coefficient $a_{-1}$ of $(z - p)^{-1}$ in the Laurent series expansion of $f(z)$ around an isolated singularity (pole) $p$ |
| Gibbs phenomenon *(1899)* | 吉布斯现象 | persistent `~9%` overshoot of partial Fourier series sums near a jump discontinuity (e.g., the little horns at the corners of the square wave); does not vanish as $N \to \infty$ |
| wave equation *(1747, d'Alembert)* | 波动方程 | hyperbolic PDE $\partial_t^2 u = c^2 \nabla^2 u$; in 1D its general solution is **d'Alembert's formula** $u(x,t) = f(x - ct) + g(x + ct)$ (right-moving + left-moving waves) |
| Weak Law of Large Numbers (WLLN) *(1713, Bernoulli)* | 弱大数定律 | for i.i.d. trials with mean $\mu$, $\forall \varepsilon > 0,\; P\big(\|\frac{S_n}{n} - \mu\| > \varepsilon\big) \to 0$ (**convergence in probability**; ratio narrows, raw gap $S_n - n\mu$ spreads like $\sqrt{n}$) |













