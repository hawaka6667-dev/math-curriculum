# Gap Dependency Frontier (`gap-flow`)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.

## Computed `gap-flow` Frontier

### Unblocked `HORIZON` Nodes (Ready for Broad Scan)
- `non_euclidean_geom` — Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854) (`Geometry`)
- `roth_subspace` — Roth's Theorem & Schmidt Subspace Theorem (1955/1972) (`Diophantine Approximation`)
- `lindemann_weierstrass` — Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885) (`Transcendental Number Theory`)
- `paraconsistent_logic` — Paraconsistent Logic (Rejecting Principle of Explosion, 1960s) (`Mathematical Logic / Non-Classical Logic`)
- `quantum_dirac_unitary` *(unblocked once `improving` deps finish)* — Quantum Linear Algebra (Bra-Ket |ψ⟩, U†U=I, Born Rule)
- `schanuel_conjecture` *(unblocked once `improving` deps finish)* — Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})
- `five_color_theorem` *(unblocked once `improving` deps finish)* — Five Color Theorem (1890, Heawood; Kempe Chains + Euler Formula)

### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)
- `parity_invariant` — Parity & Invariant Proofs $\to$ 1 dependents
- `topological_space` — Topological Space & Open Set Axioms $\to$ 21 dependents
- `group_subgroup` — Group, Subgroup & Inverse Element $\to$ 23 dependents
- `ode_uniqueness` — ODE Uniqueness & Lipschitz Continuity $\to$ 13 dependents
- `game_equilibria` — Nash Equilibrium, Pareto, Minimax $\to$ 1 dependents
- `diagonalization` — Self-Reference & Diagonalization $\to$ 3 dependents
- `order_lattice_theory` — Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets) $\to$ 0 dependents
- `zfc_set_theory` — ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH) $\to$ 2 dependents

### Foundational Blockers (Ranked by Number of Dependent Concepts)

