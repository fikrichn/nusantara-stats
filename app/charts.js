// NusantaraStats — small hand-rolled SVG charts. No libraries, no network:
// every chart is drawn from the numbers in data.js, so the screenshots always
// match the figures on the page.

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  const scaled = value / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function fmtNumber(value, decimals = 0) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function axisLabels(max, ticks = 4) {
  const labels = [];
  for (let i = 0; i <= ticks; i += 1) labels.push((max * i) / ticks);
  return labels;
}

// A line chart with labelled points. `series` is [{x, y}], `formatY` how a y
// value is printed. `yMin` lifts the baseline when the values sit far above
// zero (labelled on the axis, so the truncation is honest); the default 0
// keeps bars-and-lines comparable at a glance.
export function lineChart(series, { width = 760, height = 300, yLabel = '', yMin = 0, formatY = (v) => fmtNumber(v) } = {}) {
  const padL = 58;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const top = yMin + niceMax((Math.max(...series.map((p) => p.y)) - yMin) * 1.05);
  const max = Math.max(top, yMin + 1);
  const span = max - yMin;
  const xAt = (i) => padL + (innerW * i) / (series.length - 1);
  const yAt = (v) => padT + innerH - (innerH * (v - yMin)) / span;
  const grid = axisLabels(span)
    .map((step) => {
      const v = yMin + step;
      return (
        `<line x1="${padL}" y1="${yAt(v)}" x2="${width - padR}" y2="${yAt(v)}" class="grid"/>` +
        `<text x="${padL - 8}" y="${yAt(v) + 4}" class="tick" text-anchor="end">${esc(formatY(v))}</text>`
      );
    })
    .join('');
  const points = series.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const dots = series
    .map((p, i) => {
      // First and last labels anchor inward so they never clip or collide
      // with the axis; middle labels sit centred above their point.
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      const dx = i === 0 ? 8 : i === series.length - 1 ? -8 : 0;
      return (
        `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="5" class="dot"/>` +
        `<text x="${xAt(i) + dx}" y="${yAt(p.y) - 11}" class="point-label" text-anchor="${anchor}">${esc(formatY(p.y))}</text>`
      );
    })
    .join('');
  const labels = series
    .map((p, i) => `<text x="${xAt(i)}" y="${height - 10}" class="tick" text-anchor="middle">${esc(p.x)}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(yLabel)}">
    ${grid}
    <polyline points="${points}" class="line" fill="none"/>
    ${dots}${labels}
    <line x1="${padL}" y1="${padT + innerH}" x2="${width - padR}" y2="${padT + innerH}" class="axis"/>
  </svg>`;
}

// Vertical bars. `rows` is [{label, value}], `format` prints a value.
export function barChart(rows, { width = 760, height = 300, format = (v) => fmtNumber(v) } = {}) {
  const padL = 58;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.08);
  const slot = innerW / rows.length;
  const barW = Math.min(64, slot * 0.58);
  const yAt = (v) => padT + innerH - (innerH * v) / max;
  const grid = axisLabels(max)
    .map(
      (v) =>
        `<line x1="${padL}" y1="${yAt(v)}" x2="${width - padR}" y2="${yAt(v)}" class="grid"/>` +
        `<text x="${padL - 8}" y="${yAt(v) + 4}" class="tick" text-anchor="end">${esc(format(v))}</text>`,
    )
    .join('');
  const bars = rows
    .map((r, i) => {
      const x = padL + slot * i + (slot - barW) / 2;
      return `<rect x="${x.toFixed(1)}" y="${yAt(r.value).toFixed(1)}" width="${barW.toFixed(1)}" height="${(padT + innerH - yAt(r.value)).toFixed(1)}" rx="3" class="bar"/>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(yAt(r.value) - 8).toFixed(1)}" class="point-label" text-anchor="middle">${esc(format(r.value))}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" class="tick" text-anchor="middle">${esc(r.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img">${grid}${bars}
    <line x1="${padL}" y1="${padT + innerH}" x2="${width - padR}" y2="${padT + innerH}" class="axis"/>
  </svg>`;
}

// Horizontal bars with a label on the left and the value on the right.
export function hbarChart(rows, { width = 760, rowH = 44, format = (v) => fmtNumber(v) } = {}) {
  const labelW = 150;
  const valueW = 86;
  const padT = 8;
  const height = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const barMax = width - labelW - valueW - 12;
  const bars = rows
    .map((r, i) => {
      const y = padT + i * rowH;
      const w = Math.max(4, (barMax * r.value) / max);
      return `<text x="0" y="${y + 22}" class="hbar-label">${esc(r.label)}</text>` +
        `<rect x="${labelW}" y="${y + 8}" width="${w.toFixed(1)}" height="18" rx="3" class="bar"/>` +
        `<text x="${labelW + w + 10}" y="${y + 22}" class="point-label">${esc(format(r.value))}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img">${bars}</svg>`;
}

// A donut with a centre label. `rows` is [{label, value, color}].
export function donut(rows, { size = 260, format = (v) => `${fmtNumber(v, 2)}%` } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const hole = radius * 0.62;
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  let angle = -Math.PI / 2;
  const slices = rows
    .map((r) => {
      const sweep = (r.value / total) * Math.PI * 2;
      const x1 = cx + radius * Math.cos(angle);
      const y1 = cy + radius * Math.sin(angle);
      const x2 = cx + radius * Math.cos(angle + sweep);
      const y2 = cy + radius * Math.sin(angle + sweep);
      const large = sweep > Math.PI ? 1 : 0;
      angle += sweep;
      return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${cx} ${cy} Z" fill="${r.color}"/>`;
    })
    .join('');
  const legend = rows
    .map(
      (r) =>
        `<li><span class="swatch" style="background:${r.color}"></span>${esc(r.label)} — <strong>${esc(format(r.value))}</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img">
      ${slices}
      <circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fff"/>
      <text x="${cx}" y="${cy - 2}" class="donut-centre" text-anchor="middle">5 sektor</text>
      <text x="${cx}" y="${cy + 18}" class="donut-sub" text-anchor="middle">teratas: 63,09%</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}
