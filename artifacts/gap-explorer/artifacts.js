window.GAP_ARTIFACTS = {
  "note": "Optional layer: interactive artifacts under artifacts/ mapped to system concept IDs. Edit freely, then run `python scripts/validate_dag.py --sync`. Paths are relative to artifacts/.",
  "items": [
    {
      "id": "ode-plotter",
      "title": "ODE Plotter",
      "path": "ode-plotter/index.html",
      "kind": "simulator",
      "nodes": [
        "ode_uniqueness",
        "inverse_tangent_problems"
      ]
    },
    {
      "id": "cellular-automaton-2d",
      "title": "2D Cellular Automaton Simulator",
      "path": "2d_cellular_automaton_simulator.html",
      "kind": "simulator",
      "nodes": [
        "cellular_automata"
      ]
    },
    {
      "id": "euclid-elements-atlas",
      "title": "Euclid's Elements Deductive Atlas (Books I–XV)",
      "path": "euclid-atlas/index.html",
      "kind": "atlas",
      "nodes": [
        "plane_geom",
        "right_triangle_altitude",
        "non_euclidean_geom"
      ]
    },
    {
      "id": "constant-gaussian-curvature",
      "title": "Constant Gaussian Curvature Explorer",
      "path": "interactive_visual_im_cb255a34052a385a.html",
      "kind": "explorer",
      "nodes": [
        "theorema_egregium",
        "non_euclidean_geom",
        "manifolds_riemann"
      ]
    },
    {
      "id": "phyllotaxis-vogel-spiral",
      "title": "Phyllotaxis & Vogel's Spiral — Parastichy Analysis",
      "path": "phyllotaxis_vogel_s_spiral_parastichy_analysis.html",
      "kind": "analysis",
      "nodes": [
        "fractal_geometry",
        "de_moivre_complex"
      ]
    },
    {
      "id": "primes-ap-modular-matrix",
      "title": "Primes in Arithmetic Progressions — Modular Matrix",
      "path": "primes_in_arithmetic_progressions_modular_matrix_workbench.html",
      "kind": "workbench",
      "nodes": [
        "green_tao_theorem",
        "hp08_prime_number_problems",
        "analytic_number_theory",
        "mod_m_cycles"
      ]
    },
    {
      "id": "regular-polygons-heptadecagon",
      "title": "Regular Polygons & Heptadecagon (Gauss–Wantzel)",
      "path": "regular_polygons_heptadecagon_gauss_wantzel_overview_workbench.html",
      "kind": "workbench",
      "nodes": [
        "classical_constructions_impossibility",
        "abel_ruffini_galois",
        "greek01_angle_trisection",
        "de_moivre_complex"
      ]
    }
  ]
};
