/**
 * Pure TypeScript SVG Diagram Generators for Geometry & Analytic Math
 * Zero external dependencies, accessible <title> and <desc>, crisp vector math.
 */

function escapeXml(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function fmt(n: number, decimals = 2): string {
  const fixed = Number(n.toFixed(decimals));
  return Object.is(fixed, -0) ? '0' : String(fixed);
}

export interface RightTriangleSvgOptions {
  a: number | string;
  b: number | string;
  c?: number | string;
  angleDeg?: number;
  labels?: {
    A?: string;
    B?: string;
    C?: string;
    a?: string;
    b?: string;
    c?: string;
    angle?: string;
  };
  title?: string;
  desc?: string;
}

export function createRightTriangleSvg(options: RightTriangleSvgOptions): string {
  const numA = typeof options.a === 'number' && options.a > 0 ? options.a : 3;
  const numB = typeof options.b === 'number' && options.b > 0 ? options.b : 4;
  const ratio = Math.min(Math.max(numA / numB, 0.35), 2.2);

  const maxW = 220;
  const maxH = 155;
  let drawW = maxW;
  let drawH = drawW * ratio;
  if (drawH > maxH) {
    drawH = maxH;
    drawW = drawH / ratio;
  }

  const x0 = Math.round((360 - drawW) / 2);
  const y0 = 215; // bottom-left (right angle vertex B)
  const xA = x0;
  const yA = Math.round(y0 - drawH); // top-left vertex A
  const xC = Math.round(x0 + drawW);
  const yC = y0; // bottom-right vertex C

  const labelA = options.labels?.A ?? 'A';
  const labelB = options.labels?.B ?? 'B';
  const labelC = options.labels?.C ?? 'C';
  const sideA = options.labels?.a ?? String(options.a);
  const sideB = options.labels?.b ?? String(options.b);
  const sideC =
    options.labels?.c ??
    (options.c !== undefined
      ? String(options.c)
      : typeof options.a === 'number' && typeof options.b === 'number'
        ? fmt(Math.hypot(options.a, options.b))
        : '?');

  const sq = 16;
  const midHypX = (xA + xC) / 2;
  const midHypY = (yA + yC) / 2;

  let angleMarkup = '';
  if (options.angleDeg !== undefined || options.labels?.angle) {
    const r = 32;
    const rad = Math.atan2(drawH, drawW);
    const arcX = xC - r * Math.cos(rad);
    const arcY = yC - r * Math.sin(rad);
    const angleText = options.labels?.angle ?? `${options.angleDeg}°`;
    const textX = xC - (r + 18) * Math.cos(rad / 2);
    const textY = yC - (r + 14) * Math.sin(rad / 2) + 4;
    angleMarkup = `
  <path d="M ${fmt(xC - r)} ${yC} A ${r} ${r} 0 0 1 ${fmt(arcX)} ${fmt(arcY)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="${fmt(textX)}" y="${fmt(textY)}" font-size="13" fill="#1d4ed8" text-anchor="middle">${escapeXml(angleText)}</text>`;
  }

  const title = options.title ?? 'Dik Üçgen Diyagramı';
  const desc =
    options.desc ??
    `Dik kenarları ${sideA} ve ${sideB}, hipotenüsü ${sideC} olan ${labelA}${labelB}${labelC} dik üçgeni.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="360" height="260" fill="#ffffff"/>
  <polygon points="${xA},${yA} ${x0},${y0} ${xC},${yC}" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
  <polyline points="${x0},${y0 - sq} ${x0 + sq},${y0 - sq} ${x0 + sq},${y0}" fill="none" stroke="#1e293b" stroke-width="1.6"/>
  <circle cx="${x0 + sq / 2}" cy="${y0 - sq / 2}" r="1.6" fill="#1e293b"/>${angleMarkup}
  <text x="${xA - 12}" y="${yA - 6}" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="end">${escapeXml(labelA)}</text>
  <text x="${x0 - 12}" y="${y0 + 16}" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="end">${escapeXml(labelB)}</text>
  <text x="${xC + 10}" y="${yC + 16}" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="start">${escapeXml(labelC)}</text>
  <text x="${x0 - 14}" y="${fmt((yA + y0) / 2 + 5)}" font-size="14" fill="#0f172a" text-anchor="end">${escapeXml(sideA)}</text>
  <text x="${fmt((x0 + xC) / 2)}" y="${y0 + 24}" font-size="14" fill="#0f172a" text-anchor="middle">${escapeXml(sideB)}</text>
  <text x="${fmt(midHypX + 14)}" y="${fmt(midHypY - 10)}" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="start">${escapeXml(sideC)}</text>
</svg>`;
}

export interface UnitCircleSvgOptions {
  angleDeg: number;
  showSin?: boolean;
  showCos?: boolean;
  showTan?: boolean;
  showCot?: boolean;
  showQuadrants?: boolean;
  title?: string;
  desc?: string;
}

export function createUnitCircleSvg(options: UnitCircleSvgOptions): string {
  const deg = ((options.angleDeg % 360) + 360) % 360;
  const rad = (deg * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const sinVal = Math.sin(rad);

  const cx = 180;
  const cy = 165;
  const R = 105;

  const px = cx + R * cosVal;
  const py = cy - R * sinVal;

  const showSin = options.showSin ?? true;
  const showCos = options.showCos ?? true;
  const showTan = options.showTan ?? false;
  const showCot = options.showCot ?? false;
  const showQuadrants = options.showQuadrants ?? true;

  // Angle arc
  const arcR = 28;
  const largeArc = deg > 180 ? 1 : 0;
  const arcEndX = cx + arcR * cosVal;
  const arcEndY = cy - arcR * sinVal;
  const midRad = rad / 2;
  const angleLabelX = cx + (arcR + 15) * Math.cos(midRad);
  const angleLabelY = cy - (arcR + 15) * Math.sin(midRad) + 4;

  let projections = '';
  if (showCos) {
    projections += `
  <line x1="${cx}" y1="${cy}" x2="${fmt(px)}" y2="${cy}" stroke="#2563eb" stroke-width="3"/>
  <line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(px)}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${fmt((cx + px) / 2)}" y="${sinVal >= 0 ? cy + 16 : cy - 8}" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">cos θ = ${fmt(cosVal)}</text>`;
  }
  if (showSin) {
    projections += `
  <line x1="${fmt(px)}" y1="${cy}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="#dc2626" stroke-width="3"/>
  <line x1="${cx}" y1="${fmt(py)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cosVal >= 0 ? fmt(px + 8) : fmt(px - 8)}" y="${fmt((cy + py) / 2 + 4)}" font-size="12" font-weight="bold" fill="#b91c1c" text-anchor="${cosVal >= 0 ? 'start' : 'end'}">sin θ = ${fmt(sinVal)}</text>`;
  }

  if (showTan && Math.abs(cosVal) > 0.08) {
    const tanVal = sinVal / cosVal;
    const clampedTan = Math.max(-1.4, Math.min(1.4, tanVal));
    const tanY = cy - R * clampedTan;
    projections += `
  <line x1="${cx + R}" y1="${cy - 130}" x2="${cx + R}" y2="${cy + 130}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="${cx + R}" y1="${cy}" x2="${cx + R}" y2="${fmt(tanY)}" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="${fmt(px)}" y1="${fmt(py)}" x2="${cx + R}" y2="${fmt(tanY)}" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,3"/>`;
  }

  if (showCot && Math.abs(sinVal) > 0.08) {
    const cotVal = cosVal / sinVal;
    const clampedCot = Math.max(-1.4, Math.min(1.4, cotVal));
    const cotX = cx + R * clampedCot;
    projections += `
  <line x1="${cx - 135}" y1="${cy - R}" x2="${cx + 135}" y2="${cy - R}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="${cx}" y1="${cy - R}" x2="${fmt(cotX)}" y2="${cy - R}" stroke="#9333ea" stroke-width="2.5"/>
  <line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(cotX)}" y2="${cy - R}" stroke="#9333ea" stroke-width="1.2" stroke-dasharray="3,3"/>`;
  }

  const quadrants = showQuadrants
    ? `
  <text x="${cx + 78}" y="${cy - 78}" font-size="11" fill="#64748b">I</text>
  <text x="${cx - 86}" y="${cy - 78}" font-size="11" fill="#64748b">II</text>
  <text x="${cx - 88}" y="${cy + 88}" font-size="11" fill="#64748b">III</text>
  <text x="${cx + 76}" y="${cy + 88}" font-size="11" fill="#64748b">IV</text>`
    : '';

  const title = options.title ?? `Birim Çember (θ = ${fmt(deg, 1)}°)`;
  const desc =
    options.desc ??
    `Birim çember üzerinde θ = ${fmt(deg, 1)} derece açısı için cos θ = ${fmt(cosVal)} ve sin θ = ${fmt(sinVal)} izdüşümleri.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 330" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="360" height="330" fill="#ffffff"/>
  <line x1="25" y1="${cy}" x2="335" y2="${cy}" stroke="#475569" stroke-width="1.5"/>
  <line x1="${cx}" y1="20" x2="${cx}" y2="310" stroke="#475569" stroke-width="1.5"/>
  <polygon points="335,${cy} 327,${cy - 4} 327,${cy + 4}" fill="#475569"/>
  <polygon points="${cx},20 ${cx - 4},28 ${cx + 4},28" fill="#475569"/>
  <text x="338" y="${cy + 4}" font-size="12" fill="#334155">x</text>
  <text x="${cx + 8}" y="26" font-size="12" fill="#334155">y</text>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#1e293b" stroke-width="2"/>${quadrants}
  <text x="${cx + R + 5}" y="${cy + 13}" font-size="11" fill="#475569">1</text>
  <text x="${cx - R - 14}" y="${cy + 13}" font-size="11" fill="#475569">-1</text>
  <text x="${cx + 6}" y="${cy - R - 5}" font-size="11" fill="#475569">1</text>
  <text x="${cx + 6}" y="${cy + R + 13}" font-size="11" fill="#475569">-1</text>${
    deg > 0
      ? `
  <path d="M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${fmt(arcEndX)} ${fmt(arcEndY)}" fill="none" stroke="#0f766e" stroke-width="1.8"/>
  <text x="${fmt(angleLabelX)}" y="${fmt(angleLabelY)}" font-size="11" fill="#0f766e" text-anchor="middle">${fmt(deg, 0)}°</text>`
      : ''
  }${projections}
  <line x1="${cx}" y1="${cy}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="#0f172a" stroke-width="2.2"/>
  <circle cx="${fmt(px)}" cy="${fmt(py)}" r="4.5" fill="#0f172a"/>
  <text x="${cosVal >= 0 ? fmt(px + 7) : fmt(px - 7)}" y="${sinVal >= 0 ? fmt(py - 8) : fmt(py + 15)}" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="${cosVal >= 0 ? 'start' : 'end'}">P(${fmt(cosVal)}, ${fmt(sinVal)})</text>
</svg>`;
}

export interface ParabolaSvgOptions {
  a: number;
  b: number;
  c: number;
  showVertex?: boolean;
  showRoots?: boolean;
  showAxisOfSymmetry?: boolean;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  title?: string;
  desc?: string;
}

export function createParabolaSvg(options: ParabolaSvgOptions): string {
  const a = options.a === 0 ? 1 : options.a;
  const { b, c } = options;
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  const delta = b * b - 4 * a * c;

  const spanX = Math.max(6, Math.abs(vx) + 4);
  const xMin = options.xMin ?? Math.floor(vx - spanX);
  const xMax = options.xMax ?? Math.ceil(vx + spanX);

  const ySamples = [vy, c, a * xMin * xMin + b * xMin + c, a * xMax * xMax + b * xMax + c];
  const minSample = Math.min(...ySamples, -2);
  const maxSample = Math.max(...ySamples, 2);
  const yPad = Math.max(2, (maxSample - minSample) * 0.15);
  const yMin = options.yMin ?? Math.max(-30, Math.floor(Math.min(vy - 3, minSample - yPad)));
  const yMax = options.yMax ?? Math.min(30, Math.ceil(Math.max(vy + 3, maxSample + yPad)));

  const W = 380;
  const H = 280;
  const pad = 32;
  const mapX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const mapY = (y: number) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);

  const points: string[] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    const y = a * x * x + b * x + c;
    if (y >= yMin - 2 && y <= yMax + 2) {
      points.push(`${fmt(mapX(x))},${fmt(mapY(y))}`);
    }
  }

  const axisX = mapY(0);
  const axisY = mapX(0);
  const showXAxis = axisX >= pad && axisX <= H - pad;
  const showYAxis = axisY >= pad && axisY <= W - pad;

  const showVertex = options.showVertex ?? true;
  const showRoots = options.showRoots ?? true;
  const showSym = options.showAxisOfSymmetry ?? true;

  let annotations = '';
  if (showSym) {
    const sx = mapX(vx);
    annotations += `
  <line x1="${fmt(sx)}" y1="${pad}" x2="${fmt(sx)}" y2="${H - pad}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>`;
  }

  if (showVertex && vy >= yMin && vy <= yMax) {
    const sx = mapX(vx);
    const sy = mapY(vy);
    annotations += `
  <circle cx="${fmt(sx)}" cy="${fmt(sy)}" r="4.5" fill="#dc2626"/>
  <text x="${fmt(sx + 8)}" y="${fmt(a > 0 ? sy + 16 : sy - 10)}" font-size="12" font-weight="bold" fill="#b91c1c">T(${fmt(vx)}, ${fmt(vy)})</text>`;
  }

  if (showRoots && delta >= 0) {
    const sqrtD = Math.sqrt(delta);
    const roots = delta === 0 ? [vx] : [(-b - sqrtD) / (2 * a), (-b + sqrtD) / (2 * a)];
    roots.forEach((rx, idx) => {
      if (rx >= xMin && rx <= xMax && showXAxis) {
        const sx = mapX(rx);
        annotations += `
  <circle cx="${fmt(sx)}" cy="${fmt(axisX)}" r="4" fill="#2563eb"/>
  <text x="${fmt(sx)}" y="${fmt(axisX + (idx % 2 === 0 ? 16 : -8))}" font-size="11" fill="#1d4ed8" text-anchor="middle">${fmt(rx)}</text>`;
      }
    });
  }

  const eqLabel = `y = ${a === 1 ? '' : a === -1 ? '-' : fmt(a)}x²${b === 0 ? '' : b > 0 ? ` + ${fmt(b)}x` : ` - ${fmt(Math.abs(b))}x`}${c === 0 ? '' : c > 0 ? ` + ${fmt(c)}` : ` - ${fmt(Math.abs(c))}`}`;
  const title = options.title ?? `Parabol Grafiği: ${eqLabel}`;
  const desc =
    options.desc ??
    `${eqLabel} parabolünün grafiği. Tepe noktası T(${fmt(vx)}, ${fmt(vy)}), diskriminant Δ = ${fmt(delta)}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>${
    showXAxis
      ? `
  <line x1="${pad}" y1="${fmt(axisX)}" x2="${W - pad}" y2="${fmt(axisX)}" stroke="#475569" stroke-width="1.5"/>
  <text x="${W - pad + 6}" y="${fmt(axisX + 4)}" font-size="12" fill="#334155">x</text>`
      : ''
  }${
    showYAxis
      ? `
  <line x1="${fmt(axisY)}" y1="${pad}" x2="${fmt(axisY)}" y2="${H - pad}" stroke="#475569" stroke-width="1.5"/>
  <text x="${fmt(axisY + 6)}" y="${pad - 6}" font-size="12" fill="#334155">y</text>`
      : ''
  }
  <polyline points="${points.join(' ')}" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>${annotations}
  <text x="${pad + 6}" y="${pad - 10}" font-size="12" font-weight="bold" fill="#0f172a">${escapeXml(eqLabel)}</text>
</svg>`;
}

