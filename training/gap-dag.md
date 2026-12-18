# Gap Dependency Frontier (`gap-flow`)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`. For interactive visual browsing, open `artifacts/gap-explorer/index.html`.

## Computed `gap-flow` Frontier

### Unblocked `HORIZON` Nodes (Ready for Broad Scan)
- `eigen_spectral` — Eigenvalues & Spectral Decomposition (`Linear Algebra`)
- `calc_integration` *(unblocked once `improving` deps finish)* — Integration & Chain Rule

### Unblocked `ACTIVE GAP` Leaves (Ready for Direct Backfill)
- `abs_value` — Absolute Value |a - b| & Case Splits $\to$ downstream horizons: `frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt`
- `parity_invariant` — Parity & Invariant Proofs $\to$ downstream horizons: `lean4_mathlib`
- `mod_m_cycles` — Mod-m Power Cycles & FLT $\to$ downstream horizons: `godel_incompleteness, wiles_flt`
- `divisibility_prt` — Divisibility Reduction & PRT $\to$ downstream horizons: `godel_incompleteness, hodge_conjecture, riemann_hypothesis, wiles_flt`
- `quantifier_maps` — Quantifiers (∀/∃) & Inj/Surj/Bij $\to$ downstream horizons: `frontier_arxiv, general_relativity, godel_incompleteness, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt`
- `binomial_coeff` — Binomial Coefficient C(n, k) $\to$ downstream horizons: `none`
- `ordered_sample_space` — Ordered Equiprobable Sample Space $\to$ downstream horizons: `frontier_arxiv, riemann_hypothesis`
- `am_gm` — AM-GM & Algebraic Bounds $\to$ downstream horizons: `frontier_arxiv, riemann_hypothesis`
- `graph_primitives` — Graph V, E, deg & Handshaking Lemma $\to$ downstream horizons: `frontier_arxiv`
- `de_moivre_complex` — De Moivre's Theorem & Polar Complex Powers $\to$ downstream horizons: `hodge_conjecture, riemann_hypothesis, wiles_flt`
- `ivt_auxiliary` — IVT & Auxiliary Reduction g(x) = f(x) - x $\to$ downstream horizons: `frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt`

### Highest-Leverage Blockers (Ranked by Target Horizon Reach)

| Blocker Node | Status | Downstream Targets Reached |
| --- | --- | --- |
| `quantifier_maps` (Quantifiers (∀/∃) & Inj/Surj/Bij) | `active_gap` | frontier_arxiv, general_relativity, godel_incompleteness, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt |
| `topological_space` (Topological Space & Open Set Axioms) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, lean4_mathlib, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt |
| `abs_value` (Absolute Value \|a - b\| & Case Splits) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt |
| `ivt_auxiliary` (IVT & Auxiliary Reduction g(x) = f(x) - x) | `active_gap` | frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis, wiles_flt |
| `calc_power_rule` (Power Rule & Stationary Points) | `improving` | frontier_arxiv, general_relativity, hodge_conjecture, navier_stokes, poincare_conjecture, riemann_hypothesis |
| `divisibility_prt` (Divisibility Reduction & PRT) | `active_gap` | godel_incompleteness, hodge_conjecture, riemann_hypothesis, wiles_flt |
| `ode_uniqueness` (ODE Uniqueness & Lipschitz Continuity) | `active_gap` | frontier_arxiv, general_relativity, navier_stokes, poincare_conjecture |
| `de_moivre_complex` (De Moivre's Theorem & Polar Complex Powers) | `active_gap` | hodge_conjecture, riemann_hypothesis, wiles_flt |
| `group_subgroup` (Group, Subgroup & Inverse Element) | `active_gap` | hodge_conjecture, lean4_mathlib, wiles_flt |
| `am_gm` (AM-GM & Algebraic Bounds) | `active_gap` | frontier_arxiv, riemann_hypothesis |
| `expectation_linearity` (Random Variables & E[X] Linearity) | `active_gap` | frontier_arxiv, riemann_hypothesis |
| `inclusion_exclusion` (Inclusion-Exclusion Principle (IEP)) | `active_gap` | frontier_arxiv, riemann_hypothesis |
| `mod_m_cycles` (Mod-m Power Cycles & FLT) | `active_gap` | godel_incompleteness, wiles_flt |
| `ordered_sample_space` (Ordered Equiprobable Sample Space) | `active_gap` | frontier_arxiv, riemann_hypothesis |
| `game_equilibria` (Nash Equilibrium, Pareto, Minimax) | `active_gap` | frontier_arxiv |
| `graph_primitives` (Graph V, E, deg & Handshaking Lemma) | `active_gap` | frontier_arxiv |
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
| `analytic_number_theory` (Analytic Number Theory (ζ(s), π(x), Li(x), Big-O)) | `hilbert_functional` (Hilbert Spaces H & Functional Analysis) |
| `riemann_hypothesis` (Riemann Hypothesis (RH/GRH, √x Cancellation & GUE Spectrum)) | `eigen_spectral` (Eigenvalues & Spectral Decomposition) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `diagonalization` (Self-Reference & Diagonalization) |
| `zfc_set_theory` (ZFC Set Theory (Separation, AC/Zorn, Cardinals/Ordinals, CH)) | `topological_space` (Topological Space & Open Set Axioms) |
