# Gap Dependency Frontier (`gap-flow`)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.

## Computed `gap-flow` Frontier

### Unblocked `HORIZON` Nodes (Ready for Broad Scan)
- `non_euclidean_geom` — Non-Euclidean Geometry (Hyperbolic, Spherical & Parallel Postulate, 1830s/1854) (`Geometry`)
- `roth_subspace` — Roth's Theorem & Schmidt Subspace Theorem (1955/1972) (`Diophantine Approximation`)
- `lindemann_weierstrass` — Lindemann-Weierstrass Theorem (1873 Hermite e, 1882 Lindemann π, 1885) (`Transcendental Number Theory`)
- `paraconsistent_logic` — Paraconsistent Logic (Rejecting Principle of Explosion, 1960s) (`Mathematical Logic / Non-Classical Logic`)
- `quantum_dirac_unitary` *(unblocked once `improving` deps finish)* — Quantum Linear Algebra (Bra-Ket |ψ⟩, U†U=I, Born Rule)
- `smale09_strongly_poly_lp` *(unblocked once `improving` deps finish)* — Linear Programming in Strongly Polynomial Time
- `smale16_jacobian_conjecture` *(unblocked once `improving` deps finish)* — Jacobian Conjecture
- `smale17_poly_systems` *(unblocked once `improving` deps finish)* — Polynomial Systems in Average Polynomial Time
- `schanuel_conjecture` *(unblocked once `improving` deps finish)* — Schanuel's Conjecture (1960s, Transcendence Degree of z_i & e^{z_i})
- `five_color_theorem` *(unblocked once `improving` deps finish)* — Five Color Theorem (1890, Heawood; Kempe Chains + Euler Formula)

### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)
- `parity_invariant` — Parity & Invariant Proofs $\to$ downstream horizons: `lean4_mathlib`
- `topological_space` — Topological Space & Open Set Axioms $\to$ downstream horizons: `frontier_arxiv, general_relativity, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, vojta_bombieri_lang, wiles_flt, yang_mills_mass_gap, zilber_pink_shimura`
- `group_subgroup` — Group, Subgroup & Inverse Element $\to$ downstream horizons: `bsd_conjecture, hodge_conjecture, lean4_mathlib, vojta_bombieri_lang, wiles_flt, yang_mills_mass_gap, zilber_pink_shimura`
- `ode_uniqueness` — ODE Uniqueness & Lipschitz Continuity $\to$ downstream horizons: `frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture, yang_mills_mass_gap`
- `game_equilibria` — Nash Equilibrium, Pareto, Minimax $\to$ downstream horizons: `frontier_arxiv`
- `diagonalization` — Self-Reference & Diagonalization $\to$ downstream horizons: `godel_incompleteness, p_vs_np`
- `order_lattice_theory` — Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets) $\to$ downstream horizons: `none`
- `zfc_set_theory` — ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH) $\to$ downstream horizons: `godel_incompleteness`

### Highest-Leverage Blockers (Ranked by Target Horizon Reach)

