# Gap Dependency Frontier (`gap-flow`)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.

## Computed `gap-flow` Frontier

### Unblocked `HORIZON` Nodes (Ready for Broad Scan)
- `zfc_set_theory` — ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH) (`Set Theory / Foundations`)
- `sigma_algebra_prob` *(unblocked once `improving` deps finish)* — Sigma-Algebra F, Measure & Tail Bounds
- `quantum_dirac_unitary` *(unblocked once `improving` deps finish)* — Quantum Linear Algebra (Bra-Ket |ψ⟩, U†U=I, Born Rule)

### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)
- `parity_invariant` — Parity & Invariant Proofs $\to$ downstream horizons: `lean4_mathlib`
- `topological_space` — Topological Space & Open Set Axioms $\to$ downstream horizons: `frontier_arxiv, general_relativity, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt, yang_mills_mass_gap`
- `group_subgroup` — Group, Subgroup & Inverse Element $\to$ downstream horizons: `bsd_conjecture, hodge_conjecture, lean4_mathlib, wiles_flt, yang_mills_mass_gap`
- `ode_uniqueness` — ODE Uniqueness & Lipschitz Continuity $\to$ downstream horizons: `frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture, yang_mills_mass_gap`
- `game_equilibria` — Nash Equilibrium, Pareto, Minimax $\to$ downstream horizons: `frontier_arxiv`
- `diagonalization` — Self-Reference & Diagonalization $\to$ downstream horizons: `godel_incompleteness, p_vs_np`
- `order_lattice_theory` — Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets) $\to$ downstream horizons: `none`

### Highest-Leverage Blockers (Ranked by Target Horizon Reach)

| Blocker Node | Status | Downstream Targets Reached |
| --- | --- | --- |
| `topological_space` (Topological Space & Open Set Axioms) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt, yang_mills_mass_gap |
| `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) | `improving` | bsd_conjecture, goldbach_chen, hodge_conjecture, riemann_hypothesis, wiles_flt |
| `group_subgroup` (Group, Subgroup & Inverse Element) | `active_gap` | bsd_conjecture, hodge_conjecture, lean4_mathlib, wiles_flt, yang_mills_mass_gap |
| `ode_uniqueness` (ODE Uniqueness & Lipschitz Continuity) | `active_gap` | frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture, yang_mills_mass_gap |
| `eigen_spectral` (Eigenvalues & Spectral Decomposition) | `improving` | frontier_arxiv, navier_stokes, riemann_hypothesis, yang_mills_mass_gap |
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `active_gap` | bsd_conjecture, goldbach_chen, riemann_hypothesis |
| `diagonalization` (Self-Reference & Diagonalization) | `active_gap` | godel_incompleteness, p_vs_np |
| `expectation_linearity` (Random Variables & E[X] Linearity) | `improving` | frontier_arxiv, riemann_hypothesis |
| `graph_primitives` (Graph V, E, deg & Handshaking Lemma) | `improving` | frontier_arxiv, p_vs_np |
| `game_equilibria` (Nash Equilibrium, Pareto, Minimax) | `active_gap` | frontier_arxiv |
| `parity_invariant` (Parity & Invariant Proofs) | `active_gap` | lean4_mathlib |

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
| `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `wiles_flt` (Wiles's FLT: Galois, Elliptic Curves, Modular Forms) |
| `abel_ruffini_galois` (Abel-Ruffini Theorem & Galois Theory (1824/1832, Quintic)) | `classical_constructions_impossibility` (Angle Trisection, Doubling Cube & Squaring Circle (1837/1882)) |
| `goldbach_chen` (Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method)) | `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `lean4_mathlib` (Lean 4 & Mathlib Fluency) |
| `order_lattice_theory` (Order-Theoretic Lattice Theory (1890s-1930s, Join/Meet, Posets)) | `topological_space` (Topological Space & Open Set Axioms) |
| `euclidean_lattice_theory` (Euclidean Lattice Theory & Geometry of Numbers (1896/1982, LLL/SVP)) | `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `plane_geom` (Plane Geometry (Chords, Thales, Heron)) |
| `fractal_geometry` (Fractal Geometry & Hausdorff Dimension (1918/1975, Self-Similarity)) | `sigma_algebra_prob` (Sigma-Algebra F, Measure & Tail Bounds) |
| `kakeya_conjecture` (Kakeya Set Conjecture (Besicovitch Sets, Hausdorff Dimension, 1917/2025 R^3)) | `fourier_analysis` (Fourier Series & Transform (Harmonic Analysis)) |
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
