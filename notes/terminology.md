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