| Blocker Node | Status | Dependents |
| --- | --- | --- |
| `group_subgroup` (Group, Subgroup & Inverse Element) | `active_gap` | 23 |
| `topological_space` (Topological Space & Open Set Axioms) | `active_gap` | 21 |
| `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) | `active_gap` | 17 |
| `metric_compactness` (Metric Spaces, Limits & Compactness) | `active_gap` | 15 |
| `ode_uniqueness` (ODE Uniqueness & Lipschitz Continuity) | `active_gap` | 13 |
| `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) | `improving` | 12 |
| `eigen_spectral` (Eigenvalues & Spectral Decomposition) | `improving` | 8 |
| `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) | `active_gap` | 8 |
| `pde_core` (Partial Differential Equations (PDEs)) | `active_gap` | 8 |
| `commutative_ring_ideals` (Commutative Rings & Prime/Maximal Ideals (p, m)) | `improving` | 5 |
| `graph_primitives` (Graph V, E, deg & Handshaking Lemma) | `improving` | 5 |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `active_gap` | 4 |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `active_gap` | 3 |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `active_gap` | 3 |
| `diagonalization` (Self-Reference & Diagonalization) | `active_gap` | 3 |
| `hilbert_functional` (Hilbert Spaces H & Functional Analysis) | `active_gap` | 3 |
| `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) | `active_gap` | 2 |
| `euler_characteristic` (Euler Polyhedron Formula V-E+F=2 & χ (1752)) | `improving` | 2 |
| `expectation_linearity` (Random Variables & E[X] Linearity) | `improving` | 2 |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `active_gap` | 2 |
| `algebraic_geom_cohomology` (Algebraic Geometry, Sheaves O_X & Cohomology) | `active_gap` | 1 |
| `binomial_coeff` (Binomial Coefficient C(n, k)) | `improving` | 1 |
| `euclidean_lattice_theory` (Euclidean Lattice Theory & Geometry of Numbers (1896/1982, LLL/SVP)) | `active_gap` | 1 |
| `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) | `active_gap` | 1 |
| `game_equilibria` (Nash Equilibrium, Pareto, Minimax) | `active_gap` | 1 |
| `hp07_transcendence_gelfond_schneider` (Irrationality & Transcendence of a^b) | `improving` | 1 |
| `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) | `active_gap` | 1 |
| `parity_invariant` (Parity & Invariant Proofs) | `active_gap` | 1 |
| `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) | `active_gap` | 1 |

## Reinforcement Loops (Non-DAG Backward Insights)

| Source Concept | Reinforces |
| --- | --- |
| `vec_dot_mat` (Dot Product & 2x2 Matrix Inverse) | `plane_geom` (Plane Geometry (Chords, Thales, Heron)) |
| `inclusion_exclusion` (Inclusion-Exclusion Principle (IEP)) | `stars_and_bars` (Stars & Bars + Complementary Counting) |
| `ivt_auxiliary` (IVT & Auxiliary Reduction g(x) = f(x) - x) | `topological_space` (Topological Space & Open Set Axioms) |
| `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) | `alg_manip` (Algebraic Manipulation & Logs) |
| `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) | `topological_space` (Topological Space & Open Set Axioms) |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `group_subgroup` (Group, Subgroup & Inverse Element) |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `topological_space` (Topological Space & Open Set Axioms) |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) |
| `hilbert_functional` (Hilbert Spaces H & Functional Analysis) | `vec_dot_mat` (Dot Product & 2x2 Matrix Inverse) |
| `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) | `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) |
| `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `theorema_egregium` (Gauss's Theorema Egregium (1827, Intrinsic Curvature K)) | `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) |
| `theorema_egregium` (Gauss's Theorema Egregium (1827, Intrinsic Curvature K)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) | `plane_geom` (Plane Geometry (Chords, Thales, Heron)) |
| `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) | `eigen_spectral` (Eigenvalues & Spectral Decomposition) |
| `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) | `hilbert_functional` (Hilbert Spaces H & Functional Analysis) |
| `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) | `pde_core` (Partial Differential Equations (PDEs)) |
| `quantum_dirac_unitary` (Quantum Linear Algebra (Bra-Ket \|ψ⟩, U†U=I, Born Rule)) | `hilbert_functional` (Hilbert Spaces H & Functional Analysis) |
| `maxwell_em` (Maxwell's Equations (∇·E, ∇×B, Waves)) | `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) |
| `schrodinger_qm` (Schrodinger Equation (iℏ ∂ψ/∂t = Hψ)) | `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) |
| `newton_kepler` (Newton-Kepler Orbital Derivation (1609-1687, Central Force)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `brachistochrone_variations` (Brachistochrone (Cycloid) & Calculus of Variations (1696)) | `newton_kepler` (Newton-Kepler Orbital Derivation (1609-1687, Central Force)) |
| `euler_characteristic` (Euler Polyhedron Formula V-E+F=2 & χ (1752)) | `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) |
| `konigsberg_eulerian` (Seven Bridges of Konigsberg & Eulerian Paths (1736, Euler)) | `parity_invariant` (Parity & Invariant Proofs) |
| `konigsberg_eulerian` (Seven Bridges of Konigsberg & Eulerian Paths (1736, Euler)) | `euler_characteristic` (Euler Polyhedron Formula V-E+F=2 & χ (1752)) |
| `four_color_theorem` (Four Color Theorem (1852/1976, Planar Graphs & Formal Proof)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `topological_space` (Topological Space & Open Set Axioms) |
| `euclidean_lattice_theory` (Euclidean Lattice Theory & Geometry of Numbers (1896/1982, LLL/SVP)) | `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `plane_geom` (Plane Geometry (Chords, Thales, Heron)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `hilbert_functional` (Hilbert Spaces H & Functional Analysis) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `diagonalization` (Self-Reference & Diagonalization) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `topological_space` (Topological Space & Open Set Axioms) |
| `greek01_angle_trisection` (Angle Trisection (Straightedge & Compass)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `greek02_doubling_cube` (Doubling the Cube (Delian Problem)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `greek03_squaring_circle` (Squaring the Circle) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `roth_subspace` (Roth's Theorem & Schmidt Subspace Theorem (1955/1972)) | `abc_szpiro` (ABC Conjecture & Szpiro's Conjecture (1981/1985, rad(abc))) |
| `inverse_tangent_problems` (Inverse Tangent Problems (1638, Debeaune/Descartes; Newton Fluxions 1671/1736 -> ODE)) | `brachistochrone_variations` (Brachistochrone (Cycloid) & Calculus of Variations (1696)) |
| `laplace_heat_bvp` (Heat & Laplace Equations — Boundary-Value Problems (∇²v=0, v_t=α∇²v, 1782/1822)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `separation_of_variables` (Separation of Variables & Trigonometric Expansion (PDE, 1750s/1822)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `schanuel_conjecture` (Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})) | `greek03_squaring_circle` (Squaring the Circle) |
| `lindemann_weierstrass` (Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885)) | `greek03_squaring_circle` (Squaring the Circle) |
| `lindemann_weierstrass` (Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885)) | `schanuel_conjecture` (Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})) |
| `open_irrationality_constants` (Open Irrationality Problems (γ, G, Γ(1/5), e+π, ζ(5); Waldschmidt 2004)) | `schanuel_conjecture` (Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})) |
| `paraconsistent_logic` (Paraconsistent Logic (Rejecting Principle of Explosion, 1960s)) | `godel_incompleteness` (Godel's Incompleteness Theorems) |
| `injectivity_radius` (Injectivity Radius (inj) & Volume Bounds (Riemannian / Hyperbolic Geometry)) | `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) |
| `five_color_theorem` (Five Color Theorem (1890, Heawood; Kempe Chains + Euler Formula)) | `four_color_theorem` (Four Color Theorem (1852/1976, Planar Graphs & Formal Proof)) |
| `calabi_yau_conjecture` (Calabi Conjecture / Yau Theorem & Calabi-Yau Manifolds (1954/1977)) | `algebraic_geom_cohomology` (Algebraic Geometry, Sheaves O_X & Cohomology) |
| `calabi_yau_conjecture` (Calabi Conjecture / Yau Theorem & Calabi-Yau Manifolds (1954/1977)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `nesterov_acceleration` (Nesterov Accelerated Gradient (NAG, 1983; Optimal O(1/k^2) Convex Optimization)) | `calc_power_rule` (Power Rule & Stationary Points) |
| `cfsg_finite_simple_groups` (Classification of Finite Simple Groups (CFSG, 1983/2004; 18 Infinite Families + 26 Sporadic incl. Monster M)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