export interface CircleChordTangentSvgOptions {
  radiusLabel?: string;
  chordLabel?: string;
  distanceLabel?: string;
  tangentLabel?: string;
  title?: string;
  desc?: string;
}

export function createCircleChordTangentSvg(options: CircleChordTangentSvgOptions = {}): string {
  const cx = 155;
  const cy = 140;
  const r = 82;

  // Chord horizontal below center at distance d = 48
  const d = 48;
  const halfChord = Math.sqrt(r * r - d * d);
  const ax = cx - halfChord;
  const bx = cx + halfChord;
  const cyChord = cy + d;

  // Tangent point T at -30 degrees (upper right)
  const tRad = (-30 * Math.PI) / 180;
  const tx = cx + r * Math.cos(tRad);
  const ty = cy + r * Math.sin(tRad);
  // Tangent direction perpendicular to radius
  const dx = -Math.sin(tRad);
  const dy = Math.cos(tRad);
  const t1x = tx - dx * 70;
  const t1y = ty - dy * 70;
  const t2x = tx + dx * 70;
  const t2y = ty + dy * 70;

  const rLabel = options.radiusLabel ?? 'r';
  const cLabel = options.chordLabel ?? 'AB kirişi';
  const dLabel = options.distanceLabel ?? 'd';
  const tanLabel = options.tangentLabel ?? 'Teğet (T)';

  const title = options.title ?? 'Çember, Kiriş ve Teğet Diyagramı';
  const desc =
    options.desc ??
    `Merkezi O, yarıçapı ${rLabel} olan çemberde ${cLabel} (merkezden dik uzaklığı ${dLabel}) ve T noktasındaki teğet doğrusu.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="360" height="280" fill="#ffffff"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="${cx}" cy="${cy}" r="3.5" fill="#0f172a"/>
  <text x="${cx - 14}" y="${cy - 6}" font-size="13" font-weight="bold" fill="#0f172a">O</text>
  <!-- Chord AB and perpendicular OH -->
  <line x1="${fmt(ax)}" y1="${cyChord}" x2="${fmt(bx)}" y2="${cyChord}" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cyChord}" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <polyline points="${cx},${cyChord - 10} ${cx + 10},${cyChord - 10} ${cx + 10},${cyChord}" fill="none" stroke="#475569" stroke-width="1.4"/>
  <line x1="${cx}" y1="${cy}" x2="${fmt(ax)}" y2="${cyChord}" stroke="#0f172a" stroke-width="1.6"/>
  <circle cx="${fmt(ax)}" cy="${cyChord}" r="3.2" fill="#2563eb"/>
  <circle cx="${fmt(bx)}" cy="${cyChord}" r="3.2" fill="#2563eb"/>
  <text x="${fmt(ax - 12)}" y="${cyChord + 16}" font-size="12" font-weight="bold" fill="#1e293b">A</text>
  <text x="${fmt(bx + 6)}" y="${cyChord + 16}" font-size="12" font-weight="bold" fill="#1e293b">B</text>
  <text x="${cx}" y="${cyChord + 18}" font-size="12" fill="#1d4ed8" text-anchor="middle">${escapeXml(cLabel)}</text>
  <text x="${cx + 7}" y="${fmt(cy + d / 2)}" font-size="12" fill="#475569">${escapeXml(dLabel)}</text>
  <text x="${fmt((cx + ax) / 2 - 10)}" y="${fmt((cy + cyChord) / 2)}" font-size="12" fill="#0f172a">${escapeXml(rLabel)}</text>
  <!-- Radius OT and Tangent -->
  <line x1="${cx}" y1="${cy}" x2="${fmt(tx)}" y2="${fmt(ty)}" stroke="#dc2626" stroke-width="2"/>
  <line x1="${fmt(t1x)}" y1="${fmt(t1y)}" x2="${fmt(t2x)}" y2="${fmt(t2y)}" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="${fmt(tx)}" cy="${fmt(ty)}" r="3.8" fill="#16a34a"/>
  <text x="${fmt(tx + 12)}" y="${fmt(ty - 8)}" font-size="12" font-weight="bold" fill="#15803d">${escapeXml(tanLabel)}</text>
  <text x="${fmt((cx + tx) / 2 - 4)}" y="${fmt((cy + ty) / 2 - 8)}" font-size="12" fill="#b91c1c">${escapeXml(rLabel)}</text>
</svg>`;
}

