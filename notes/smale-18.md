# Smale's 18 Problems (1998)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`; do not edit by hand. Each problem is a `reading`-depth node placed by its real prerequisites (the number is historical metadata only; umbrella: `none`).

*Readiness* = share of a problem's transitive prerequisites currently `pass`/`resolved`. *Next* lists unmet prerequisites whose own prerequisites are all met, i.e. what to learn next on the way there.

## Readiness

| # | Problem | Historical state | Readiness | Next |
| --- | --- | --- | --- | --- |
| 1 | Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum) | open | 14/22 (64%) | `de_moivre_complex`, `eigen_spectral`, `expectation_linearity`, `topological_space` |
| 2 | Poincare Conjecture & Ricci Flow | solved | 9/14 (64%) | `ode_uniqueness`, `topological_space` |
| 3 | P vs NP Problem (1971, Cook-Levin, Complexity) | open | 6/8 (75%) | `diagonalization`, `graph_primitives` |
| 4 | Shub-Smale Tau-Conjecture (Integer Zeros of Polynomials) | open | 4/7 (57%) | `group_subgroup` |
| 5 | Height Bounds for Diophantine Curves | open | 11/19 (58%) | `group_subgroup`, `topological_space` |
| 6 | Finiteness of Relative Equilibria (Celestial Mechanics) | partial | 8/10 (80%) | `ode_uniqueness` |
| 7 | Distribution of Points on the 2-Sphere (Logarithmic Energy) | open | 7/8 (88%) | `non_euclidean_geom` |
| 8 | Dynamics of General Economic Equilibrium | open | 4/6 (67%) | `game_equilibria`, `ode_uniqueness` |
| 9 | Linear Programming in Strongly Polynomial Time | open | 2/4 (50%) | `eigen_spectral`, `graph_primitives` |
| 10 | Pugh's Closing Lemma (C^r Dynamics) | open | 9/13 (69%) | `ode_uniqueness`, `topological_space` |
| 11 | Hyperbolicity in 1D Real Polynomial Dynamics | solved | 5/7 (71%) | `topological_space` |
| 12 | Centralizers of Diffeomorphisms | solved | 10/14 (71%) | `group_subgroup`, `topological_space` |
| 13 | Topology of Real Algebraic Curves & Limit Cycles | open | 4/6 (67%) | `ode_uniqueness`, `topological_space` |
| 14 | Lorenz Attractor (Rigorous Chaos Proof) | solved | 5/8 (62%) | `ode_uniqueness`, `topological_space` |
| 15 | Navier-Stokes Existence & Smoothness | open | 9/16 (56%) | `eigen_spectral`, `ode_uniqueness`, `topological_space` |
| 16 | Jacobian Conjecture | open | 9/12 (75%) | `group_subgroup` |
| 17 | Polynomial Systems in Average Polynomial Time | solved | 4/7 (57%) | `de_moivre_complex`, `eigen_spectral`, `expectation_linearity` |
| 18 | Limits of Intelligence (Human & Artificial) | vague | 6/11 (55%) | `diagonalization`, `graph_primitives`, `zfc_set_theory` |

## Outcomes

- **S1** — All non-trivial zeros of the Riemann zeta function have real part 1/2 (also Hilbert #8). *Key names: Clay Mathematics Institute (2000).*
- **S2** (2003) — Every simply connected, closed 3-manifold is homeomorphic to the 3-sphere (proved via Ricci flow with surgery). *Key names: Grigori Perelman.*
- **S3** — Decide whether every problem whose solution can be verified in polynomial time can also be solved in polynomial time. *Key names: Clay Mathematics Institute (2000).*
- **S4** — Open: relate the number of distinct integer roots of a polynomial to its straight-line program complexity. *Key names: Michael Shub, Steve Smale (1995).*
- **S5** — Open: decide if the height of rational points on a curve of degree d can be bounded polynomially in d. *Key names: Steve Smale (1998).*
- **S6** (2012) — Finiteness proved for N=4 and generically for N=5; general N >= 5 remains open. *Key names: Hampton–Moeckel (2006), Albouy–Kaloshin (2012).*
- **S7** — Open: produce in polynomial time N points on S^2 whose logarithmic energy is within C log N of the minimum. *Key names: Steve Smale (1998).*
- **S8** — Open: extend the static Arrow-Debreu equilibrium model to realistic price-adjustment dynamics. *Key names: Steve Smale (1998).*
- **S9** — Open: find an LP algorithm running in polynomial time in the number of variables and constraints alone. *Key names: Steve Smale (1998).*
- **S10** — Proved for C^1; open in general for C^r (r >= 2) diffeomorphisms and flows. *Key names: Charles Pugh (1967).*
- **S11** (2007) — Solved affirmatively: hyperbolic polynomials are dense among real polynomials of any fixed degree. *Key names: Kozlovski, Shen, van Strien (2007).*
- **S12** (2009) — Solved for C^1: a generic C^1 diffeomorphism on a closed manifold has trivial centralizer. *Key names: Bonatti, Crovisier, Wilkinson (2009).*
- **S13** — Open: the maximum number of limit cycles of planar polynomial vector fields (H(n)) is unknown, even for n = 2; finiteness per field is known. *Key names: Harnack (1876), Ilyashenko, Écalle (1991).*
- **S14** (2002) — Solved: proved rigorously via interval arithmetic that the classical Lorenz equations support a strange attractor. *Key names: Warwick Tucker (2002).*
- **S15** — Prove or give a counterexample to global smooth solutions of the 3D incompressible Navier-Stokes equations. *Key names: Clay Mathematics Institute (2000).*
- **S16** — Open for n >= 2: whether a polynomial map C^n -> C^n with constant nonzero Jacobian determinant must have a polynomial inverse. *Key names: Ott-Heinrich Keller (1939).*
- **S17** (2017) — Solved: Lairez gave a deterministic rigid-continuation algorithm running in average polynomial time. *Key names: Beltrán–Pardo (2009), Lairez (2017).*
- **S18** — Open-ended conceptual question on the mathematical limits of learning, reasoning, and intelligence. *Key names: Steve Smale (1998).*

## Historical state legend

- `solved` — settled under the standard reading of the problem (the answer may be negative).
- `independent` — shown to be neither provable nor refutable from the standard axioms.
- `partial` — a major case is settled; the general problem is not.
- `open` — unsolved.
- `vague` — too loosely posed, or programmatic, to call solved.
