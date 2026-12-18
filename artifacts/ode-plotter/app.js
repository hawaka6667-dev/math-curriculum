(function () {
  "use strict";

  const presets = {
    growth: {
      title: "Exponential growth",
      expression: "y",
      y0: 1,
      duration: 5
    },
    cooling: {
      title: "Newton's law of cooling",
      expression: "-0.8*(y-20)",
      y0: 90,
      duration: 8
    },
    logistic: {
      title: "Logistic growth",
      expression: "y*(1-y/10)",
      y0: 1,
      duration: 10
    },
    forced: {
      title: "Forced response",
      expression: "sin(t)-0.3*y",
      y0: 0,
      duration: 18
    }
  };

  const elements = {
    preset: document.querySelector("#preset"),
    expression: document.querySelector("#expression"),
    expressionError: document.querySelector("#expression-error"),
    t0: document.querySelector("#t0"),
    y0: document.querySelector("#y0"),
    duration: document.querySelector("#duration"),
    stepSize: document.querySelector("#step-size"),
    yMin: document.querySelector("#y-min"),
    yMax: document.querySelector("#y-max"),
    autoRange: document.querySelector("#auto-range"),
    showField: document.querySelector("#show-field"),
    plotButton: document.querySelector("#plot-button"),
    exportButton: document.querySelector("#export-button"),
    zoomIn: document.querySelector("#zoom-in"),
    zoomOut: document.querySelector("#zoom-out"),
    zoomReset: document.querySelector("#zoom-reset"),
    canvas: document.querySelector("#plot"),
    emptyState: document.querySelector("#empty-state"),
    plotTitle: document.querySelector("#plot-title"),
    resultValue: document.querySelector("#result-value")
  };

  const PLOT_PADDING = { left: 64, right: 24, top: 22, bottom: 45 };
  const MAX_RK4_STEPS = 50000;

  let currentModel = null;
  let viewport = null;
  let resizeFrame = 0;
  let dragState = null;

  function getPlotMetrics(width, height) {
    return {
      plotWidth: width - PLOT_PADDING.left - PLOT_PADDING.right,
      plotHeight: height - PLOT_PADDING.top - PLOT_PADDING.bottom
    };
  }

  function numberFrom(input) {
    const raw = input.value.trim();
    const label = input.labels[0]?.textContent || "value";
    if (!raw) throw new Error(`"${label}" is required.`);
    const value = Number(raw);
    if (!Number.isFinite(value)) throw new Error(`"${label}" must be a finite number.`);
    return value;
  }

  function applyPreset(key) {
    const preset = presets[key];
    if (!preset) return;
    elements.expression.value = preset.expression;
    elements.y0.value = preset.y0;
    elements.duration.value = preset.duration;
    elements.plotTitle.textContent = preset.title;
    elements.expressionError.textContent = "";
  }

  function buildModel() {
    const f = ODE.compileExpression(elements.expression.value);
    const t0 = numberFrom(elements.t0);
    const y0 = numberFrom(elements.y0);
    const duration = numberFrom(elements.duration);
    const stepSize = numberFrom(elements.stepSize);
    const points = ODE.rk4(f, t0, y0, duration, stepSize);
    const sampleValues = points.map((point) => point.y);
    let yMin = Math.min(...sampleValues);
    let yMax = Math.max(...sampleValues);

    if (elements.autoRange.checked) {
      const padding = Math.max((yMax - yMin) * 0.12, 1);
      yMin -= padding;
      yMax += padding;
    } else {
      yMin = numberFrom(elements.yMin);
      yMax = numberFrom(elements.yMax);
      if (yMin >= yMax) throw new Error("Y maximum must be greater than Y minimum.");
    }

    return {
      f,
      points,
      tMin: t0,
      tMax: t0 + duration,
      yMin,
      yMax,
      stepsClamped: Math.ceil(duration / stepSize) > MAX_RK4_STEPS
    };
  }

  function draw() {
    if (!currentModel) return;
    const canvas = elements.canvas;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    renderPlot(context, rect.width, rect.height, { ...currentModel, ...viewport });
  }

  function renderPlot(context, width, height, model) {
    const { plotWidth, plotHeight } = getPlotMetrics(width, height);
    if (plotWidth <= 0 || plotHeight <= 0) return;
    const toX = (t) => PLOT_PADDING.left + (t - model.tMin) / (model.tMax - model.tMin) * plotWidth;
    const toY = (y) => PLOT_PADDING.top + (model.yMax - y) / (model.yMax - model.yMin) * plotHeight;

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#0b1018";
    context.fillRect(0, 0, width, height);
    drawGrid(context, model, toX, toY, width, height, PLOT_PADDING);

    context.save();
    context.beginPath();
    context.rect(PLOT_PADDING.left, PLOT_PADDING.top, plotWidth, plotHeight);
    context.clip();
    if (elements.showField.checked) {
      drawDirectionField(context, model, toX, toY);
    }
    drawSolution(context, model, toX, toY);
    drawInitialPoint(context, model, toX, toY);
    context.restore();
  }

  function niceTicks(min, max, targetCount) {
    const rawStep = (max - min) / targetCount;
    const magnitude = 10 ** Math.floor(Math.log10(rawStep));
    const normalized = rawStep / magnitude;
    const factor = normalized < 1.5 ? 1 : normalized < 3 ? 2 : normalized < 7 ? 5 : 10;
    const step = factor * magnitude;
    const first = Math.ceil(min / step) * step;
    const ticks = [];
    for (let value = first; value <= max + step * 0.001; value += step) {
      ticks.push(Math.abs(value) < step * 1e-10 ? 0 : value);
    }
    return ticks;
  }

  function formatTick(value) {
    const absolute = Math.abs(value);
    if (absolute >= 1000 || (absolute > 0 && absolute < 0.001)) return value.toExponential(1);
    return Number(value.toPrecision(5)).toString();
  }

  function drawGrid(context, model, toX, toY, width, height, padding) {
    const xTicks = niceTicks(model.tMin, model.tMax, Math.max(4, Math.floor(width / 100)));
    const yTicks = niceTicks(model.yMin, model.yMax, Math.max(4, Math.floor(height / 65)));

    context.lineWidth = 1;
    context.font = '11px "Segoe UI", sans-serif';
    context.fillStyle = "#7e8da1";
    for (const tick of xTicks) {
      const x = toX(tick);
      context.strokeStyle = "#202b3a";
      context.beginPath();
      context.moveTo(x, padding.top);
      context.lineTo(x, height - padding.bottom);
      context.stroke();
      context.textAlign = "center";
      context.fillText(formatTick(tick), x, height - 20);
    }
    for (const tick of yTicks) {
      const y = toY(tick);
      context.strokeStyle = "#202b3a";
      context.beginPath();
      context.moveTo(padding.left, y);
      context.lineTo(width - padding.right, y);
      context.stroke();
      context.textAlign = "right";
      context.fillText(formatTick(tick), padding.left - 10, y + 4);
    }

    context.strokeStyle = "#4a5870";
    context.beginPath();
    if (model.yMin <= 0 && model.yMax >= 0) {
      const y = toY(0);
      context.moveTo(padding.left, y);
      context.lineTo(width - padding.right, y);
    }
    if (model.tMin <= 0 && model.tMax >= 0) {
      const x = toX(0);
      context.moveTo(x, padding.top);
      context.lineTo(x, height - padding.bottom);
    }
    context.stroke();

    context.fillStyle = "#aab6c6";
    context.textAlign = "right";
    context.fillText("t", width - padding.right, height - 5);
    context.save();
    context.translate(16, padding.top);
    context.rotate(-Math.PI / 2);
    context.textAlign = "right";
    context.fillText("y", 0, 0);
    context.restore();
  }

  function drawDirectionField(context, model, toX, toY) {
    const columns = 21;
    const rows = 15;
    const segmentLength = 12;
    const pixelsPerT = (toX(model.tMax) - toX(model.tMin)) / (model.tMax - model.tMin);
    const pixelsPerY = (toY(model.yMin) - toY(model.yMax)) / (model.yMax - model.yMin);
    context.strokeStyle = "rgba(151, 167, 187, 0.46)";
    context.lineWidth = 1;

    for (let column = 0; column <= columns; column += 1) {
      const t = model.tMin + (model.tMax - model.tMin) * column / columns;
      for (let row = 0; row <= rows; row += 1) {
        const y = model.yMin + (model.yMax - model.yMin) * row / rows;
        const slope = model.f(t, y);
        if (!Number.isFinite(slope)) continue;
        const screenDy = -slope * pixelsPerY;
        const magnitude = Math.hypot(pixelsPerT, screenDy);
        const dx = pixelsPerT / magnitude * segmentLength / 2;
        const dy = screenDy / magnitude * segmentLength / 2;
        const x = toX(t);
        const py = toY(y);
        context.beginPath();
        context.moveTo(x - dx, py - dy);
        context.lineTo(x + dx, py + dy);
        context.stroke();
      }
    }
  }

  function drawSolution(context, model, toX, toY) {
    context.strokeStyle = "#64b5f6";
    context.lineWidth = 2.5;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.shadowColor = "rgba(100, 181, 246, 0.35)";
    context.shadowBlur = 8;
    context.beginPath();
    model.points.forEach((point, index) => {
      const x = toX(point.t);
      const y = toY(point.y);
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
    context.shadowBlur = 0;
  }

  function drawInitialPoint(context, model, toX, toY) {
    const first = model.points[0];
    context.fillStyle = "#ffb74d";
    context.strokeStyle = "#0b1018";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(toX(first.t), toY(first.y), 6, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }

  function plot() {
    try {
      currentModel = buildModel();
      resetViewport();
      const finalPoint = currentModel.points[currentModel.points.length - 1];
      elements.expressionError.textContent = "";
      elements.emptyState.hidden = true;
      elements.resultValue.textContent =
        `t = ${formatTick(finalPoint.t)}\ny = ${formatTick(finalPoint.y)}` +
        (currentModel.stepsClamped ? "\n(step capped at 50k)" : "");
      elements.resultValue.style.whiteSpace = "pre-line";
      if (elements.preset.value === "custom") {
        elements.plotTitle.textContent = `Custom: y' = ${elements.expression.value}`;
      }
      draw();
    } catch (error) {
      currentModel = null;
      elements.expressionError.textContent = error.message;
      elements.emptyState.textContent = error.message;
      elements.emptyState.hidden = false;
      elements.resultValue.textContent = "";
    }
  }

  function toggleRangeInputs() {
    const automatic = elements.autoRange.checked;
    elements.yMin.disabled = automatic;
    elements.yMax.disabled = automatic;
  }

  function resetViewport() {
    if (!currentModel) return;
    viewport = {
      tMin: currentModel.tMin,
      tMax: currentModel.tMax,
      yMin: currentModel.yMin,
      yMax: currentModel.yMax
    };
  }

  function zoomGraph(factor, anchorX = 0.5, anchorY = 0.5) {
    if (!currentModel || !viewport) return;
    const nextTSpan = (viewport.tMax - viewport.tMin) * factor;
    const nextYSpan = (viewport.yMax - viewport.yMin) * factor;
    const originalTSpan = currentModel.tMax - currentModel.tMin;
    const originalYSpan = currentModel.yMax - currentModel.yMin;
    if (nextTSpan < originalTSpan * 0.02 || nextTSpan > originalTSpan * 20) return;
    if (nextYSpan < originalYSpan * 0.02 || nextYSpan > originalYSpan * 20) return;

    const anchorT = viewport.tMin + (viewport.tMax - viewport.tMin) * anchorX;
    const anchorValue = viewport.yMax - (viewport.yMax - viewport.yMin) * anchorY;
    viewport = {
      tMin: anchorT - nextTSpan * anchorX,
      tMax: anchorT + nextTSpan * (1 - anchorX),
      yMin: anchorValue - nextYSpan * (1 - anchorY),
      yMax: anchorValue + nextYSpan * anchorY
    };
    draw();
  }

  function panGraph(clientX, clientY) {
    if (!dragState || !viewport) return;
    const rect = elements.canvas.getBoundingClientRect();
    const { plotWidth, plotHeight } = getPlotMetrics(rect.width, rect.height);
    if (plotWidth <= 0 || plotHeight <= 0) return;
    const tDelta = (clientX - dragState.clientX) / plotWidth *
      (dragState.viewport.tMax - dragState.viewport.tMin);
    const yDelta = (clientY - dragState.clientY) / plotHeight *
      (dragState.viewport.yMax - dragState.viewport.yMin);
    viewport = {
      tMin: dragState.viewport.tMin - tDelta,
      tMax: dragState.viewport.tMax - tDelta,
      yMin: dragState.viewport.yMin + yDelta,
      yMax: dragState.viewport.yMax + yDelta
    };
    draw();
  }

  elements.preset.addEventListener("change", () => {
    applyPreset(elements.preset.value);
    if (elements.preset.value !== "custom") plot();
  });
  elements.expression.addEventListener("input", () => {
    elements.preset.value = "custom";
  });
  elements.autoRange.addEventListener("change", () => {
    toggleRangeInputs();
    plot();
  });
  elements.showField.addEventListener("change", draw);
  elements.zoomIn.addEventListener("click", () => zoomGraph(0.8));
  elements.zoomOut.addEventListener("click", () => zoomGraph(1.25));
  elements.zoomReset.addEventListener("click", () => {
    resetViewport();
    draw();
  });
  elements.canvas.addEventListener("wheel", (event) => {
    if (!currentModel) return;
    event.preventDefault();
    const rect = elements.canvas.getBoundingClientRect();
    const { plotWidth, plotHeight } = getPlotMetrics(rect.width, rect.height);
    if (plotWidth <= 0 || plotHeight <= 0) return;
    const anchorX = Math.max(0, Math.min(1,
      (event.clientX - rect.left - PLOT_PADDING.left) / plotWidth));
    const anchorY = Math.max(0, Math.min(1,
      (event.clientY - rect.top - PLOT_PADDING.top) / plotHeight));
    zoomGraph(event.deltaY < 0 ? 0.85 : 1 / 0.85, anchorX, anchorY);
  }, { passive: false });
  elements.canvas.addEventListener("dblclick", (event) => {
    if (!viewport) return;
    const rect = elements.canvas.getBoundingClientRect();
    const { plotWidth, plotHeight } = getPlotMetrics(rect.width, rect.height);
    if (plotWidth <= 0 || plotHeight <= 0) return;
    const fractionX = Math.max(0, Math.min(1,
      (event.clientX - rect.left - PLOT_PADDING.left) / plotWidth));
    const fractionY = Math.max(0, Math.min(1,
      (event.clientY - rect.top - PLOT_PADDING.top) / plotHeight));
    const t = viewport.tMin + fractionX * (viewport.tMax - viewport.tMin);
    const y = viewport.yMax - fractionY * (viewport.yMax - viewport.yMin);
    elements.t0.value = Number(t.toPrecision(7));
    elements.y0.value = Number(y.toPrecision(7));
    plot();
  });
  elements.canvas.addEventListener("pointerdown", (event) => {
    if (!viewport || event.button !== 0) return;
    dragState = {
      clientX: event.clientX,
      clientY: event.clientY,
      viewport: { ...viewport }
    };
    elements.canvas.setPointerCapture(event.pointerId);
    elements.canvas.classList.add("is-dragging");
  });
  elements.canvas.addEventListener("pointermove", (event) => {
    if (!dragState) return;
    panGraph(event.clientX, event.clientY);
  });
  elements.canvas.addEventListener("pointerup", (event) => {
    if (!dragState) return;
    dragState = null;
    elements.canvas.releasePointerCapture(event.pointerId);
    elements.canvas.classList.remove("is-dragging");
  });
  elements.canvas.addEventListener("pointercancel", () => {
    dragState = null;
    elements.canvas.classList.remove("is-dragging");
  });
  elements.plotButton.addEventListener("click", plot);
  elements.exportButton.addEventListener("click", () => {
    if (!currentModel) return;
    const link = document.createElement("a");
    link.download = "ode-plot.png";
    link.href = elements.canvas.toDataURL("image/png");
    link.click();
  });
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(draw);
  });
  document.querySelectorAll("input[type='number']").forEach((input) => {
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") plot();
    });
  });
  elements.expression.addEventListener("keydown", (event) => {
    if (event.key === "Enter") plot();
  });

  applyPreset("growth");
  toggleRangeInputs();
  requestAnimationFrame(plot);
})();
