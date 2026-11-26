// Hand-written SVG charts. No library, no network. Every function takes
// plain data and returns an SVG string; the router inserts it as markup.

export function fmt(n, decimals = 0) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtSigned(n, decimals = 2) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return (n > 0 ? "+" : "") + fmt(n, decimals);
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Vertical bars. values: [{label, value}], value may be negative.
// All-positive series sit on a bottom baseline; a series with any
// negative value keeps a centred zero line.
export function barChart(values, { height = 260, format = (v) => fmt(v, 2), zeroLine = true } = {}) {
  const w = 640;
  const padL = 8, padR = 8, padT = 26, padB = 28;
  const plotH = height - padT - padB;
  const plotW = w - padL - padR;
  const max = Math.max(...values.map((v) => Math.abs(v.value)), 0.0001);
  const allPositive = values.every((v) => v.value >= 0);
  const slot = plotW / values.length;
  const barW = Math.min(44, slot * 0.62);
  const y0 = allPositive ? padT + plotH : padT + plotH / 2;
  const scale = (plotH / (allPositive ? max : max * 2)) * 0.92;
  let s = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart">`;
  s += `<line class="gridline" x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}"/>`;
  if (zeroLine) s += `<line class="axis" x1="${padL}" y1="${y0}" x2="${w - padR}" y2="${y0}"/>`;
  for (const [i, v] of values.entries()) {
    const cx = padL + slot * i + slot / 2;
    const h = Math.abs(v.value) * scale;
    const y = v.value >= 0 ? y0 - h : y0;
    const cls = v.value < 0 ? "bar-neg" : "bar";
    s += `<rect class="${cls}" x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${Math.max(h, 1.5).toFixed(1)}"/>`;
    s += `<text class="value-label" x="${cx.toFixed(1)}" y="${(v.value >= 0 ? y - 6 : y + h + 14).toFixed(1)}" text-anchor="middle">${esc(format(v.value))}</text>`;
    s += `<text class="tick-label" x="${cx.toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle">${esc(v.label)}</text>`;
  }
  return s + "</svg>";
}

// Horizontal bars. values: [{label, value, note?}] sorted by caller.
export function hbarChart(values, { height = null, format = (v) => fmt(v, 1), maxValue = null } = {}) {
  const w = 640;
  const rowH = 30;
  const h = height ?? (values.length * rowH + 16);
  const labelW = 168;
  const padR = 64;
  const max = maxValue ?? Math.max(...values.map((v) => v.value), 0.0001);
  const plotW = w - labelW - padR;
  let s = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart">`;
  for (const [i, v] of values.entries()) {
    const y = 8 + i * rowH;
    const bw = Math.max((v.value / max) * plotW, 2);
    s += `<text class="cat-label" x="0" y="${(y + 15).toFixed(1)}">${esc(v.label)}</text>`;
    s += `<rect class="bar" x="${labelW}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="18"/>`;
    s += `<text class="value-label" x="${(labelW + bw + 8).toFixed(1)}" y="${(y + 14).toFixed(1)}">${esc(format(v.value))}${v.note ? ` <tspan class="tick-label">${esc(v.note)}</tspan>` : ""}</text>`;
  }
  return s + "</svg>";
}

// Line chart with area fill. points: [{x, y}] where x is a label.
export function lineChart(points, { height = 260, format = (v) => fmt(v, 2), yMin = null, yMax = null, step = false } = {}) {
  const w = 640;
  const padL = 52, padR = 16, padT = 26, padB = 28;
  const plotW = w - padL - padR;
  const plotH = height - padT - padB;
  const ys = points.map((p) => p.y);
  const lo = yMin ?? Math.min(...ys);
  const hi = yMax ?? Math.max(...ys);
  const span = Math.max(hi - lo, 0.0001);
  const xAt = (i) => padL + (plotW * i) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + plotH - ((v - lo) / span) * plotH;
  const gridVals = [lo, lo + span / 2, hi];
  let s = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart">`;
  for (const g of gridVals) {
    s += `<line class="gridline" x1="${padL}" y1="${yAt(g).toFixed(1)}" x2="${w - padR}" y2="${yAt(g).toFixed(1)}"/>`;
    s += `<text class="tick-label" x="${(padL - 8).toFixed(1)}" y="${(yAt(g) + 3).toFixed(1)}" text-anchor="end">${esc(format(g))}</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  const area = `${line} L${xAt(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  s += `<path class="area-path" d="${area}"/>`;
  s += `<path class="line-path" d="${line}"/>`;
  for (const [i, p] of points.entries()) {
    s += `<circle class="dot" cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.5"/>`;
    const vAnchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const vX = i === 0 ? Math.max(xAt(i), padL) : i === points.length - 1 ? Math.min(xAt(i), w - padR) : xAt(i);
    s += `<text class="value-label" x="${vX.toFixed(1)}" y="${(yAt(p.y) - 9).toFixed(1)}" text-anchor="${vAnchor}">${esc(format(p.y))}</text>`;
    const tAnchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const tX = i === 0 ? padL : i === points.length - 1 ? w - padR : xAt(i);
    s += `<text class="tick-label" x="${tX.toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="${tAnchor}">${esc(p.x)}</text>`;
  }
  return s + "</svg>";
}
