/**
 * Pure TypeScript SVG Diagram Generators for Physics
 * Inclined plane free-body diagram, projectile trajectory, DC circuits, waves, and 2D vectors.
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

export interface InclinedPlaneSvgOptions {
  angleDeg: number;
  massKg: number;
  frictionForceN?: number;
  appliedForceN?: number;
  showComponents?: boolean;
  title?: string;
  desc?: string;
}

export function createInclinedPlaneSvg(options: InclinedPlaneSvgOptions): string {
  const angle = Math.max(10, Math.min(60, options.angleDeg));
  const rad = (angle * Math.PI) / 180;
  const baseX1 = 45;
  const baseY = 230;
  const baseW = 260;
  const topH = Math.min(165, Math.round(baseW * Math.tan(rad)));
  const actualBaseW = Math.round(topH / Math.tan(rad));
  const baseX2 = baseX1 + actualBaseW;
  const topX = baseX2;
  const topY = baseY - topH;

  // Block center along the incline (midway)
  const midX = (baseX1 + topX) / 2;
  const midY = (baseY + topY) / 2;
  const nx = -Math.sin(rad);
  const ny = -Math.cos(rad);
  const bx = midX + nx * 18;
  const by = midY + ny * 18;

  const showComponents = options.showComponents ?? true;
  const title = options.title ?? `Eğik Düzlem Serbest Cisim Diyagramı (${angle}°)`;
  const desc =
    options.desc ??
    `${angle} derece eğimli düzlem üzerinde ${options.massKg} kg kütleli cisme etki eden ağırlık (mg), normal kuvvet (N) ve bileşen vektörleri.`;

  const ux = Math.cos(rad); // up-right along plane
  const uy = -Math.sin(rad);

  const mgLen = 68;
  const nLen = 58;
  const fLen = 46;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 270" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <defs>
    <marker id="phys-arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/>
    </marker>
    <marker id="phys-arrow-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#2563eb"/>
    </marker>
    <marker id="phys-arrow-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="380" height="270" fill="#ffffff"/>
  <polygon points="${baseX1},${baseY} ${baseX2},${baseY} ${topX},${topY}" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
  <line x1="25" y1="${baseY}" x2="355" y2="${baseY}" stroke="#1e293b" stroke-width="2"/>
  <path d="M ${baseX1 + 36} ${baseY} A 36 36 0 0 0 ${fmt(baseX1 + 36 * Math.cos(rad))} ${fmt(baseY - 36 * Math.sin(rad))}" fill="none" stroke="#475569" stroke-width="1.5"/>
  <text x="${baseX1 + 48}" y="${baseY - 8}" font-size="12" fill="#0f172a">${angle}°</text>
  <!-- Block -->
  <g transform="translate(${fmt(bx)},${fmt(by)}) rotate(${fmt(-angle)})">
    <rect x="-24" y="-16" width="48" height="32" rx="3" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
    <text x="0" y="4" font-size="11" font-weight="bold" fill="#1e3a8a" text-anchor="middle">${escapeXml(options.massKg)} kg</text>
  </g>
  <!-- Weight mg (downwards) -->
  <line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(bx)}" y2="${fmt(by + mgLen)}" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-arrow-red)"/>
  <text x="${fmt(bx + 8)}" y="${fmt(by + mgLen + 4)}" font-size="12" font-weight="bold" fill="#b91c1c">mg</text>
  <!-- Normal force N -->
  <line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(bx + nx * nLen)}" y2="${fmt(by + ny * nLen)}" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-arrow-blue)"/>
  <text x="${fmt(bx + nx * nLen - 16)}" y="${fmt(by + ny * nLen - 4)}" font-size="12" font-weight="bold" fill="#1d4ed8">N</text>${
    showComponents
      ? `
  <!-- mg sin(theta) down the plane -->
  <line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(bx - ux * fLen)}" y2="${fmt(by - uy * fLen)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#phys-arrow-red)"/>
  <text x="${fmt(bx - ux * fLen - 14)}" y="${fmt(by - uy * fLen - 8)}" font-size="11" fill="#b91c1c" text-anchor="end">mg·sin${angle}°</text>`
      : ''
  }${
    options.frictionForceN !== undefined && options.frictionForceN > 0
      ? `
  <line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(bx + ux * fLen)}" y2="${fmt(by + uy * fLen)}" stroke="#16a34a" stroke-width="2.2" marker-end="url(#phys-arrow-green)"/>
  <text x="${fmt(bx + ux * fLen + 6)}" y="${fmt(by + uy * fLen - 6)}" font-size="11" font-weight="bold" fill="#15803d">fs = ${fmt(options.frictionForceN)} N</text>`
      : ''
  }${
    options.appliedForceN !== undefined && options.appliedForceN > 0
      ? `
  <line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(bx + ux * 56)}" y2="${fmt(by + uy * 56)}" stroke="#16a34a" stroke-width="2.4" marker-end="url(#phys-arrow-green)"/>
  <text x="${fmt(bx + ux * 56 + 6)}" y="${fmt(by + uy * 56 - 6)}" font-size="11" font-weight="bold" fill="#15803d">F = ${fmt(options.appliedForceN)} N</text>`
      : ''
  }
</svg>`;
}

export interface ProjectileSvgOptions {
  v0: number;
  angleDeg: number;
  g?: number;
  title?: string;
  desc?: string;
}

export function createProjectileSvg(options: ProjectileSvgOptions): string {
  const g = options.g ?? 10;
  const v0 = Math.max(1, options.v0);
  const angle = Math.max(5, Math.min(85, options.angleDeg));
  const rad = (angle * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);
  const tFlight = (2 * vy) / g;
  const range = vx * tFlight;
  const hMax = (vy * vy) / (2 * g);

  const W = 400;
  const H = 250;
  const padL = 42;
  const padR = 28;
  const padT = 32;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxX = Math.max(range * 1.08, 1);
  const maxY = Math.max(hMax * 1.25, 1);
  const sx = (x: number) => padL + (x / maxX) * plotW;
  const sy = (y: number) => H - padB - (y / maxY) * plotH;

  const pts: string[] = [];
  const N = 60;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tFlight;
    const x = vx * t;
    const y = vy * t - 0.5 * g * t * t;
    pts.push(`${fmt(sx(x))},${fmt(sy(Math.max(0, y)))}`);
  }

  const peakX = sx(range / 2);
  const peakY = sy(hMax);
  const landX = sx(range);
  const groundY = sy(0);

  // Initial velocity arrow
  const arrowLen = 46;
  const ax = padL + arrowLen * Math.cos(rad);
  const ay = groundY - arrowLen * Math.sin(rad);

  const title = options.title ?? `Eğik Atış Yörüngesi (v₀=${fmt(v0)} m/s, θ=${angle}°)`;
  const desc =
    options.desc ??
    `Başlangıç hızı ${fmt(v0)} m/s ve atış açısı ${angle} derece olan eğik atış hareketi. Menzil X = ${fmt(range)} m, maksimum yükseklik h_max = ${fmt(hMax)} m, uçuş süresi t = ${fmt(tFlight)} s.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <defs>
    <marker id="proj-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${groundY}" stroke="#475569" stroke-width="1.5"/>
  <line x1="${padL}" y1="${groundY}" x2="${W - padR}" y2="${groundY}" stroke="#1e293b" stroke-width="2"/>
  <text x="${padL - 8}" y="${padT - 8}" font-size="11" fill="#334155">y (m)</text>
  <text x="${W - padR}" y="${groundY + 18}" font-size="11" fill="#334155" text-anchor="end">x (m)</text>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="${padL}" y1="${groundY}" x2="${fmt(ax)}" y2="${fmt(ay)}" stroke="#dc2626" stroke-width="2.2" marker-end="url(#proj-arrow)"/>
  <text x="${fmt(ax + 6)}" y="${fmt(ay - 4)}" font-size="11" font-weight="bold" fill="#b91c1c">v₀=${fmt(v0)} m/s (${angle}°)</text>
  <line x1="${fmt(peakX)}" y1="${fmt(peakY)}" x2="${fmt(peakX)}" y2="${groundY}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="${fmt(peakX)}" cy="${fmt(peakY)}" r="4" fill="#0f766e"/>
  <text x="${fmt(peakX)}" y="${fmt(peakY - 8)}" font-size="11" font-weight="bold" fill="#0f766e" text-anchor="middle">h_max = ${fmt(hMax)} m</text>
  <circle cx="${fmt(landX)}" cy="${groundY}" r="4" fill="#1e293b"/>
  <text x="${fmt(landX)}" y="${groundY + 18}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">X = ${fmt(range)} m</text>
</svg>`;
}

export interface CircuitSvgOptions {
  mode: 'series' | 'parallel';
  voltageV: number;
  r1Ohm: number;
  r2Ohm: number;
  currentA?: number;
  title?: string;
  desc?: string;
}

export function createCircuitSvg(options: CircuitSvgOptions): string {
  const { mode, voltageV, r1Ohm, r2Ohm } = options;
  const rEq = mode === 'series' ? r1Ohm + r2Ohm : (r1Ohm * r2Ohm) / (r1Ohm + r2Ohm);
  const current = options.currentA ?? voltageV / rEq;

  const title =
    options.title ??
    `${mode === 'series' ? 'Seri' : 'Paralel'} Doğru Akım Devresi (V=${fmt(voltageV)}V)`;
  const desc =
    options.desc ??
    `${fmt(voltageV)} V üreteç, R1 = ${fmt(r1Ohm)} Ω ve R2 = ${fmt(r2Ohm)} Ω dirençlerinden oluşan ${mode === 'series' ? 'seri' : 'paralel'} elektrik devresi. Anakol akımı I = ${fmt(current)} A.`;

  if (mode === 'series') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 240" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="380" height="240" fill="#ffffff"/>
  <!-- Outer circuit loop -->
  <polyline points="60,100 60,55 110,55" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <polyline points="170,55 215,55" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <polyline points="275,55 325,55 325,185 210,185" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <polyline points="170,185 60,185 60,132" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <!-- Battery on left -->
  <line x1="42" y1="100" x2="78" y2="100" stroke="#dc2626" stroke-width="3"/>
  <line x1="50" y1="112" x2="70" y2="112" stroke="#1e293b" stroke-width="2"/>
  <line x1="42" y1="122" x2="78" y2="122" stroke="#dc2626" stroke-width="3"/>
  <line x1="50" y1="132" x2="70" y2="132" stroke="#1e293b" stroke-width="2"/>
  <text x="20" y="120" font-size="12" font-weight="bold" fill="#b91c1c">${fmt(voltageV)} V</text>
  <!-- Resistor R1 -->
  <polyline points="110,55 116,45 124,65 132,45 140,65 148,45 156,65 164,45 170,55" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="140" y="34" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">R₁ = ${fmt(r1Ohm)} Ω</text>
  <!-- Resistor R2 -->
  <polyline points="215,55 221,45 229,65 237,45 245,65 253,45 261,65 269,45 275,55" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="245" y="34" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">R₂ = ${fmt(r2Ohm)} Ω</text>
  <!-- Ammeter on bottom -->
  <circle cx="190" cy="185" r="20" fill="#ecfdf5" stroke="#0f766e" stroke-width="2"/>
  <text x="190" y="190" font-size="14" font-weight="bold" fill="#0f766e" text-anchor="middle">A</text>
  <text x="190" y="222" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">I = ${fmt(current)} A   |   R_eş = ${fmt(rEq)} Ω</text>
</svg>`;
  }

  // Parallel schematic
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 250" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="380" height="250" fill="#ffffff"/>
  <!-- Left supply + branch splits -->
  <polyline points="60,104 60,55 125,55" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <polyline points="60,136 60,195 165,195" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <polyline points="205,195 315,195 315,55 265,55" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <!-- Upper branch R1 -->
  <line x1="125" y1="55" x2="155" y2="55" stroke="#1e293b" stroke-width="2"/>
  <polyline points="155,55 161,45 169,65 177,45 185,65 193,45 201,65 209,45 215,55" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="215" y1="55" x2="265" y2="55" stroke="#1e293b" stroke-width="2"/>
  <text x="185" y="34" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">R₁ = ${fmt(r1Ohm)} Ω</text>
  <!-- Lower parallel branch R2 -->
  <polyline points="125,55 125,125 155,125" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polyline points="155,125 161,115 169,135 177,115 185,135 193,115 201,135 209,115 215,125" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <polyline points="215,125 265,125 265,55" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="185" y="104" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">R₂ = ${fmt(r2Ohm)} Ω</text>
  <circle cx="125" cy="55" r="3.5" fill="#0f172a"/>
  <circle cx="265" cy="55" r="3.5" fill="#0f172a"/>
  <!-- Battery -->
  <line x1="42" y1="104" x2="78" y2="104" stroke="#dc2626" stroke-width="3"/>
  <line x1="50" y1="115" x2="70" y2="115" stroke="#1e293b" stroke-width="2"/>
  <line x1="42" y1="126" x2="78" y2="126" stroke="#dc2626" stroke-width="3"/>
  <line x1="50" y1="136" x2="70" y2="136" stroke="#1e293b" stroke-width="2"/>
  <text x="16" y="124" font-size="12" font-weight="bold" fill="#b91c1c">${fmt(voltageV)} V</text>
  <!-- Ammeter -->
  <circle cx="185" cy="195" r="19" fill="#ecfdf5" stroke="#0f766e" stroke-width="2"/>
  <text x="185" y="200" font-size="14" font-weight="bold" fill="#0f766e" text-anchor="middle">A</text>
  <text x="190" y="234" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">I = ${fmt(current)} A   |   R_eş = ${fmt(rEq)} Ω</text>
</svg>`;
}

export interface WaveSvgOptions {
  amplitude: number; // cm or m (visual scale)
  wavelength: number; // m or cm
  frequencyHz?: number;
  cycles?: number;
  unit?: string;
  title?: string;
  desc?: string;
}

export function createWaveSvg(options: WaveSvgOptions): string {
  const amp = Math.max(0.2, options.amplitude);
  const wl = Math.max(0.2, options.wavelength);
  const cycles = options.cycles ?? 2.5;
  const unit = options.unit ?? 'm';

  const W = 400;
  const H = 220;
  const padL = 42;
  const padR = 24;
  const midY = 110;
  const plotW = W - padL - padR;
  const ampPx = Math.min(68, Math.max(22, amp * 16));
  const wlPx = plotW / cycles;

  const pts: string[] = [];
  const N = 120;
  for (let i = 0; i <= N; i++) {
    const x = padL + (i / N) * plotW;
    const phase = (i / N) * cycles * 2 * Math.PI;
    const y = midY - ampPx * Math.sin(phase);
    pts.push(`${fmt(x)},${fmt(y)}`);
  }

  const crest1X = padL + wlPx * 0.25;
  const crest2X = padL + wlPx * 1.25;
  const crestY = midY - ampPx;

  const speedNote =
    options.frequencyHz !== undefined
      ? `v = λ·f = ${fmt(wl * options.frequencyHz)} ${unit}/s`
      : `λ = ${fmt(wl)} ${unit}`;

  const title = options.title ?? `Enine Dalga Diyagramı (λ=${fmt(wl)} ${unit}, A=${fmt(amp)})`;
  const desc =
    options.desc ??
    `Genliği A = ${fmt(amp)} ${unit} ve dalga boyu λ = ${fmt(wl)} ${unit} olan periyodik enine dalga grafiği. ${speedNote}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <line x1="${padL}" y1="24" x2="${padL}" y2="196" stroke="#475569" stroke-width="1.4"/>
  <line x1="${padL}" y1="${midY}" x2="${W - padR}" y2="${midY}" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,3"/>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Amplitude marker -->
  <line x1="${fmt(crest1X)}" y1="${midY}" x2="${fmt(crest1X)}" y2="${fmt(crestY)}" stroke="#dc2626" stroke-width="2"/>
  <text x="${fmt(crest1X + 6)}" y="${fmt((midY + crestY) / 2 + 4)}" font-size="11" font-weight="bold" fill="#b91c1c">A = ${fmt(amp)}</text>
  <!-- Wavelength marker -->
  <line x1="${fmt(crest1X)}" y1="${fmt(crestY - 14)}" x2="${fmt(crest2X)}" y2="${fmt(crestY - 14)}" stroke="#0f766e" stroke-width="2"/>
  <line x1="${fmt(crest1X)}" y1="${fmt(crestY - 19)}" x2="${fmt(crest1X)}" y2="${fmt(crestY - 9)}" stroke="#0f766e" stroke-width="1.6"/>
  <line x1="${fmt(crest2X)}" y1="${fmt(crestY - 19)}" x2="${fmt(crest2X)}" y2="${fmt(crestY - 9)}" stroke="#0f766e" stroke-width="1.6"/>
  <text x="${fmt((crest1X + crest2X) / 2)}" y="${fmt(crestY - 20)}" font-size="11" font-weight="bold" fill="#0f766e" text-anchor="middle">λ = ${fmt(wl)} ${escapeXml(unit)}</text>
  <text x="${W - padR}" y="206" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">${escapeXml(speedNote)}</text>
</svg>`;
}

export interface VectorAdditionSvgOptions {
  f1: number;
  angle1Deg: number;
  f2: number;
  angle2Deg: number;
  title?: string;
  desc?: string;
}

export function createVectorAdditionSvg(options: VectorAdditionSvgOptions): string {
  const { f1, angle1Deg, f2, angle2Deg } = options;
  const r1 = (angle1Deg * Math.PI) / 180;
  const r2 = (angle2Deg * Math.PI) / 180;
  const f1x = f1 * Math.cos(r1);
  const f1y = f1 * Math.sin(r1);
  const f2x = f2 * Math.cos(r2);
  const f2y = f2 * Math.sin(r2);
  const rx = f1x + f2x;
  const ry = f1y + f2y;
  const rMag = Math.hypot(rx, ry);
  const rDeg = ((Math.atan2(ry, rx) * 180) / Math.PI + 360) % 360;

  const maxExtent = Math.max(
    1,
    Math.abs(f1x),
    Math.abs(f1y),
    Math.abs(f2x),
    Math.abs(f2y),
    Math.abs(rx),
    Math.abs(ry),
  );
  const cx = 180;
  const cy = 145;
  const scale = 105 / maxExtent;

  const p1x = cx + f1x * scale;
  const p1y = cy - f1y * scale;
  const p2x = cx + f2x * scale;
  const p2y = cy - f2y * scale;
  const prx = cx + rx * scale;
  const pry = cy - ry * scale;

  const title = options.title ?? `2B Vektör Toplamı (R = ${fmt(rMag)} N)`;
  const desc =
    options.desc ??
    `F1 = ${fmt(f1)} N (${angle1Deg}°) ve F2 = ${fmt(f2)} N (${angle2Deg}°) vektörlerinin bileşkesi R = ${fmt(rMag)} N (${fmt(rDeg, 1)}°).`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 290" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <defs>
    <marker id="vec-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#2563eb"/>
    </marker>
    <marker id="vec-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#16a34a"/>
    </marker>
    <marker id="vec-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="360" height="290" fill="#ffffff"/>
  <line x1="25" y1="${cy}" x2="335" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="${cx}" y1="20" x2="${cx}" y2="265" stroke="#94a3b8" stroke-width="1.2"/>
  <!-- Parallelogram guide lines -->
  <line x1="${fmt(p1x)}" y1="${fmt(p1y)}" x2="${fmt(prx)}" y2="${fmt(pry)}" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="${fmt(p2x)}" y1="${fmt(p2y)}" x2="${fmt(prx)}" y2="${fmt(pry)}" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
  <!-- Vectors -->
  <line x1="${cx}" y1="${cy}" x2="${fmt(p1x)}" y2="${fmt(p1y)}" stroke="#2563eb" stroke-width="2.4" marker-end="url(#vec-blue)"/>
  <line x1="${cx}" y1="${cy}" x2="${fmt(p2x)}" y2="${fmt(p2y)}" stroke="#16a34a" stroke-width="2.4" marker-end="url(#vec-green)"/>
  <line x1="${cx}" y1="${cy}" x2="${fmt(prx)}" y2="${fmt(pry)}" stroke="#dc2626" stroke-width="2.8" marker-end="url(#vec-red)"/>
  <text x="${fmt(p1x + 6)}" y="${fmt(p1y - 6)}" font-size="11" font-weight="bold" fill="#1d4ed8">F₁=${fmt(f1)} N</text>
  <text x="${fmt(p2x + 6)}" y="${fmt(p2y + 12)}" font-size="11" font-weight="bold" fill="#15803d">F₂=${fmt(f2)} N</text>
  <text x="${fmt(prx + 6)}" y="${fmt(pry - 6)}" font-size="12" font-weight="bold" fill="#b91c1c">R=${fmt(rMag)} N</text>
  <text x="180" y="280" font-size="11" fill="#334155" text-anchor="middle">Rx = ${fmt(rx)} N  |  Ry = ${fmt(ry)} N  |  θ_R = ${fmt(rDeg, 1)}°</text>
</svg>`;
}
