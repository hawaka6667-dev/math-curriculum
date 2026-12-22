# ODE Plotter

**Version:** `v1.0.0`

A dependency-free browser application for exploring first-order ordinary
differential equations (ODEs) of the form

\[
\frac{dy}{dt}=f(t,y).
\]

Open `index.html` in a modern browser. The app includes:

- preset equations from growth, cooling, and forced-response models;
- a restricted expression parser for custom right-hand sides;
- fourth-order Runge-Kutta (RK4) numerical integration;
- a direction field, solution curve, and initial condition marker;
- automatic or manual vertical range;
- PNG export of the current plot.

The custom parser accepts `t`, `y`, `pi`, `e`, parentheses, `+`, `-`, `*`, `/`,
`^`, and the functions `sin`, `cos`, `tan`, `exp`, `log`, `sqrt`, and `abs`.

## Tests

With Node.js installed, run:

```text
node test.js
```
