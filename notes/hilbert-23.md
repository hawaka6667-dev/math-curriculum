# Hilbert's 23 Problems *(1900, ICM Paris)*

Reference map linking Hilbert's 23 problems to existing nodes in `training/gap-graph.json` (umbrella node: `hilbert_23_problems`).

| # | Short Title | Status (historical) | Closest DAG Node(s) |
| --- | --- | --- | --- |
| 1 | **Continuum Hypothesis (CH)** | Independent of ZFC (Gödel 1940, Cohen 1963) | `zfc_set_theory` |
| 2 | **Consistency of Arithmetic** | Partially answered / limited (Gödel 1931, Gentzen 1936) | `godel_incompleteness`, `diagonalization` |
| 3 | **Equidecomposability of Polyhedra** | Solved: No (Dehn 1900) | `plane_geom` (3D extension) |
| 4 | **Straight Line as Shortest Distance** | Too vague / explored via Finsler geometry | `manifolds_riemann` |
| 5 | **Lie Groups Without Differentiability** | Solved (Gleason, Montgomery–Zippin 1952) | `lie_algebra`, `topological_space` |
| 6 | **Axiomatization of Physics** | Partial (Kolmogorov 1933 for probability; QFT open) | `sigma_algebra_prob`, `yang_mills_mass_gap`, `general_relativity` |
| 7 | **Irrationality & Transcendence of $a^b$** | Solved (Gelfond–Schneider 1934) | `classical_constructions_impossibility` |
| 8 | **Prime Number Problems (RH, Goldbach, Twin Primes)** | Open (Chen $1+2$ in 1966) | `riemann_hypothesis`, `goldbach_chen` |
| 9 | **Most General Reciprocity Law** | Partially solved (Artin 1927; non-abelian open) | `commutative_ring_ideals`, `wiles_flt` |
| 10 | **Solvability of Diophantine Equations** | Solved: No algorithm (MRDP 1970) | `diagonalization`, `divisibility_prt` |
| 11 | **Quadratic Forms over Number Fields** | Largely solved (Hasse–Minkowski) | `commutative_ring_ideals` |
| 12 | **Kronecker's Jugendtraum (Explicit Class Field Theory)** | Largely open | `wiles_flt`, `bsd_conjecture` |
| 13 | **7th-Degree Equation via 2-Variable Continuous Functions** | Solved for continuous (Kolmogorov–Arnold 1957); smooth/algebraic variants open | `abel_ruffini_galois` |
| 14 | **Finite Generation of Invariant Rings** | Solved: No (Nagata 1959) | `commutative_ring_ideals` |
| 15 | **Rigorous Foundation of Schubert Calculus** | Solved (van der Waerden, intersection theory) | `algebraic_geom_cohomology` |
| 16 | **Topology of Algebraic Curves & Limit Cycles** | Open (second part: max limit cycles $H(n)$) | `ode_uniqueness`, `algebraic_geom_cohomology` |
| 17 | **Sum of Squares for Positive Rational Functions** | Solved: Yes (Artin 1927) | `ring_axioms`, `commutative_ring_ideals` |
| 18 | **Space Filling & Sphere Packing** | Solved (Bieberbach 1910; Kepler Conjecture Hales 1998/2017 Lean-verified) | `euclidean_lattice_theory`, `lean4_mathlib` |
| 19 | **Analyticity of Variational Solutions** | Solved (De Giorgi 1957, Nash 1958) | `brachistochrone_variations`, `sobolev_weak` |
| 20 | **General Boundary Value Problems** | Solved (weak solutions / Sobolev framework) | `sobolev_weak`, `pde_core` |
| 21 | **Fuchsian Linear Differential Equations (Riemann–Hilbert)** | Solved: generally No (Bolibruch 1989) | `ode_uniqueness`, `de_moivre_complex` |
| 22 | **Uniformization of Analytic Relations** | Solved (Koebe, Poincaré 1907) | `manifolds_riemann`, `de_moivre_complex` |
| 23 | **Further Development of Calculus of Variations** | Ongoing / foundational framework | `brachistochrone_variations` |
