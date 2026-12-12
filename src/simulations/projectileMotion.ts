/**
 * Interactive Simulation: Eğik Atış Hareketi (11. Sınıf Fizik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createProjectileSvg } from '../assets/svg/physics';

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  v0: 40,
  angleDeg: 45,
  g: 9.8,
};

export const projectileMotion: SimulationDefinition = {
  id: 'sim-projectile-motion',
  title: 'Eğik Atış Yörünge Simülasyonu',
  description:
    'Başlangıç hızı (v₀), atış açısı (θ) ve yer çekimi ivmesini (g) değiştirerek menzil, maksimum yükseklik ve uçuş süresini analiz edin.',
  grade: 11,
  subjectId: 'fizik',
  topicIds: ['fiz-11-t-atislar', 'iki-boyutta-hareket'],
  parameters: [
    { key: 'v0', label: 'İlk Hız (v₀)', min: 5, max: 100, step: 1, unit: 'm/s', defaultValue: 40 },
    { key: 'angleDeg', label: 'Atış Açısı (θ)', min: 5, max: 85, step: 1, unit: '°', defaultValue: 45 },
    { key: 'g', label: 'Yer Çekimi (g)', min: 1.6, max: 20, step: 0.2, unit: 'm/s²', defaultValue: 9.8 },
  ],
  defaultParams,
  compute(params) {
    const v0 = Math.max(1, params.v0 ?? defaultParams.v0);
    const angleDeg = Math.max(5, Math.min(85, params.angleDeg ?? defaultParams.angleDeg));
    const g = Math.max(0.5, params.g ?? defaultParams.g);
    const rad = (angleDeg * Math.PI) / 180;

    const vx = v0 * Math.cos(rad);
    const vy = v0 * Math.sin(rad);
    const tRise = vy / g;
    const tFlight = 2 * tRise;
    const hMax = (vy * vy) / (2 * g);
    const range = vx * tFlight;

    return {
      outputs: {
        vx: round(vx),
        vy: round(vy),
        tRise: round(tRise),
        flightTime: round(tFlight),
        maxHeight: round(hMax),
        range: round(range),
      },
      metrics: [
        { key: 'range', label: 'Yatay Menzil (X)', value: round(range), unit: 'm' },
        { key: 'maxHeight', label: 'Maksimum Yükseklik (h_max)', value: round(hMax), unit: 'm' },
        { key: 'flightTime', label: 'Uçuş Süresi (t_uçuş)', value: round(tFlight), unit: 's' },
        { key: 'vx', label: 'Yatay Hız (v₀x)', value: round(vx), unit: 'm/s' },
        { key: 'vy', label: 'Düşey Hız (v₀y)', value: round(vy), unit: 'm/s' },
      ],
      summary: `v₀ = ${v0} m/s, θ = ${angleDeg}° için menzil ${round(range)} m, tepe yüksekliği ${round(hMax)} m, uçuş süresi ${round(tFlight)} s.`,
    };
  },
  renderSvg(params) {
    return createProjectileSvg({
      v0: params.v0 ?? defaultParams.v0,
      angleDeg: params.angleDeg ?? defaultParams.angleDeg,
      g: params.g ?? defaultParams.g,
    });
  },
};
