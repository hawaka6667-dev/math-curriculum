# Gap Dependency Frontier (`gap-flow`)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.

## Computed `gap-flow` Frontier

### Unblocked `HORIZON` Nodes (Ready for Broad Scan)
- `roth_subspace` — Roth's Theorem & Schmidt Subspace Theorem (1955/1972) (`Diophantine Approximation`)
- `paraconsistent_logic` — Paraconsistent Logic (Rejecting Principle of Explosion, 1960s) (`Mathematical Logic / Non-Classical Logic`)
- `right_triangle_altitude` — Right Triangle Altitude / Geometric Mean Theorem (h^2 = pq, a^2 = pc, b^2 = qc) (`Geometry`)
- `three_valued_logic` — Three-Valued Logic (true / false / unknown; Kleene K3, SQL NULL) (`Mathematical Logic / Non-Classical Logic`)
- `linear_logic` — Linear Logic (Propositions as Resources; No Free Copy/Discard) (`Mathematical Logic / Non-Classical Logic`)
- `tropical_arithmetic` — Tropical Arithmetic / Semiring (min-plus, Shortest-Path Matrix Product) (`Algebra / Combinatorics`)
- `van_heuraet_rectification` — van Heuraet Rectification & Arc Length Integral (1659; Semicubical Parabola y^2 = x^3) (`Calculus / History of Analysis`)
- `tarski_elementary_geometry` — Tarski's Elementary Geometry (1948/1959; First-Order, Complete & Decidable) (`Mathematical Logic / Geometry`)
- `minkowski_spacetime` — Minkowski Spacetime & Light Cone (1908; s^2 = c^2t^2 - x^2 - y^2 - z^2) (`Mathematical Physics / Geometry`)
- `theorema_egregium` *(unblocked once `improving` deps finish)* — Gauss's Theorema Egregium (1827, Intrinsic Curvature K)
- `schanuel_conjecture` *(unblocked once `improving` deps finish)* — Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})
- `hamiltonian_cycle_knuth_2026` *(unblocked once `improving` deps finish)* — Hamiltonian Cycle Decomposition & Knuth's Cycles (2026, Z_m^3 Torus)
- `cauchy_residue_theorem` *(unblocked once `improving` deps finish)* — Cauchy's Residue Theorem & Complex Contour Integration (1826)

### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)
- `parity_invariant` — Parity & Invariant Proofs $\to$ 1 dependents
- `topological_space` — Topological Space & Open Set Axioms $\to$ 28 dependents
- `group_subgroup` — Group, Subgroup & Inverse Element $\to$ 30 dependents
- `ode_uniqueness` — ODE Uniqueness & Lipschitz Continuity $\to$ 16 dependents
- `game_equilibria` — Nash Equilibrium, Pareto, Minimax $\to$ 1 dependents
- `diagonalization` — Self-Reference & Diagonalization $\to$ 3 dependents
- `order_lattice_theory` — Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets) $\to$ 1 dependents
- `zfc_set_theory` — ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH) $\to$ 4 dependents
- `lindemann_weierstrass` — Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885) $\to$ 1 dependents
- `trig_identities` — Trigonometry & Identities (Unit Circle, sin/cos, Half-Angle, Manipulation) $\to$ 2 dependents

### Foundational Blockers (Ranked by Number of Dependent Concepts)

