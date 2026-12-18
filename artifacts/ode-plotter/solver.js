(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.ODE = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class ExpressionParser {
    constructor(source) {
      this.source = source;
      this.tokens = this.tokenize(source);
      this.index = 0;
    }

    tokenize(source) {
      const tokens = [];
      let offset = 0;
      while (offset < source.length) {
        const rest = source.slice(offset);
        const whitespace = rest.match(/^\s+/);
        if (whitespace) {
          offset += whitespace[0].length;
          continue;
        }
        const number = rest.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
        if (number) {
          tokens.push({ type: "number", value: Number(number[0]) });
          offset += number[0].length;
          continue;
        }
        const identifier = rest.match(/^[A-Za-z]+/);
        if (identifier) {
          tokens.push({ type: "identifier", value: identifier[0] });
          offset += identifier[0].length;
          continue;
        }
        if ("+-*/^()".includes(rest[0])) {
          tokens.push({ type: rest[0], value: rest[0] });
          offset += 1;
          continue;
        }
        throw new Error(`Unsupported character "${rest[0]}"`);
      }
      tokens.push({ type: "eof", value: "" });
      return tokens;
    }

    parse() {
      const expression = this.parseAddSubtract();
      if (this.peek().type !== "eof") {
        throw new Error(`Unexpected token "${this.peek().value}"`);
      }
      return expression;
    }

    peek() {
      return this.tokens[this.index];
    }

    take() {
      return this.tokens[this.index++];
    }

    match(type) {
      if (this.peek().type !== type) return false;
      this.index += 1;
      return true;
    }

    parseAddSubtract() {
      let node = this.parseMultiplyDivide();
      while (["+", "-"].includes(this.peek().type)) {
        const operator = this.take().type;
        node = this.binary(operator, node, this.parseMultiplyDivide());
      }
      return node;
    }

    parseMultiplyDivide() {
      let node = this.parseUnary();
      while (["*", "/"].includes(this.peek().type)) {
        const operator = this.take().type;
        node = this.binary(operator, node, this.parseUnary());
      }
      return node;
    }

    parseUnary() {
      if (this.match("+")) return this.parseUnary();
      if (this.match("-")) {
        const value = this.parseUnary();
        return (t, y) => -value(t, y);
      }
      return this.parsePower();
    }

    parsePower() {
      const base = this.parsePrimary();
      if (this.match("^")) {
        const exponent = this.parseUnary();
        return (t, y) => base(t, y) ** exponent(t, y);
      }
      return base;
    }

    parsePrimary() {
      const token = this.take();
      if (token.type === "number") return () => token.value;
      if (token.type === "identifier") return this.parseIdentifier(token.value);
      if (token.type === "(") {
        const expression = this.parseAddSubtract();
        if (!this.match(")")) throw new Error('Missing closing ")"');
        return expression;
      }
      throw new Error(`Expected a number, variable, function, or "("`);
    }

    parseIdentifier(name) {
      if (name === "t") return (t) => t;
      if (name === "y") return (_t, y) => y;
      if (name === "pi") return () => Math.PI;
      if (name === "e") return () => Math.E;

      const functions = {
        sin: Math.sin,
        cos: Math.cos,
        tan: Math.tan,
        exp: Math.exp,
        log: Math.log,
        sqrt: Math.sqrt,
        abs: Math.abs
      };
      const fn = functions[name];
      if (!fn) throw new Error(`Unknown symbol "${name}"`);
      if (!this.match("(")) throw new Error(`Expected "(" after "${name}"`);
      const argument = this.parseAddSubtract();
      if (!this.match(")")) throw new Error(`Missing ")" after "${name}"`);
      return (t, y) => fn(argument(t, y));
    }

    binary(operator, left, right) {
      if (operator === "+") return (t, y) => left(t, y) + right(t, y);
      if (operator === "-") return (t, y) => left(t, y) - right(t, y);
      if (operator === "*") return (t, y) => left(t, y) * right(t, y);
      return (t, y) => left(t, y) / right(t, y);
    }
  }

  function compileExpression(source) {
    if (!source.trim()) throw new Error("Enter a right-hand side.");
    return new ExpressionParser(source).parse();
  }

  function rk4(f, t0, y0, duration, maxStep) {
    if (![t0, y0, duration, maxStep].every(Number.isFinite)) {
      throw new Error("All initial values must be finite numbers.");
    }
    if (duration <= 0) throw new Error("Time span must be positive.");
    if (maxStep <= 0) throw new Error("RK4 step h must be positive.");

    const count = Math.min(50000, Math.max(1, Math.ceil(duration / maxStep)));
    const step = duration / count;
    const points = [{ t: t0, y: y0 }];
    let t = t0;
    let y = y0;

    for (let index = 0; index < count; index += 1) {
      const k1 = f(t, y);
      const k2 = f(t + step / 2, y + step * k1 / 2);
      const k3 = f(t + step / 2, y + step * k2 / 2);
      const k4 = f(t + step, y + step * k3);
      y += step * (k1 + 2 * k2 + 2 * k3 + k4) / 6;
      t += step;
      if (!Number.isFinite(y) || !Number.isFinite(t)) {
        throw new Error(`Numerical solution diverged at t ≈ ${t.toFixed(3)}.`);
      }
      points.push({ t, y });
    }
    return points;
  }

  return { compileExpression, rk4 };
});
