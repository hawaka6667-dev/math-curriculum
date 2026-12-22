# Landau's 4 Problems (1912)

> Auto-generated from `training/gap-graph.json` by `scripts/validate_dag.py --sync`; do not edit by hand. Each problem is a `reading`-depth node placed by its real prerequisites (the number is historical metadata only; umbrella: `none`).

*Readiness* = share of a problem's transitive prerequisites currently `pass`/`resolved`. *Next* lists unmet prerequisites whose own prerequisites are all met, i.e. what to learn next on the way there.

## Readiness

| # | Problem | Historical state | Readiness | Next |
| --- | --- | --- | --- | --- |
| 1 | Goldbach Conjecture & Chen's Theorem (1742/1966, Sieve Method) | open | 8/10 (80%) | `de_moivre_complex` |
| 2 | Twin Prime Conjecture | partial | 8/10 (80%) | `de_moivre_complex` |
| 3 | Legendre's Conjecture (Primes Between n^2 and (n+1)^2) | open | 8/10 (80%) | `de_moivre_complex` |
| 4 | Primes of the Form n^2 + 1 | open | 8/10 (80%) | `de_moivre_complex` |

## Outcomes

- **L1** — Open: every even integer > 2 is a sum of two primes; Chen proved every sufficiently large even integer is p + P_2. *Key names: Christian Goldbach (1742), Chen Jingrun (1966).*
- **L2** (2013) — Infinitely many prime gaps <= 246 are proved; the exact gap 2 remains open. *Key names: Yitang Zhang (2013), Maynard–Tao (2013).*
- **L3** — Open: whether a prime always lies strictly between n^2 and (n+1)^2 for every positive integer n. *Key names: Adrien-Marie Legendre (1798).*
- **L4** — Open: whether infinitely many primes take the form n^2 + 1; Iwaniec proved infinitely many P_2 values. *Key names: Euler, Landau (1912), Iwaniec (1978).*

## Historical state legend

- `solved` — settled under the standard reading of the problem (the answer may be negative).
- `independent` — shown to be neither provable nor refutable from the standard axioms.
- `partial` — a major case is settled; the general problem is not.
- `open` — unsolved.
- `vague` — too loosely posed, or programmatic, to call solved.
