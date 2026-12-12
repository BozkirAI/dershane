/**
 * Pure TypeScript SVG Diagram Generators for Biology
 * Eukaryotic cell structure, mitosis phases, and ecological energy pyramid.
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

export interface CellStructureSvgOptions {
  cellType?: 'animal' | 'plant';
  highlightOrganelle?: 'cekirdek' | 'mitokondri' | 'ribozom' | 'kloroplast' | 'koful';
  title?: string;
  desc?: string;
}

export function createCellStructureSvg(options: CellStructureSvgOptions = {}): string {
  const isPlant = options.cellType === 'plant';
  const hl = options.highlightOrganelle;
  const title =
    options.title ?? (isPlant ? 'Bitki Hücresi Organel Şeması' : 'Hayvan Hücresi Organel Şeması');
  const desc =
    options.desc ??
    `${isPlant ? 'Hücre çeperi, kloroplast ve merkezi koful içeren bitki hücresi' : 'Ökaryot hayvan hücresi'} temel organel konumları: çekirdek, mitokondri, ribozom, endoplazmik retikulum ve Golgi aygıtı.`;

  const outerShape = isPlant
    ? `<rect x="52" y="28" width="216" height="196" rx="18" fill="#ecfdf5" stroke="#15803d" stroke-width="5"/>
  <rect x="60" y="36" width="200" height="180" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>`
    : `<ellipse cx="160" cy="126" rx="112" ry="92" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>`;

  const plantExtras = isPlant
    ? `
  <!-- Central Vacuole -->
  <ellipse cx="205" cy="145" rx="38" ry="30" fill="${hl === 'koful' ? '#bae6fd' : '#e0f2fe'}" stroke="#0284c7" stroke-width="2"/>
  <line x1="238" y1="150" x2="292" y2="164" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="168" font-size="11" fill="#0f172a">Merkezi Koful</text>
  <!-- Chloroplast -->
  <ellipse cx="102" cy="176" rx="20" ry="11" fill="${hl === 'kloroplast' ? '#4ade80' : '#86efac'}" stroke="#15803d" stroke-width="1.8"/>
  <line x1="102" y1="187" x2="292" y2="206" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="210" font-size="11" fill="#0f172a">Kloroplast</text>`
    : `
  <!-- Small Vacuole -->
  <circle cx="215" cy="158" r="14" fill="${hl === 'koful' ? '#bae6fd' : '#e0f2fe'}" stroke="#0284c7" stroke-width="1.6"/>
  <line x1="229" y1="158" x2="292" y2="164" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="168" font-size="11" fill="#0f172a">Koful</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="400" height="250" fill="#ffffff"/>
  ${outerShape}
  <!-- Nucleus -->
  <circle cx="138" cy="108" r="32" fill="${hl === 'cekirdek' ? '#ddd6fe' : '#ede9fe'}" stroke="#6d28d9" stroke-width="2.2"/>
  <circle cx="138" cy="108" r="10" fill="#7c3aed"/>
  <line x1="164" y1="90" x2="292" y2="56" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="60" font-size="11" font-weight="bold" fill="#0f172a">Çekirdek</text>
  <!-- Mitochondrion -->
  <ellipse cx="206" cy="92" rx="22" ry="12" transform="rotate(-18 206 92)" fill="${hl === 'mitokondri' ? '#fca5a5' : '#fecaca'}" stroke="#b91c1c" stroke-width="1.8"/>
  <path d="M 192 94 Q 199 86 206 92 T 220 89" fill="none" stroke="#991b1b" stroke-width="1.3"/>
  <line x1="224" y1="88" x2="292" y2="96" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="100" font-size="11" fill="#0f172a">Mitokondri</text>
  <!-- Ribosomes -->
  <circle cx="96" cy="118" r="3" fill="${hl === 'ribozom' ? '#dc2626' : '#334155'}"/>
  <circle cx="106" cy="128" r="3" fill="${hl === 'ribozom' ? '#dc2626' : '#334155'}"/>
  <circle cx="92" cy="134" r="3" fill="${hl === 'ribozom' ? '#dc2626' : '#334155'}"/>
  <line x1="106" y1="128" x2="292" y2="130" stroke="#475569" stroke-width="1.2"/>
  <text x="296" y="134" font-size="11" fill="#0f172a">Ribozom</text>${plantExtras}
  <text x="160" y="242" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">${escapeXml(title)}</text>
</svg>`;
}

export type MitosisPhase = 'profaz' | 'metafaz' | 'anafaz' | 'telofaz';

export interface MitosisPhaseSvgOptions {
  phase: MitosisPhase;
  title?: string;
  desc?: string;
}

export function createMitosisPhaseSvg(options: MitosisPhaseSvgOptions): string {
  const phase = options.phase;
  const cx = 180;
  const cy = 122;

  const phaseMeta: Record<MitosisPhase, { label: string; summary: string }> = {
    profaz: {
      label: 'Profaz',
      summary: 'Kromatin iplikler yoğunlaşıp kromozomlara dönüşür, iğ iplikleri oluşmaya başlar.',
    },
    metafaz: {
      label: 'Metafaz',
      summary: 'Kromozomlar hücrenin ekvatoral düzleminde tek sıra hâlinde dizilir.',
    },
    anafaz: {
      label: 'Anafaz',
      summary: 'Kardeş kromatitler ayrılır ve iğ iplikleri ile zıt kutuplara çekilir.',
    },
    telofaz: {
      label: 'Telofaz',
      summary: 'Zıt kutuplarda yeni çekirdek zarları oluşur ve boğumlanma başlar.',
    },
  };

  let body = '';
  if (phase === 'profaz') {
    body = `
  <ellipse cx="${cx}" cy="${cy}" rx="98" ry="76" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="${cx}" cy="${cy}" r="48" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5,4"/>
  <circle cx="118" cy="${cy}" r="5" fill="#d97706"/>
  <circle cx="242" cy="${cy}" r="5" fill="#d97706"/>
  <path d="M 162 104 L 174 118 M 174 104 L 162 118" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
  <path d="M 186 120 L 198 134 M 198 120 L 186 134" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <path d="M 168 132 L 180 144 M 180 132 L 168 144" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>`;
  } else if (phase === 'metafaz') {
    body = `
  <ellipse cx="${cx}" cy="${cy}" rx="104" ry="76" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="96" cy="${cy}" r="5" fill="#d97706"/>
  <circle cx="264" cy="${cy}" r="5" fill="#d97706"/>
  <line x1="96" y1="${cy}" x2="${cx}" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="96" y1="${cy}" x2="${cx}" y2="122" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="96" y1="${cy}" x2="${cx}" y2="158" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="264" y1="${cy}" x2="${cx}" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="264" y1="${cy}" x2="${cx}" y2="122" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="264" y1="${cy}" x2="${cx}" y2="158" stroke="#94a3b8" stroke-width="1.2"/>
  <path d="M 173 78 L 187 94 M 187 78 L 173 94" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M 173 114 L 187 130 M 187 114 L 173 130" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M 173 150 L 187 166 M 187 150 L 173 166" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (phase === 'anafaz') {
    body = `
  <ellipse cx="${cx}" cy="${cy}" rx="116" ry="74" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="84" cy="${cy}" r="5" fill="#d97706"/>
  <circle cx="276" cy="${cy}" r="5" fill="#d97706"/>
  <line x1="84" y1="${cy}" x2="138" y2="90" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="84" y1="${cy}" x2="138" y2="122" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="84" y1="${cy}" x2="138" y2="154" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="276" y1="${cy}" x2="222" y2="90" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="276" y1="${cy}" x2="222" y2="122" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="276" y1="${cy}" x2="222" y2="154" stroke="#94a3b8" stroke-width="1.2"/>
  <polyline points="148,82 138,90 148,98" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
  <polyline points="148,114 138,122 148,130" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <polyline points="148,146 138,154 148,162" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
  <polyline points="212,82 222,90 212,98" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
  <polyline points="212,114 222,122 212,130" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <polyline points="212,146 222,154 212,162" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>`;
  } else {
    body = `
  <path d="M 62 122 C 62 56, 154 56, 180 96 C 206 56, 298 56, 298 122 C 298 188, 206 188, 180 148 C 154 188, 62 188, 62 122 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="118" cy="${cy}" r="30" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="242" cy="${cy}" r="30" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8" stroke-dasharray="4,2"/>
  <path d="M 108 115 Q 118 108 128 118 M 110 130 Q 120 124 128 134" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 232 115 Q 242 108 252 118 M 234 130 Q 244 124 252 134" fill="none" stroke="#2563eb" stroke-width="2"/>`;
  }

  const meta = phaseMeta[phase];
  const title = options.title ?? `Mitoz Bölünme Evresi: ${meta.label}`;
  const desc = options.desc ?? meta.summary;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 245" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="360" height="245" fill="#ffffff"/>${body}
  <text x="${cx}" y="226" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">Mitoz — ${escapeXml(meta.label)}</text>
</svg>`;
}

export interface EnergyPyramidSvgOptions {
  producerEnergyKcal?: number;
  levels?: string[];
  title?: string;
  desc?: string;
}

export function createEnergyPyramidSvg(options: EnergyPyramidSvgOptions = {}): string {
  const baseEnergy = options.producerEnergyKcal ?? 10000;
  const levels = options.levels ?? [
    'Üreticiler (Ototroflar)',
    'Birincil Tüketiciler (Otçullar)',
    'İkincil Tüketiciler',
    'Üçüncül Tüketiciler',
  ];
  const colors = ['#bbf7d0', '#fef08a', '#fed7aa', '#fecaca'];
  const strokes = ['#15803d', '#a16207', '#c2410c', '#b91c1c'];

  const W = 400;
  const H = 260;
  const topY = 26;
  const bottomY = 226;
  const totalH = bottomY - topY;
  const n = levels.length;
  const sliceH = totalH / n;
  const cx = 190;
  const baseHalfW = 148;

  let markup = '';
  for (let i = 0; i < n; i++) {
    // i = 0 is bottom (producers), i = n-1 is top
    const yBot = bottomY - i * sliceH;
    const yTop = yBot - sliceH;
    const hwBot = baseHalfW * ((n - i) / n);
    const hwTop = baseHalfW * ((n - i - 1) / n);
    const energy = baseEnergy / Math.pow(10, i);

    markup += `\n  <polygon points="${fmt(cx - hwBot)},${fmt(yBot)} ${fmt(cx + hwBot)},${fmt(yBot)} ${fmt(cx + hwTop)},${fmt(yTop)} ${fmt(cx - hwTop)},${fmt(yTop)}" fill="${colors[i % colors.length]}" stroke="${strokes[i % strokes.length]}" stroke-width="1.8"/>`;
    markup += `\n  <text x="${cx}" y="${fmt((yBot + yTop) / 2 + 4)}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">${escapeXml(levels[i])}</text>`;
    markup += `\n  <text x="${fmt(cx + hwBot + 10)}" y="${fmt((yBot + yTop) / 2 + 4)}" font-size="11" fill="#334155">${fmt(energy, energy < 10 ? 1 : 0)} kcal</text>`;
  }

  const title = options.title ?? 'Ekolojik Enerji Piramidi (%10 Yasası)';
  const desc =
    options.desc ??
    `Üreticilerde ${baseEnergy} kcal ile başlayıp her trofik düzeyde %10 enerji aktarımı gösteren ekoloji piramidi.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>${markup}
  <text x="${W / 2}" y="248" font-size="11" fill="#475569" text-anchor="middle">Her basamakta enerjinin yaklaşık %10&apos;u bir üst trofik düzeye aktarılır.</text>
</svg>`;
}