export interface CoordinateLineSvgOptions {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label1?: string;
  label2?: string;
  showSlopeTriangle?: boolean;
  title?: string;
  desc?: string;
}

export function createCoordinateLineSvg(options: CoordinateLineSvgOptions): string {
  const { x1, y1, x2, y2 } = options;
  const label1 = options.label1 ?? `A(${x1}, ${y1})`;
  const label2 = options.label2 ?? `B(${x2}, ${y2})`;
  const showTriangle = options.showSlopeTriangle ?? true;

  const minX = Math.min(0, x1, x2) - 2;
  const maxX = Math.max(0, x1, x2) + 2;
  const minY = Math.min(0, y1, y2) - 2;
  const maxY = Math.max(0, y1, y2) + 2;

  const W = 360;
  const H = 260;
  const pad = 34;
  const mx = (x: number) => pad + ((x - minX) / (maxX - minX)) * (W - 2 * pad);
  const my = (y: number) => H - pad - ((y - minY) / (maxY - minY)) * (H - 2 * pad);

  const px1 = mx(x1);
  const py1 = my(y1);
  const px2 = mx(x2);
  const py2 = my(y2);
  const ox = mx(0);
  const oy = my(0);

  const title = options.title ?? `Analitik Düzlemde ${label1} ve ${label2} Doğrusu`;
  const desc =
    options.desc ??
    `Koordinat düzleminde ${label1} ve ${label2} noktalarından geçen doğru parçası ve eğim üçgeni.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="${pad}" y1="${fmt(oy)}" x2="${W - pad}" y2="${fmt(oy)}" stroke="#475569" stroke-width="1.4"/>
  <line x1="${fmt(ox)}" y1="${pad}" x2="${fmt(ox)}" y2="${H - pad}" stroke="#475569" stroke-width="1.4"/>
  <text x="${W - pad + 6}" y="${fmt(oy + 4)}" font-size="11" fill="#334155">x</text>
  <text x="${fmt(ox + 6)}" y="${pad - 6}" font-size="11" fill="#334155">y</text>${
    showTriangle
      ? `
  <line x1="${fmt(px1)}" y1="${fmt(py1)}" x2="${fmt(px2)}" y2="${fmt(py1)}" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="${fmt(px2)}" y1="${fmt(py1)}" x2="${fmt(px2)}" y2="${fmt(py2)}" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="${fmt((px1 + px2) / 2)}" y="${fmt(py1 + 15)}" font-size="11" fill="#475569" text-anchor="middle">Δx = ${fmt(x2 - x1)}</text>
  <text x="${fmt(px2 + 8)}" y="${fmt((py1 + py2) / 2 + 4)}" font-size="11" fill="#475569">Δy = ${fmt(y2 - y1)}</text>`
      : ''
  }
  <line x1="${fmt(px1)}" y1="${fmt(py1)}" x2="${fmt(px2)}" y2="${fmt(py2)}" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="${fmt(px1)}" cy="${fmt(py1)}" r="4.2" fill="#0f172a"/>
  <circle cx="${fmt(px2)}" cy="${fmt(py2)}" r="4.2" fill="#0f172a"/>
  <text x="${fmt(px1 - 6)}" y="${fmt(py1 - 10)}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">${escapeXml(label1)}</text>
  <text x="${fmt(px2 + 6)}" y="${fmt(py2 - 10)}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="start">${escapeXml(label2)}</text>
</svg>`;
}
