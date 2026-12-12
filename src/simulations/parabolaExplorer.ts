/**
 * Interactive Simulation: Parabol ve İkinci Dereceden Fonksiyon Keşfi (10-11. Sınıf Matematik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createParabolaSvg } from '../assets/svg/geometry';

function round(n: number, decimals = 3): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  a: 1,
  b: -4,
  c: 3,
};

export const parabolaExplorer: SimulationDefinition = {
  id: 'sim-parabola-explorer',
  title: 'Parabol Keşif Laboratuvarı (y = ax² + bx + c)',
  description:
    'a, b ve c katsayılarını değiştirerek parabolün tepe noktasını T(r, k), diskriminantı (Δ) ve gerçek köklerini inceleyin.',
  grade: [10, 11],
  subjectId: 'matematik',
  topicIds: ['mat-10-t-ikinci-derece', 'mat-11-t-parabol'],
  parameters: [
    { key: 'a', label: 'a katsayısı', min: -5, max: 5, step: 0.5, defaultValue: 1 },
    { key: 'b', label: 'b katsayısı', min: -10, max: 10, step: 1, defaultValue: -4 },
    { key: 'c', label: 'c sabit terimi', min: -10, max: 10, step: 1, defaultValue: 3 },
  ],
  defaultParams,
  compute(params) {
    let a = params.a ?? defaultParams.a;
    if (Math.abs(a) < 1e-6) a = 0.5;
    const b = params.b ?? defaultParams.b;
    const c = params.c ?? defaultParams.c;

    const r = round(-b / (2 * a));
    const k = round(a * r * r + b * r + c);
    const delta = round(b * b - 4 * a * c);
    const direction = a > 0 ? 'Kollar Yukarı (Minimum)' : 'Kollar Aşağı (Maksimum)';

    let rootsLabel = 'Gerçek kök yok (Δ < 0)';
    let x1: number | string = 'Yok';
    let x2: number | string = 'Yok';
    if (delta > 0) {
      const sq = Math.sqrt(delta);
      x1 = round((-b - sq) / (2 * a));
      x2 = round((-b + sq) / (2 * a));
      rootsLabel = `x₁ = ${x1}, x₂ = ${x2}`;
    } else if (delta === 0) {
      x1 = r;
      x2 = r;
      rootsLabel = `Çift katlı kök x₁ = x₂ = ${r}`;
    }

    return {
      outputs: {
        a,
        b,
        c,
        vertexX: r,
        vertexY: k,
        discriminant: delta,
        x1,
        x2,
        direction,
      },
      metrics: [
        { key: 'vertex', label: 'Tepe Noktası T(r, k)', value: `(${r}, ${k})` },
        { key: 'discriminant', label: 'Diskriminant (Δ)', value: delta },
        { key: 'roots', label: 'Gerçek Kökler', value: rootsLabel },
        { key: 'direction', label: 'Parabol Yönü', value: direction },
      ],
      summary: `Tepe noktası T(${r}, ${k}), Δ = ${delta}, ${rootsLabel}.`,
    };
  },
  renderSvg(params) {
    let a = params.a ?? defaultParams.a;
    if (Math.abs(a) < 1e-6) a = 0.5;
    const b = params.b ?? defaultParams.b;
    const c = params.c ?? defaultParams.c;
    return createParabolaSvg({
      a,
      b,
      c,
      showVertex: true,
      showRoots: true,
      showAxisOfSymmetry: true,
    });
  },
};