| Blocker Node | Status | Dependents |
| --- | --- | --- |
| `group_subgroup` (Group, Subgroup & Inverse Element) | `active_gap` | 30 |
| `topological_space` (Topological Space & Open Set Axioms) | `active_gap` | 28 |
| `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) | `active_gap` | 22 |
| `metric_compactness` (Metric Spaces, Limits & Compactness) | `active_gap` | 20 |
| `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) | `improving` | 16 |
| `ode_uniqueness` (ODE Uniqueness & Lipschitz Continuity) | `active_gap` | 16 |
| `pde_core` (Partial Differential Equations (PDEs)) | `active_gap` | 11 |
| `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) | `active_gap` | 10 |
| `eigen_spectral` (Eigenvalues & Spectral Decomposition) | `improving` | 9 |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `active_gap` | 6 |
| `commutative_ring_ideals` (Commutative Rings & Prime/Maximal Ideals (p, m)) | `improving` | 6 |
| `graph_primitives` (Graph V, E, deg & Handshaking Lemma) | `improving` | 6 |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `active_gap` | 5 |
| `expectation_linearity` (Random Variables & E[X] Linearity) | `improving` | 4 |
| `hilbert_functional` (Hilbert Spaces H & Functional Analysis) | `active_gap` | 4 |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `active_gap` | 4 |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `active_gap` | 3 |
| `diagonalization` (Self-Reference & Diagonalization) | `active_gap` | 3 |
| `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) | `active_gap` | 3 |
| `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) | `active_gap` | 2 |
| `euler_characteristic` (Euler Polyhedron Formula V-E+F=2 & χ (1752)) | `improving` | 2 |
| `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) | `active_gap` | 2 |
| `trig_identities` (Trigonometry & Identities (Unit Circle, sin/cos, Half-Angle, Manipulation)) | `active_gap` | 2 |
| `algebraic_geom_cohomology` (Algebraic Geometry, Sheaves O_X & Cohomology) | `active_gap` | 1 |
| `binomial_coeff` (Binomial Coefficient C(n, k)) | `improving` | 1 |
| `euclidean_lattice_theory` (Euclidean Lattice Theory & Geometry of Numbers (1896/1982, LLL/SVP)) | `active_gap` | 1 |
| `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) | `active_gap` | 1 |
| `game_equilibria` (Nash Equilibrium, Pareto, Minimax) | `active_gap` | 1 |
| `hp07_transcendence_gelfond_schneider` (Irrationality & Transcendence of a^b) | `improving` | 1 |
| `lindemann_weierstrass` (Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885)) | `active_gap` | 1 |
| `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) | `improving` | 1 |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `active_gap` | 1 |
| `parity_invariant` (Parity & Invariant Proofs) | `active_gap` | 1 |
| `quantum_dirac_unitary` (Quantum Linear Algebra (Bra-Ket \|ψ⟩, U†U=I, Born Rule)) | `improving` | 1 |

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
| `right_triangle_altitude` (Right Triangle Altitude / Geometric Mean Theorem (h^2 = pq, a^2 = pc, b^2 = qc)) | `am_gm` (AM-GM & Algebraic Bounds) |
| `three_valued_logic` (Three-Valued Logic (true / false / unknown; Kleene K3, SQL NULL)) | `paraconsistent_logic` (Paraconsistent Logic (Rejecting Principle of Explosion, 1960s)) |
| `finite_fields` (Finite Fields (Galois Fields F_p, F_q; Prime Modulus Arithmetic)) | `mod_solve` (Linear Congruence (ax ≡ b mod m)) |
| `p_adic_numbers` (p-adic Numbers (Q_p, Z_p; Ultrametric Norm \|p^k u\|_p = p^-k)) | `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) |
| `linear_logic` (Linear Logic (Propositions as Resources; No Free Copy/Discard)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `quantum_logic` (Quantum Logic (Non-Distributive Lattice of Measurements)) | `quantum_dirac_unitary` (Quantum Linear Algebra (Bra-Ket \|ψ⟩, U†U=I, Born Rule)) |
| `smooth_infinitesimal_analysis` (Smooth Infinitesimal Analysis (Nilsquare ε^2 = 0, Intuitionistic Logic)) | `three_valued_logic` (Three-Valued Logic (true / false / unknown; Kleene K3, SQL NULL)) |
| `tropical_arithmetic` (Tropical Arithmetic / Semiring (min-plus, Shortest-Path Matrix Product)) | `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) |
| `octonions` (Octonions (O; 8D Non-Associative Normed Division Algebra)) | `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) |
| `homotopy_type_theory` (Homotopy Type Theory (HoTT; Equality as Paths, Univalence)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `cellular_automata` (Cellular Automata (Conway's Game of Life, Local Rules & Turing Completeness)) | `diagonalization` (Self-Reference & Diagonalization) |
| `trig_identities` (Trigonometry & Identities (Unit Circle, sin/cos, Half-Angle, Manipulation)) | `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) |
| `trig_identities` (Trigonometry & Identities (Unit Circle, sin/cos, Half-Angle, Manipulation)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `trig_identities` (Trigonometry & Identities (Unit Circle, sin/cos, Half-Angle, Manipulation)) | `brachistochrone_variations` (Brachistochrone (Cycloid) & Calculus of Variations (1696)) |
| `snell_fermat_optics` (Snell's Law, Fermat's Principle & Energy Conservation (v = sqrt(2gy))) | `brachistochrone_variations` (Brachistochrone (Cycloid) & Calculus of Variations (1696)) |
| `van_heuraet_rectification` (van Heuraet Rectification & Arc Length Integral (1659; Semicubical Parabola y^2 = x^3)) | `inverse_tangent_problems` (Inverse Tangent Problems (1638, Debeaune/Descartes; Newton Fluxions 1671/1736 -> ODE)) |
| `tarski_elementary_geometry` (Tarski's Elementary Geometry (1948/1959; First-Order, Complete & Decidable)) | `hp10_diophantine_decidability` (Decidability of Diophantine Equations) |
| `tarski_elementary_geometry` (Tarski's Elementary Geometry (1948/1959; First-Order, Complete & Decidable)) | `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) |
| `hamiltonian_cycle_knuth_2026` (Hamiltonian Cycle Decomposition & Knuth's Cycles (2026, Z_m^3 Torus)) | `konigsberg_eulerian` (Seven Bridges of Konigsberg & Eulerian Paths (1736, Euler)) |
| `hilbert6_boltzmann_navier_stokes` (Hilbert's 6th Problem: Newton -> Boltzmann -> Navier-Stokes (1900 / Lanford 1975 / Deng-Hani-Ma 2025, 2026 Fields)) | `laplace_heat_bvp` (Heat & Laplace Equations — Boundary-Value Problems (∇²v=0, v_t=α∇²v, 1782/1822)) |
| `green_tao_theorem` (Green-Tao Theorem (2004; Arbitrarily Long Arithmetic Progressions in Primes)) | `hp08_prime_number_problems` (Prime Number Problems (Riemann Hypothesis, Goldbach, Twin Primes)) |
| `ricci_flow` (Ricci Flow (Hamilton 1982 / Perelman 2002-2003; Poincare Conjecture)) | `laplace_heat_bvp` (Heat & Laplace Equations — Boundary-Value Problems (∇²v=0, v_t=α∇²v, 1782/1822)) |
| `ricci_flow` (Ricci Flow (Hamilton 1982 / Perelman 2002-2003; Poincare Conjecture)) | `calabi_yau_conjecture` (Calabi Conjecture / Yau Theorem & Calabi-Yau Manifolds (1954/1977)) |
| `modularity_flt_wiles` (Modularity Theorem & FLT Proof (Frey 1984 / Ribet 1986 / Wiles & Taylor-Wiles 1995)) | `non_euclidean_geom` (Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854)) |
| `modularity_flt_wiles` (Modularity Theorem & FLT Proof (Frey 1984 / Ribet 1986 / Wiles & Taylor-Wiles 1995)) | `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) |
| `kakeya_conjecture` (Kakeya Set Conjecture (Besicovitch Sets, Hausdorff Dimension, 1917/2025 R^3)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `spec_z_schemes` (Schemes & Spec(Z) (Grothendieck 1960; Integers as Functions on Primes)) | `algebraic_geom_cohomology` (Algebraic Geometry, Sheaves O_X & Cohomology) |
| `ramanujan_tau_deligne` (Ramanujan Tau Function, Modular Discriminant Δ(q) & Deligne Theorem (1916 / 1974)) | `modularity_flt_wiles` (Modularity Theorem & FLT Proof (Frey 1984 / Ribet 1986 / Wiles & Taylor-Wiles 1995)) |
| `ramanujan_tau_deligne` (Ramanujan Tau Function, Modular Discriminant Δ(q) & Deligne Theorem (1916 / 1974)) | `spec_z_schemes` (Schemes & Spec(Z) (Grothendieck 1960; Integers as Functions on Primes)) |
| `noether_theorem` (Noether's Theorem (1918; Continuous Symmetries <=> Conservation Laws)) | `brachistochrone_variations` (Brachistochrone (Cycloid) & Calculus of Variations (1696)) |
| `noether_theorem` (Noether's Theorem (1918; Continuous Symmetries <=> Conservation Laws)) | `newton_kepler` (Newton-Kepler Orbital Derivation (1609-1687, Central Force)) |
| `minkowski_spacetime` (Minkowski Spacetime & Light Cone (1908; s^2 = c^2t^2 - x^2 - y^2 - z^2)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `minkowski_spacetime` (Minkowski Spacetime & Light Cone (1908; s^2 = c^2t^2 - x^2 - y^2 - z^2)) | `noether_theorem` (Noether's Theorem (1918; Continuous Symmetries <=> Conservation Laws)) |
| `weierstrass_function` (Weierstrass Function (1872; Everywhere Continuous, Nowhere Differentiable)) | `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) |
| `weierstrass_function` (Weierstrass Function (1872; Everywhere Continuous, Nowhere Differentiable)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `cauchy_residue_theorem` (Cauchy's Residue Theorem & Complex Contour Integration (1826)) | `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) |
| `cauchy_residue_theorem` (Cauchy's Residue Theorem & Complex Contour Integration (1826)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
| `wave_equation_dalembert` (Wave Equation & d'Alembert's Formula (1747; u(x,t) = f(x-ct) + g(x+ct))) | `laplace_heat_bvp` (Heat & Laplace Equations — Boundary-Value Problems (∇²v=0, v_t=α∇²v, 1782/1822)) |
| `wave_equation_dalembert` (Wave Equation & d'Alembert's Formula (1747; u(x,t) = f(x-ct) + g(x+ct))) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
