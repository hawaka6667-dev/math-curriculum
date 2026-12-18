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
