# Hilbert's 23 Problems (1900)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`; do not edit by hand. Each problem is a `reading`-depth node placed by its real prerequisites (the number is historical metadata only; umbrella: `hilbert_23_problems`).

*Readiness* = share of a problem's transitive prerequisites currently `pass`/`resolved`. *Next* lists unmet prerequisites whose own prerequisites are all met, i.e. what to learn next on the way there.

## Readiness

| # | Problem | Historical state | Readiness | Next |
| --- | --- | --- | --- | --- |
| 1 | Continuum Hypothesis (CH) & Well-Ordering of ℝ | independent | 2/3 (67%) | `zfc_set_theory` |
| 2 | Consistency of the Axioms of Arithmetic | partial | 6/9 (67%) | `diagonalization`, `zfc_set_theory` |
| 3 | Equal-Volume Polyhedra & the Dehn Invariant | solved | 4/5 (80%) | `group_subgroup` |
| 4 | Geometries Where the Straight Line Is the Shortest Path | vague | 9/12 (75%) | `topological_space` |
| 5 | Lie Groups Without Differentiability Assumptions | solved | 10/15 (67%) | `group_subgroup`, `topological_space` |
| 6 | Mathematical Axiomatization of Physics | partial | 10/14 (71%) | `expectation_linearity`, `ode_uniqueness` |
| 7 | Irrationality & Transcendence of a^b | solved | 5/9 (56%) | `de_moivre_complex`, `group_subgroup` |
| 8 | Prime Number Problems (Riemann Hypothesis, Goldbach, Twin Primes) | open | 8/10 (80%) | `de_moivre_complex` |
| 9 | Most General Law of Reciprocity in Number Fields | partial | 4/8 (50%) | `group_subgroup` |
| 10 | Decidability of Diophantine Equations | solved | 6/7 (86%) | `diagonalization` |
| 11 | Quadratic Forms over Algebraic Number Fields | partial | 5/10 (50%) | `eigen_spectral`, `group_subgroup` |
| 12 | Kronecker's Jugendtraum (Explicit Class Field Theory) | partial | 9/16 (56%) | `de_moivre_complex`, `group_subgroup` |
| 13 | Solving the Seventh-Degree Equation with Functions of Two Variables | partial | 5/10 (50%) | `group_subgroup`, `topological_space` |
| 14 | Finite Generation of Rings of Invariants | solved | 4/7 (57%) | `group_subgroup` |
| 15 | Rigorous Foundation of Schubert's Enumerative Calculus | partial | 11/19 (58%) | `group_subgroup`, `topological_space` |
| 16 | Topology of Real Algebraic Curves & Limit Cycles | open | 4/6 (67%) | `ode_uniqueness`, `topological_space` |
| 17 | Expressing Definite Forms as Sums of Squares | solved | 3/6 (50%) | `group_subgroup` |
| 18 | Crystallographic Groups, Tilings & Sphere Packing | solved | 4/7 (57%) | `eigen_spectral`, `group_subgroup` |
| 19 | Analyticity of Solutions of Regular Variational Problems | solved | 9/17 (53%) | `eigen_spectral`, `ode_uniqueness`, `topological_space` |
| 20 | General Boundary Value Problems | partial | 9/16 (56%) | `eigen_spectral`, `ode_uniqueness`, `topological_space` |
| 21 | Linear Differential Equations with Prescribed Monodromy (Riemann–Hilbert) | solved | 10/15 (67%) | `de_moivre_complex`, `ode_uniqueness`, `topological_space` |
| 22 | Uniformization of Analytic Relations | solved | 10/14 (71%) | `de_moivre_complex`, `topological_space` |
| 23 | Further Development of the Calculus of Variations | vague | 5/7 (71%) | `ode_uniqueness` |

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
