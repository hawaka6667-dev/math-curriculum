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













