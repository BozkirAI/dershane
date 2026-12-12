/**
 * Interactive Simulation: Popülasyon Ekolojisi — Lojistik Büyüme (S-Tipi Eğri) (11. Sınıf Biyoloji)
 */

import type { SimulationDefinition } from '../types/engines';

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

function escapeXml(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const defaultParams: Record<string, number> = {
  r: 0.4,
  carryingCapacity: 500,
  initialPop: 25,
  timeSpan: 20,
};

function logisticN(t: number, n0: number, k: number, r: number): number {
  const denom = 1 + ((k - n0) / n0) * Math.exp(-r * t);
  return k / denom;
}

export const populationEcology: SimulationDefinition = {
  id: 'sim-population-ecology',
  title: 'Popülasyon Ekolojisi: Lojistik Büyüme (S-Tipi Eğri)',
  description:
    'Büyüme hızı (r), taşıma kapasitesi (K) ve başlangıç birey sayısını (N₀) değiştirerek S-tipi büyüme eğrisini ve çevre direncini inceleyin.',
  grade: 11,
  subjectId: 'biyoloji',
  topicIds: ['bio-11-t-populasyon-ekolojisi', 'komunite-ve-populasyon-ekolojisi'],
  parameters: [
    { key: 'r', label: 'İçsel Büyüme Hızı (r)', min: 0.1, max: 1.2, step: 0.05, defaultValue: 0.4 },
    { key: 'carryingCapacity', label: 'Taşıma Kapasitesi (K)', min: 100, max: 2000, step: 50, unit: 'birey', defaultValue: 500 },
    { key: 'initialPop', label: 'Başlangıç Popülasyonu (N₀)', min: 5, max: 400, step: 5, unit: 'birey', defaultValue: 25 },
    { key: 'timeSpan', label: 'Zaman Aralığı (t)', min: 10, max: 40, step: 2, unit: 'yıl', defaultValue: 20 },
  ],
  defaultParams,
  compute(params) {
    const r = Math.max(0.05, params.r ?? defaultParams.r);
    const K = Math.max(50, params.carryingCapacity ?? defaultParams.carryingCapacity);
    const N0 = Math.max(1, Math.min(K * 1.5, params.initialPop ?? defaultParams.initialPop));
    const T = Math.max(5, params.timeSpan ?? defaultParams.timeSpan);

    const nFinal = logisticN(T, N0, K, r);
    const maxGrowthRate = (r * K) / 4; // occurs at N = K / 2
    const inflectionTime =
      N0 < K ? Math.max(0, Math.log((K - N0) / N0) / r) : 0;
    const envResistanceAtEnd = Math.max(0, Math.min(100, (nFinal / K) * 100));

    return {
      outputs: {
        finalPopulation: Math.round(nFinal),
        carryingCapacity: K,
        maxGrowthRate: round(maxGrowthRate, 1),
        inflectionTime: round(inflectionTime, 1),
        capacityPercent: round(envResistanceAtEnd, 1),
      },
      metrics: [
        { key: 'carryingCapacity', label: 'Taşıma Kapasitesi (K)', value: K, unit: 'birey' },
        { key: 'finalPopulation', label: `t = ${T} Yıl Sonu Popülasyon`, value: Math.round(nFinal), unit: 'birey' },
        { key: 'maxGrowthRate', label: 'Maksimum Büyüme Hızı (K/2)', value: round(maxGrowthRate, 1), unit: 'birey/yıl' },
        { key: 'inflectionTime', label: 'En Hızlı Büyüme Zamanı (t_dönüm)', value: round(inflectionTime, 1), unit: 'yıl' },
        { key: 'capacityPercent', label: 'Kapasite Doluluk Oranı', value: `%${round(envResistanceAtEnd, 1)}` },
      ],
      summary: `K = ${K} taşıma kapasitesinde t = ${T} sonunda popülasyon ${Math.round(nFinal)} bireye ulaşır (en hızlı büyüme t ≈ ${round(inflectionTime, 1)} yıl).`,
    };
  },
  renderSvg(params) {
    const r = Math.max(0.05, params.r ?? defaultParams.r);
    const K = Math.max(50, params.carryingCapacity ?? defaultParams.carryingCapacity);
    const N0 = Math.max(1, Math.min(K * 1.5, params.initialPop ?? defaultParams.initialPop));
    const T = Math.max(5, params.timeSpan ?? defaultParams.timeSpan);

    const W = 400;
    const H = 250;
    const padL = 52;
    const padR = 24;
    const padT = 30;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = Math.max(K * 1.18, N0 * 1.15);

    const sx = (t: number) => padL + (t / T) * plotW;
    const sy = (n: number) => H - padB - (n / maxY) * plotH;

    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * T;
      const n = logisticN(t, N0, K, r);
      pts.push(`${round(sx(t))},${round(sy(n))}`);
    }

    const kY = sy(K);
    const halfKY = sy(K / 2);
    const title = `Lojistik Popülasyon Büyümesi (K = ${K}, r = ${r})`;
    const desc = `Başlangıç popülasyonu ${N0}, taşıma kapasitesi ${K} ve büyüme hızı ${r} olan S-tipi lojistik büyüme eğrisi.`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>${escapeXml(desc)}</desc>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#334155" stroke-width="1.6"/>
  <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#334155" stroke-width="1.6"/>
  <!-- Carrying Capacity K line -->
  <line x1="${padL}" y1="${round(kY)}" x2="${W - padR}" y2="${round(kY)}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="${W - padR - 4}" y="${round(kY - 6)}" font-size="11" font-weight="bold" fill="#b91c1c" text-anchor="end">Taşıma Kapasitesi K = ${K}</text>
  <!-- K/2 inflection line -->
  <line x1="${padL}" y1="${round(halfKY)}" x2="${W - padR}" y2="${round(halfKY)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="${padL - 6}" y="${round(halfKY + 4)}" font-size="10" fill="#64748b" text-anchor="end">K/2</text>
  <text x="${padL - 6}" y="${round(kY + 4)}" font-size="10" fill="#b91c1c" text-anchor="end">${K}</text>
  <text x="${padL - 6}" y="${H - padB + 4}" font-size="10" fill="#334155" text-anchor="end">0</text>
  <!-- S-Curve -->
  <polyline points="${pts.join(' ')}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="${padL}" cy="${round(sy(N0))}" r="4" fill="#15803d"/>
  <text x="${padL + 8}" y="${round(sy(N0) - 6)}" font-size="11" font-weight="bold" fill="#15803d">N₀ = ${N0}</text>
  <text x="${W / 2}" y="${H - 10}" font-size="11" fill="#334155" text-anchor="middle">Zaman (0 → ${T} yıl)</text>
  <text x="16" y="${padT + 8}" font-size="11" fill="#334155">N</text>
</svg>`;
  },
};
