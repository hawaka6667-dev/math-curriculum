# Hilbert's 23 Problems (1900)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`; do not edit by hand. Each problem is a `reading`-depth node on the landmark tier (umbrella: `hilbert_23_problems`).

*Readiness* = share of a problem's transitive prerequisites currently `pass`/`resolved`. *Next* lists unmet prerequisites whose own prerequisites are all met, i.e. what to learn next on the way there.

## Readiness

| # | Problem | Historical state | Readiness | Next |
| --- | --- | --- | --- | --- |
| 1 | H1 · Continuum Hypothesis (CH) & Well-Ordering of ℝ | independent | 0/3 (0%) | `quantifier_maps` |
| 2 | H2 · Consistency of the Axioms of Arithmetic | partial | 2/9 (22%) | `divisibility_prt`, `mod_m_cycles`, `quantifier_maps` |
| 3 | H3 · Equal-Volume Polyhedra & the Dehn Invariant | solved | 3/5 (60%) | `quantifier_maps` |
| 4 | H4 · Geometries Where the Straight Line Is the Shortest Path | vague | 6/12 (50%) | `calc_power_rule`, `multivar_calc`, `quantifier_maps` |
| 5 | H5 · Lie Groups Without Differentiability Assumptions | solved | 7/15 (47%) | `calc_power_rule`, `multivar_calc`, `quantifier_maps` |
| 6 | H6 · Mathematical Axiomatization of Physics | partial | 6/14 (43%) | `am_gm`, `calc_power_rule`, `expectation_linearity`, `quantifier_maps` |
| 7 | H7 · Irrationality & Transcendence of a^b | solved | 4/9 (44%) | `de_moivre_complex`, `quantifier_maps` |
| 8 | H8 · Prime Number Problems (Riemann Hypothesis, Goldbach, Twin Primes) | open | 6/10 (60%) | `calc_power_rule`, `de_moivre_complex`, `divisibility_prt` |
| 9 | H9 · Most General Law of Reciprocity in Number Fields | partial | 2/8 (25%) | `divisibility_prt`, `quantifier_maps` |
| 10 | H10 · Decidability of Diophantine Equations | solved | 2/7 (29%) | `divisibility_prt`, `mod_m_cycles`, `quantifier_maps` |
| 11 | H11 · Quadratic Forms over Algebraic Number Fields | partial | 3/10 (30%) | `divisibility_prt`, `eigen_spectral`, `quantifier_maps` |
| 12 | H12 · Kronecker's Jugendtraum (Explicit Class Field Theory) | partial | 6/16 (38%) | `calc_power_rule`, `de_moivre_complex`, `divisibility_prt`, `quantifier_maps` |
| 13 | H13 · Solving the Seventh-Degree Equation with Functions of Two Variables | partial | 4/10 (40%) | `quantifier_maps` |
| 14 | H14 · Finite Generation of Rings of Invariants | solved | 2/7 (29%) | `divisibility_prt`, `quantifier_maps` |
| 15 | H15 · Rigorous Foundation of Schubert's Enumerative Calculus | partial | 7/19 (37%) | `calc_power_rule`, `divisibility_prt`, `multivar_calc`, `quantifier_maps` |
| 16 | H16 · Topology of Real Algebraic Curves & Limit Cycles | open | 2/6 (33%) | `calc_power_rule`, `quantifier_maps` |
| 17 | H17 · Expressing Definite Forms as Sums of Squares | solved | 2/6 (33%) | `quantifier_maps` |
| 18 | H18 · Crystallographic Groups, Tilings & Sphere Packing | solved | 3/7 (43%) | `eigen_spectral`, `quantifier_maps` |
| 19 | H19 · Analyticity of Solutions of Regular Variational Problems | solved | 6/17 (35%) | `calc_power_rule`, `eigen_spectral`, `multivar_calc`, `quantifier_maps` |
| 20 | H20 · General Boundary Value Problems | partial | 6/16 (38%) | `calc_power_rule`, `eigen_spectral`, `multivar_calc`, `quantifier_maps` |
| 21 | H21 · Linear Differential Equations with Prescribed Monodromy (Riemann–Hilbert) | solved | 7/15 (47%) | `calc_power_rule`, `de_moivre_complex`, `multivar_calc`, `quantifier_maps` |
| 22 | H22 · Uniformization of Analytic Relations | solved | 7/14 (50%) | `calc_power_rule`, `de_moivre_complex`, `multivar_calc`, `quantifier_maps` |
| 23 | H23 · Further Development of the Calculus of Variations | vague | 4/7 (57%) | `calc_power_rule` |

