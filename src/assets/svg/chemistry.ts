/**
 * Pure TypeScript SVG Diagram Generators for Chemistry
 * Bohr atom electron shells, pH scale indicator, enthalpy reaction graph, gas piston P-V diagram.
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

const ELEMENT_SYMBOLS: Record<number, { symbol: string; name: string }> = {
  1: { symbol: 'H', name: 'Hidrojen' },
  2: { symbol: 'He', name: 'Helyum' },
  3: { symbol: 'Li', name: 'Lityum' },
  4: { symbol: 'Be', name: 'Berilyum' },
  5: { symbol: 'B', name: 'Bor' },
  6: { symbol: 'C', name: 'Karbon' },
  7: { symbol: 'N', name: 'Azot' },
  8: { symbol: 'O', name: 'Oksijen' },
  9: { symbol: 'F', name: 'Flor' },
  10: { symbol: 'Ne', name: 'Neon' },
  11: { symbol: 'Na', name: 'Sodyum' },
  12: { symbol: 'Mg', name: 'Magnezyum' },
  13: { symbol: 'Al', name: 'Alüminyum' },
  14: { symbol: 'Si', name: 'Silisyum' },
  15: { symbol: 'P', name: 'Fosfor' },
  16: { symbol: 'S', name: 'Kükürt' },
  17: { symbol: 'Cl', name: 'Klor' },
  18: { symbol: 'Ar', name: 'Argon' },
  19: { symbol: 'K', name: 'Potasyum' },
  20: { symbol: 'Ca', name: 'Kalsiyum' },
};

export function getBohrShells(electronCount: number): number[] {
  const capacities = [2, 8, 8, 2];
  const shells: number[] = [];
  let remaining = Math.max(0, Math.min(20, Math.round(electronCount)));
  for (const cap of capacities) {
    if (remaining <= 0) break;
    const take = Math.min(cap, remaining);
    shells.push(take);
    remaining -= take;
  }
  return shells;
}

export interface BohrAtomSvgOptions {
  atomicNumber: number; // Z = 1..20
  charge?: number; // e.g., 0, +1, -1
  symbol?: string;
  title?: string;
  desc?: string;
}

export function createBohrAtomSvg(options: BohrAtomSvgOptions): string {
  const Z = Math.max(1, Math.min(20, Math.round(options.atomicNumber)));
  const charge = options.charge ?? 0;
  const electrons = Math.max(0, Math.min(20, Z - charge));
  const shells = getBohrShells(electrons);
  const el = ELEMENT_SYMBOLS[Z] ?? { symbol: options.symbol ?? 'X', name: `Element ${Z}` };
  const sym = options.symbol ?? el.symbol;

  const cx = 160;
  const cy = 148;
  const baseR = 36;
  const stepR = 24;

  let shellMarkup = '';
  shells.forEach((count, sIdx) => {
    const r = baseR + sIdx * stepR;
    shellMarkup += `\n  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,2"/>`;
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * 2 * Math.PI - Math.PI / 2;
      const ex = cx + r * Math.cos(theta);
      const ey = cy + r * Math.sin(theta);
      shellMarkup += `\n  <circle cx="${fmt(ex)}" cy="${fmt(ey)}" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1"/>`;
    }
  });

  const chargeText =
    charge === 0 ? '' : charge > 0 ? `${charge === 1 ? '' : charge}+` : `${charge === -1 ? '' : Math.abs(charge)}-`;
  const distStr = shells.join(' - ') || '0';
  const title = options.title ?? `Bohr Atom Modeli: ${sym}${chargeText} (Z=${Z})`;
  const desc =
    options.desc ??
    `${el.name} (${sym}${chargeText}) için proton sayısı ${Z}, elektron sayısı ${electrons}, katman elektron dağılımı ${distStr}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 310" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="320" height="310" fill="#ffffff"/>${shellMarkup}
  <circle cx="${cx}" cy="${cy}" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="${cx}" y="${cy + 4}" font-size="13" font-weight="bold" fill="#991b1b" text-anchor="middle">${escapeXml(sym)}${escapeXml(chargeText)}</text>
  <text x="${cx}" y="294" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">p⁺ = ${Z}  |  e⁻ = ${electrons}  |  Katman: ${escapeXml(distStr)}</text>
</svg>`;
}

export interface PhScaleSvgOptions {
  ph: number;
  label?: string;
  title?: string;
  desc?: string;
}

const PH_COLORS = [
  '#dc2626', '#ea580c', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#16a34a', '#14b8a6', '#06b6d4',
  '#0ea5e9', '#3b82f6', '#4f46e5', '#6366f1', '#7c3aed',
];

export function createPhScaleSvg(options: PhScaleSvgOptions): string {
  const ph = Math.max(0, Math.min(14, options.ph));
  const W = 400;
  const H = 140;
  const startX = 25;
  const barW = 350;
  const segW = barW / 15;
  const barY = 58;
  const barH = 28;

  let segments = '';
  for (let i = 0; i <= 14; i++) {
    const x = startX + i * segW;
    segments += `\n  <rect x="${fmt(x)}" y="${barY}" width="${fmt(segW + 0.5)}" height="${barH}" fill="${PH_COLORS[i]}"/>`;
    segments += `\n  <text x="${fmt(x + segW / 2)}" y="${barY + barH + 15}" font-size="10" fill="#334155" text-anchor="middle">${i}</text>`;
  }

  const pointerX = startX + (ph / 14) * (barW - segW) + segW / 2;
  const nature = ph < 6.95 ? 'Asidik' : ph > 7.05 ? 'Bazik' : 'Nötr';
  const indicatorLabel = options.label ?? `pH = ${fmt(ph)} (${nature})`;
  const title = options.title ?? `pH Ölçeği Göstergesi: pH ${fmt(ph)}`;
  const desc = options.desc ?? `0 ile 14 arasındaki pH ölçeğinde ${indicatorLabel} çözeltisinin konumu.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>${segments}
  <polygon points="${fmt(pointerX)},${barY - 2} ${fmt(pointerX - 7)},${barY - 14} ${fmt(pointerX + 7)},${barY - 14}" fill="#0f172a"/>
  <text x="${fmt(Math.max(70, Math.min(W - 70, pointerX)))}" y="${barY - 22}" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">${escapeXml(indicatorLabel)}</text>
  <text x="${startX}" y="124" font-size="11" font-weight="bold" fill="#dc2626">Asidik (pH &lt; 7)</text>
  <text x="${W / 2}" y="124" font-size="11" font-weight="bold" fill="#15803d" text-anchor="middle">Nötr (7)</text>
  <text x="${startX + barW}" y="124" font-size="11" font-weight="bold" fill="#4f46e5" text-anchor="end">Bazik (pH &gt; 7)</text>
</svg>`;
}

export interface EnthalpyGraphSvgOptions {
  reactantsEnergyKj: number;
  productsEnergyKj: number;
  activationPeakKj: number;
  title?: string;
  desc?: string;
}

export function createEnthalpyGraphSvg(options: EnthalpyGraphSvgOptions): string {
  const { reactantsEnergyKj: eR, productsEnergyKj: eP, activationPeakKj: eA } = options;
  const deltaH = eP - eR;
  const typeLabel = deltaH > 0 ? 'Endotermik (ΔH > 0)' : deltaH < 0 ? 'Ekzotermik (ΔH < 0)' : 'ΔH = 0';

  const minE = Math.min(eR, eP, 0) - 20;
  const maxE = Math.max(eA, eR, eP) + 25;
  const W = 380;
  const H = 250;
  const padL = 56;
  const padB = 36;
  const padT = 30;
  const plotH = H - padT - padB;
  const mapY = (e: number) => H - padB - ((e - minE) / (maxE - minE)) * plotH;

  const yR = mapY(eR);
  const yP = mapY(eP);
  const yA = mapY(eA);

  const title = options.title ?? `Potansiyel Enerji - Tepkime Koordinatı (${typeLabel})`;
  const desc =
    options.desc ??
    `Girenler ${eR} kJ, aktifleşmiş kompleks ${eA} kJ, ürünler ${eP} kJ. Tepkime entalpisi ΔH = ${deltaH > 0 ? '+' : ''}${fmt(deltaH)} kJ (${typeLabel}).`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#334155" stroke-width="1.8"/>
  <line x1="${padL}" y1="${H - padB}" x2="${W - 24}" y2="${H - padB}" stroke="#334155" stroke-width="1.8"/>
  <text x="14" y="${padT + 8}" font-size="11" fill="#334155">PE (kJ)</text>
  <text x="${W - 24}" y="${H - 12}" font-size="11" fill="#334155" text-anchor="end">Tepkime Koordinatı</text>
  <!-- Curve -->
  <path d="M ${padL + 10} ${fmt(yR)} L 125 ${fmt(yR)} C 155 ${fmt(yR)}, 168 ${fmt(yA)}, 200 ${fmt(yA)} C 232 ${fmt(yA)}, 248 ${fmt(yP)}, 278 ${fmt(yP)} L 345 ${fmt(yP)}" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- Reference lines -->
  <line x1="${padL}" y1="${fmt(yR)}" x2="295" y2="${fmt(yR)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="${padL}" y1="${fmt(yA)}" x2="200" y2="${fmt(yA)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="${padL}" y1="${fmt(yP)}" x2="278" y2="${fmt(yP)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Labels -->
  <text x="${padL - 6}" y="${fmt(yR + 4)}" font-size="11" fill="#0f172a" text-anchor="end">${fmt(eR)}</text>
  <text x="${padL - 6}" y="${fmt(yA + 4)}" font-size="11" fill="#0f172a" text-anchor="end">${fmt(eA)}</text>
  <text x="${padL - 6}" y="${fmt(yP + 4)}" font-size="11" fill="#0f172a" text-anchor="end">${fmt(eP)}</text>
  <text x="95" y="${fmt(yR - 8)}" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">Girenler</text>
  <text x="315" y="${fmt(yP - 8)}" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">Ürünler</text>
  <!-- Delta H arrow -->
  <line x1="292" y1="${fmt(yR)}" x2="292" y2="${fmt(yP)}" stroke="#dc2626" stroke-width="2.2"/>
  <text x="298" y="${fmt((yR + yP) / 2 + 4)}" font-size="11" font-weight="bold" fill="#b91c1c">ΔH=${deltaH > 0 ? '+' : ''}${fmt(deltaH)} kJ</text>
  <text x="200" y="20" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">${escapeXml(typeLabel)}</text>
</svg>`;
}

export interface GasPistonSvgOptions {
  volumeL: number;
  maxVolumeL?: number;
  pressureAtm: number;
  temperatureK: number;
  moles: number;
  title?: string;
  desc?: string;
}

export function createGasPistonSvg(options: GasPistonSvgOptions): string {
  const maxV = Math.max(options.maxVolumeL ?? 20, options.volumeL);
  const ratio = Math.max(0.15, Math.min(1, options.volumeL / maxV));

  // Left: cylinder + piston, Right: P-V isotherm curve
  const cylX = 36;
  const cylBottom = 215;
  const cylMaxH = 140;
  const cylW = 92;
  const gasH = Math.round(cylMaxH * ratio);
  const pistonY = cylBottom - gasH;

  // Deterministic particle positions inside gas region
  const particleCount = Math.min(18, Math.max(4, Math.round(options.moles * 6)));
  let particles = '';
  for (let i = 0; i < particleCount; i++) {
    const px = cylX + 12 + ((i * 29 + 13) % (cylW - 24));
    const py = pistonY + 10 + ((i * 37 + 17) % Math.max(14, gasH - 18));
    particles += `\n  <circle cx="${px}" cy="${py}" r="3.2" fill="#2563eb"/>`;
  }

  // P-V graph on right (x: 185..355, y: 50..215)
  const gx0 = 188;
  const gy0 = 210;
  const gw = 165;
  const gh = 145;
  const maxP = Math.max(10, options.pressureAtm * 1.4);
  const pvPts: string[] = [];
  const nRT = options.moles * 0.082 * options.temperatureK;
  for (let i = 1; i <= 40; i++) {
    const v = (i / 40) * maxV;
    const p = nRT / v;
    if (p <= maxP && v >= maxV * 0.08) {
      const px = gx0 + (v / maxV) * gw;
      const py = gy0 - (p / maxP) * gh;
      pvPts.push(`${fmt(px)},${fmt(py)}`);
    }
  }
  const curPx = gx0 + (options.volumeL / maxV) * gw;
  const curPy = gy0 - Math.min(1, options.pressureAtm / maxP) * gh;

  const title = options.title ?? `İdeal Gaz Pistonu ve P-V Grafiği (P=${fmt(options.pressureAtm)} atm)`;
  const desc =
    options.desc ??
    `n = ${fmt(options.moles)} mol, T = ${fmt(options.temperatureK, 0)} K, V = ${fmt(options.volumeL)} L koşullarında basınç P = ${fmt(options.pressureAtm)} atm.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 250" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="380" height="250" fill="#ffffff"/>
  <!-- Cylinder -->
  <rect x="${cylX}" y="${pistonY}" width="${cylW}" height="${gasH}" fill="#eff6ff"/>${particles}
  <polyline points="${cylX},${cylBottom - cylMaxH - 12} ${cylX},${cylBottom} ${cylX + cylW},${cylBottom} ${cylX + cylW},${cylBottom - cylMaxH - 12}" fill="none" stroke="#1e293b" stroke-width="2.6"/>
  <!-- Piston head & rod -->
  <rect x="${cylX + 2}" y="${pistonY - 10}" width="${cylW - 4}" height="10" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="${cylX + cylW / 2}" y1="${pistonY - 10}" x2="${cylX + cylW / 2}" y2="${Math.max(18, pistonY - 40)}" stroke="#334155" stroke-width="4"/>
  <text x="${cylX + cylW / 2}" y="236" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">V = ${fmt(options.volumeL)} L</text>
  <!-- P-V Graph -->
  <line x1="${gx0}" y1="55" x2="${gx0}" y2="${gy0}" stroke="#334155" stroke-width="1.6"/>
  <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw}" y2="${gy0}" stroke="#334155" stroke-width="1.6"/>
  <text x="${gx0 - 6}" y="52" font-size="11" fill="#334155" text-anchor="end">P (atm)</text>
  <text x="${gx0 + gw}" y="${gy0 + 16}" font-size="11" fill="#334155" text-anchor="end">V (L)</text>
  <polyline points="${pvPts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="${fmt(curPx)}" cy="${fmt(curPy)}" r="4.5" fill="#dc2626"/>
  <text x="${fmt(Math.min(345, curPx + 8))}" y="${fmt(Math.max(66, curPy - 6))}" font-size="11" font-weight="bold" fill="#b91c1c">(${fmt(options.volumeL)} L, ${fmt(options.pressureAtm)} atm)</text>
  <text x="270" y="34" font-size="11" fill="#0f172a" text-anchor="middle">n = ${fmt(options.moles)} mol | T = ${fmt(options.temperatureK, 0)} K</text>
</svg>`;
}