| Blocker Node | Status | Downstream Targets Reached |
| --- | --- | --- |
| `topological_space` (Topological Space & Open Set Axioms) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, vojta_bombieri_lang, wiles_flt, yang_mills_mass_gap, zilber_pink_shimura |
| `metric_compactness` (Metric Spaces, Limits & Compactness) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis, vojta_bombieri_lang, wiles_flt, yang_mills_mass_gap, zilber_pink_shimura |
| `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) | `improving` | bsd_conjecture, goldbach_chen, hodge_conjecture, landau02_twin_primes, landau03_legendre, landau04_n2_plus_1, riemann_hypothesis, vojta_bombieri_lang, wiles_flt |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `active_gap` | bsd_conjecture, goldbach_chen, landau02_twin_primes, landau03_legendre, landau04_n2_plus_1, riemann_hypothesis, vojta_bombieri_lang |
| `group_subgroup` (Group, Subgroup & Inverse Element) | `active_gap` | bsd_conjecture, hodge_conjecture, lean4_mathlib, vojta_bombieri_lang, wiles_flt, yang_mills_mass_gap, zilber_pink_shimura |
| `manifolds_riemann` (Manifolds, Pi_1 & Riemannian Geometry) | `active_gap` | general_relativity, hodge_conjecture, poincare_conjecture, vojta_bombieri_lang, yang_mills_mass_gap, zilber_pink_shimura |
| `ring_axioms` (Ring & Field Axioms (Lean ring Tactic)) | `active_gap` | bsd_conjecture, hodge_conjecture, lean4_mathlib, vojta_bombieri_lang, wiles_flt, zilber_pink_shimura |
| `commutative_ring_ideals` (Commutative Rings & Prime/Maximal Ideals (p, m)) | `improving` | bsd_conjecture, hodge_conjecture, vojta_bombieri_lang, wiles_flt, zilber_pink_shimura |
| `ode_uniqueness` (ODE Uniqueness & Lipschitz Continuity) | `active_gap` | frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture, yang_mills_mass_gap |
| `pde_core` (Partial Differential Equations (PDEs)) | `active_gap` | frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture, yang_mills_mass_gap |
| `category_theory` (Categories (Set, Grp, Top) & Functors) | `active_gap` | hodge_conjecture, lean4_mathlib, vojta_bombieri_lang, zilber_pink_shimura |
| `eigen_spectral` (Eigenvalues & Spectral Decomposition) | `improving` | frontier_arxiv, navier_stokes, riemann_hypothesis, yang_mills_mass_gap |
| `hilbert_functional` (Hilbert Spaces H & Functional Analysis) | `active_gap` | frontier_arxiv, navier_stokes, riemann_hypothesis, yang_mills_mass_gap |
| `algebraic_geom_cohomology` (Algebraic Geometry, Sheaves O_X & Cohomology) | `active_gap` | hodge_conjecture, vojta_bombieri_lang, zilber_pink_shimura |
| `diagonalization` (Self-Reference & Diagonalization) | `active_gap` | godel_incompleteness, p_vs_np |
| `expectation_linearity` (Random Variables & E[X] Linearity) | `improving` | frontier_arxiv, riemann_hypothesis |
| `graph_primitives` (Graph V, E, deg & Handshaking Lemma) | `improving` | frontier_arxiv, p_vs_np |
| `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) | `active_gap` | frontier_arxiv, riemann_hypothesis |
| `abc_szpiro` (ABC Conjecture & Szpiro's Conjecture (1981/1985, rad(abc))) | `active_gap` | vojta_bombieri_lang |
| `game_equilibria` (Nash Equilibrium, Pareto, Minimax) | `active_gap` | frontier_arxiv |
| `lie_algebra` (Lie Groups & Lie Algebras (g, sl_n)) | `active_gap` | yang_mills_mass_gap |
| `mordell_shafarevich` (Mordell Conjecture / Faltings' Theorem & Shafarevich (1922/1983)) | `active_gap` | vojta_bombieri_lang |
| `parity_invariant` (Parity & Invariant Proofs) | `active_gap` | lean4_mathlib |
| `sobolev_weak` (Sobolev Spaces & Weak PDE Solutions) | `active_gap` | navier_stokes |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `active_gap` | godel_incompleteness |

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
| `four_color_theorem` (Four Color Theorem (1852/1976, Planar Graphs & Formal Proof)) | `p_vs_np` (P vs NP Problem (1971, Cook-Levin, Complexity)) |
| `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `goldbach_chen` (Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method)) | `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `topological_space` (Topological Space & Open Set Axioms) |
| `euclidean_lattice_theory` (Euclidean Lattice Theory & Geometry of Numbers (1896/1982, LLL/SVP)) | `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `plane_geom` (Plane Geometry (Chords, Thales, Heron)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `hilbert_functional` (Hilbert Spaces H & Functional Analysis) |
| `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) | `eigen_spectral` (Eigenvalues & Spectral Decomposition) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `diagonalization` (Self-Reference & Diagonalization) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `topological_space` (Topological Space & Open Set Axioms) |
| `p_vs_np` (P vs NP Problem (1971, Cook-Levin, Complexity)) | `godel_incompleteness` (Godel's Incompleteness Theorems) |
| `yang_mills_mass_gap` (Yang-Mills Existence & Mass Gap (1954, Gauge QFT)) | `schrodinger_qm` (Schrodinger Equation (iℏ ∂ψ/∂t = Hψ)) |
| `yang_mills_mass_gap` (Yang-Mills Existence & Mass Gap (1954, Gauge QFT)) | `general_relativity` (General Relativity (Metrics, Curvature & Einstein Equations)) |
| `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) | `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) |
| `hilbert_23_problems` (Hilbert's 23 Problems (1900, Umbrella Index)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `hp06_axioms_of_physics` (Mathematical Axiomatization of Physics) | `yang_mills_mass_gap` (Yang-Mills Existence & Mass Gap (1954, Gauge QFT)) |
| `hp08_prime_number_problems` (Prime Number Problems (Riemann Hypothesis, Goldbach, Twin Primes)) | `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) |
| `hp08_prime_number_problems` (Prime Number Problems (Riemann Hypothesis, Goldbach, Twin Primes)) | `goldbach_chen` (Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method)) |
| `hp12_kronecker_jugendtraum` (Kronecker's Jugendtraum (Explicit Class Field Theory)) | `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) |
| `hp12_kronecker_jugendtraum` (Kronecker's Jugendtraum (Explicit Class Field Theory)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `landau02_twin_primes` (Twin Prime Conjecture) | `goldbach_chen` (Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method)) |
| `greek01_angle_trisection` (Angle Trisection (Straightedge & Compass)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `greek02_doubling_cube` (Doubling the Cube (Delian Problem)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `greek03_squaring_circle` (Squaring the Circle) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `abc_szpiro` (ABC Conjecture & Szpiro's Conjecture (1981/1985, rad(abc))) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `abc_szpiro` (ABC Conjecture & Szpiro's Conjecture (1981/1985, rad(abc))) | `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) |
| `roth_subspace` (Roth's Theorem & Schmidt Subspace Theorem (1955/1972)) | `abc_szpiro` (ABC Conjecture & Szpiro's Conjecture (1981/1985, rad(abc))) |
| `mordell_shafarevich` (Mordell Conjecture / Faltings' Theorem & Shafarevich (1922/1983)) | `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) |
| `mordell_shafarevich` (Mordell Conjecture / Faltings' Theorem & Shafarevich (1922/1983)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `vojta_bombieri_lang` (Vojta's Conjecture & Bombieri-Lang Conjecture (1987, Heights)) | `roth_subspace` (Roth's Theorem & Schmidt Subspace Theorem (1955/1972)) |
| `zilber_pink_shimura` (Zilber-Pink Conjecture & Mixed Shimura Varieties (2000s)) | `bsd_conjecture` (Birch and Swinnerton-Dyer (BSD) Conjecture (1965, Elliptic Curves)) |
| `artin_dedekind_lfunctions` (ERH, Artin Conjecture & Dedekind Zeta Conjecture (L-Functions)) | `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) |
| `skolem_problem` (Skolem's Problem & Linear Recurrence Decidability (1934)) | `p_vs_np` (P vs NP Problem (1971, Cook-Levin, Complexity)) |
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
| `erdos_339_additive_basis` (Erdős Problem #339 (Additive Basis, Distinct-Element Sums & Lower Density)) | `goldbach_chen` (Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method)) |
| `nesterov_acceleration` (Nesterov Accelerated Gradient (NAG, 1983; Optimal O(1/k^2) Convex Optimization)) | `calc_power_rule` (Power Rule & Stationary Points) |
| `cfsg_finite_simple_groups` (Classification of Finite Simple Groups (CFSG, 1983/2004; 18 Infinite Families + 26 Sporadic incl. Monster M)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
