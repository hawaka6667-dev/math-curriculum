"use strict";

const assert = require("node:assert/strict");
const { compileExpression, rk4 } = require("./solver.js");

const growth = compileExpression("y");
assert.equal(growth(0, 2), 2);
assert.ok(Math.abs(compileExpression("sin(pi/2)+abs(-3)")(0, 0) - 4) < 1e-12);
assert.ok(Math.abs(compileExpression("-2^2")(0, 0) - -4) < 1e-12);
assert.ok(Math.abs(compileExpression("2^3^2")(0, 0) - 512) < 1e-12);
assert.throws(() => compileExpression("alert(1)"), /Unknown symbol/);
assert.throws(() => compileExpression("y; process.exit()"), /Unsupported/);

const solution = rk4(growth, 0, 1, 1, 0.01);
assert.ok(Math.abs(solution.at(-1).y - Math.E) < 1e-8);
assert.throws(() => rk4(growth, 0, 1, 0, 0.01), /positive/);
assert.throws(() => rk4(() => 1 / 0, 0, 0, 1, 0.01), /diverged/);

console.log("ODE solver tests passed.");
