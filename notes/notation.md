# Mathematical Notation & Font Semantics

Reference conventions for modern mathematics and research papers. Notes marked `HORIZON` below are unprobed concepts tracked in `training/gap-dag.md`.

| Command | Example | Character Support | Core Semantic Conventions |
| --- | --- | --- | --- |
| `\mathbf{...}` | $\mathbf{A, B, v, x, 0, 1}$ | Upper/lowercase Latin, digits | Euclidean vectors, matrices, tensors, bold constants ($\mathbf{I}, \mathbf{0}$). *Note: does not bold Greek letters—use `\boldsymbol{...}` / `\bm{...}` for $\boldsymbol{\theta}$.* |
| `\mathbb{...}` | $\mathbb{N, Z, Q, R, C, F, P, E}$ | Uppercase (`amssymb`) | Standard number systems, finite fields $\mathbb{F}_q$, projective space $\mathbb{P}^n$, expectation $\mathbb{E}$, probability $\mathbb{P}$ |
| `\mathcal{...}` | $\mathcal{A, B, C, F, H, L, O, P}$ | Uppercase | Set families (topology $\mathcal{T}$, $\sigma$-algebra $\mathcal{F}$, power set $\mathcal{P}$), Hilbert space $\mathcal{H}$, transforms ($\mathcal{F}, \mathcal{L}$), Big-$O$ $\mathcal{O}$ |
| `\mathscr{...}` | $\mathscr{A, B, C, F, L, O, S}$ | Uppercase (`mathrsfs`) | Sheaves in algebraic geometry ($\mathscr{O}_X, \mathscr{I}$), Schwartz space $\mathscr{S}$ *(convention varies with `\mathcal` by author)* |
| `\mathfrak{...}` | $\mathfrak{g, h, sl, so, p, m, a, c}$ | Upper/lowercase Latin, digits | Lie algebras ($\mathfrak{g}, \mathfrak{h}, \mathfrak{sl}_n$), prime/maximal ideals ($\mathfrak{p}, \mathfrak{m}$), $\mathfrak{Re}, \mathfrak{Im}$, continuum cardinality $\mathfrak{c}$ |
| `\mathsf{...}` | $\mathsf{Set, Grp, Top, P, NP, T}$ | Upper/lowercase Latin, digits | Categories ($\mathsf{Set}, \mathsf{Vect}_k$), complexity classes ($\mathsf{P, NP, BQP}$), type/logic constructors |
| `\|ψ⟩`, `⟨ψ\|` | $|\psi\rangle \in \mathbb{C}^d,\; |0\rangle,\; |1\rangle$ | Dirac Bra-Ket (`physics` / `\langle, \rangle`) | Ket $|\psi\rangle$ = column state vector in $\mathbb{C}^d$ (or $\mathcal{H}$); Bra $\langle\psi| = (|\psi\rangle)^\dagger$ = conjugate-transpose row dual |
| `U^\dagger` | $U^\dagger U = I,\; H^\dagger = H$ | `\dagger` (Hermitian adjoint) | Conjugate transpose ($\overline{U}^T$): **unitary** if $U^\dagger U = I$ (norm-preserving); **Hermitian** if $H^\dagger = H$ (real eigenvalues) |
| `\|\|\|ψ⟩\|\|` | $\||\psi\rangle\| = 1,\; |\alpha|^2 + |\beta|^2 = 1$ | `\lVert, \rVert` | Euclidean/$L^2$ norm of a complex vector; unit normalization enforces Born-rule probabilities $\Pr[\text{outcome } i] = |\alpha_i|^2$ summing to $1$ |
| `\pi(x), \operatorname{Li}(x), \zeta(s)` | $|\pi(x) - \operatorname{Li}(x)| = O(\sqrt{x}\log x)$ | Analytic number theory | Prime-counting function $\pi(x)$, offset logarithmic integral $\operatorname{Li}(x) = \int_2^x \frac{dt}{\ln t}$, Riemann zeta $\zeta(s)$, Big-$O$ asymptotic upper bound |
| `\aleph_0, \omega, \mathrm{ZFC}` | $\aleph_0 < \mathfrak{c} = 2^{\aleph_0},\; \omega$ | Set theory / transfinite | Countable cardinal $\aleph_0 = |\mathbb{N}|$, first infinite ordinal $\omega$ (order type), **ZFC** (Zermelo–Fraenkel + Choice **AC**), Continuum Hypothesis (**CH**: $\mathfrak{c} = \aleph_1$) |
| `hA` | $2A = \{a_1 + a_2 : a_i \in A\}$ | **`[DSL: additive combinatorics]`** | $h$-fold **sumset** (repeats allowed); **not** scalar multiplication $h \cdot A$ — context distinguishes them |
| `h^\wedge A` / `h × A` / `R_h(A)` | $2^\wedge \{1, 3\} = \{4\}$ | **`[DSL: additive combinatorics]`** | **restricted** $h$-fold sumset (pairwise distinct summands); author-dependent symbol (`^\wedge` most common in Tao–Vu; HHP 2003 / older papers also use $h \times A$ or $R_h(A)$) |
| `\underline{d}(S), \overline{d}(S)` | $\liminf \frac{\|S \cap [1,N]\|}{N}$ | **`[DSL: number theory / density]`** | **lower** and **upper asymptotic density** (uses universal `\liminf`/`\limsup` underneath) |