## Outcomes

- **H1** (1963) — CH is independent of ZFC: it can be neither proved nor refuted from the axioms. *Key names: Gödel (1940), Cohen (1963).*
- **H2** (1936) — No finitary consistency proof inside arithmetic itself; Gentzen proved Con(PA) using transfinite induction up to ε₀. *Key names: Gödel (1931), Gentzen (1936).*
- **H3** (1900) — No: equal volume does not imply scissors-congruence; the Dehn invariant together with volume is a complete invariant (Sydler). *Key names: Dehn (1900), Sydler (1965).*
- **H4** — Too loosely posed to call solved; explored through Hilbert/Finsler geometries and metrics whose geodesics are straight lines. *Key names: Busemann, Pogorelov and others.*
- **H5** (1952) — Yes: every locally Euclidean topological group is a Lie group (the stronger Hilbert–Smith conjecture is still open). *Key names: Gleason, Montgomery–Zippin (1952), Yamabe (1953).*
- **H6** (1933) — Probability was axiomatized by Kolmogorov; axiomatizing physics at large (quantum field theory, statistical mechanics) is open. *Key names: Kolmogorov (1933) for probability.*
- **H7** (1934) — Yes: a^b is transcendental for algebraic a ≠ 0, 1 and irrational algebraic b (Gelfond–Schneider theorem). *Key names: Gelfond, Schneider (1934).*
- **H8** — Open: RH, Goldbach and twin primes remain unsolved; partial results include Chen's 1+2 theorem, ternary Goldbach and bounded prime gaps. *Key names: Chen (1973), Helfgott (2013), Zhang (2013).*
- **H9** (1927) — Artin reciprocity settles the abelian case; the non-abelian case is the Langlands program. *Key names: Artin (1927).*
- **H10** (1970) — No: no algorithm decides solvability of all Diophantine equations (MRDP theorem). *Key names: Davis, Putnam, Robinson, Matiyasevich (1970).*
- **H11** (1924) — Quadratic forms over number fields are classified by the Hasse–Minkowski local–global principle; largely solved, with integral versions developed later. *Key names: Hasse (1924), Siegel.*
- **H12** — Solved for imaginary quadratic fields via complex multiplication; the general case for other number fields is open. *Key names: Kronecker, Weber, Takagi.*
- **H13** (1957) — The continuous version of Hilbert's conjecture is false (every continuous multivariable function composes from one-variable functions and addition); the algebraic/analytic variants are open. *Key names: Kolmogorov, Arnold (1957).*
- **H14** (1959) — No: the ring of invariants of a group action need not be finitely generated (Nagata's counterexample). *Key names: Nagata (1959).*
- **H15** — Foundations made rigorous through intersection theory; the original enumerative questions are only partly settled. *Key names: van der Waerden, Kleiman, Fulton.*
- **H16** — Open: the maximum number of limit cycles of planar polynomial vector fields (H(n)) is unknown, even for n = 2; finiteness per field is known. *Key names: Harnack (1876), Ilyashenko, Écalle (1991).*
- **H17** (1927) — Yes: a positive semidefinite rational function is a sum of squares of rational functions. *Key names: Artin (1927).*
- **H18** (1998) — Crystallographic groups are finite in number per dimension; anisohedral tiles exist; the Kepler conjecture is proved (formal Flyspeck verification in HOL Light and Isabelle, 2014). *Key names: Bieberbach (1910), Reinhardt (1928), Hales (1998).*
- **H19** (1957) — Yes: solutions of regular variational problems are analytic. *Key names: De Giorgi (1957), Nash (1958).*
- **H20** — Existence theory largely settled through weak solutions in Sobolev spaces; regularity questions continue. *Key names: Direct methods, Sobolev spaces (20th century).*
- **H21** (1989) — Not in general: Bolibruch found a counterexample; the answer is positive for large classes (e.g. irreducible monodromy). *Key names: Plemelj (1908), Bolibruch (1989).*
- **H22** (1907) — Yes: uniformization by single-valued analytic functions (uniformization theorem). *Key names: Poincaré, Koebe (1907).*
- **H23** — A programmatic call to extend the method; there is no single problem to solve. *Key names: Weierstrass, Hilbert, Tonelli, De Giorgi and others.*

## Historical state legend

- `solved` — settled under the standard reading of the problem (the answer may be negative).
- `independent` — shown to be neither provable nor refutable from the standard axioms.
- `partial` — a major case is settled; the general problem is not.
- `open` — unsolved.
- `vague` — too loosely posed, or programmatic, to call solved.
