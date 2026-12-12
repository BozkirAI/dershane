/**
 * Interactive Simulation: Birim Çember ve Trigonometrik Oranlar (11. Sınıf Matematik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createUnitCircleSvg } from '../assets/svg/geometry';

function round(n: number, decimals = 4): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  angleDeg: 30,
  showTan: 1,
  showCot: 0,
};

export const trigonometryUnitCircle: SimulationDefinition = {
  id: 'sim-trigonometry-unit-circle',
  title: 'Birim Çember ve Trigonometrik Oranlar',
  description:
    'Açı θ değiştikçe birim çember üzerindeki P(cos θ, sin θ) noktasını, sin, cos, tan ve cot izdüşümlerini anlık gözlemleyin.',
  grade: 11,
  subjectId: 'matematik',
  topicIds: ['mat-11-t-trigonometri', 'trigonometri'],
  parameters: [
    { key: 'angleDeg', label: 'Açı (θ)', min: 0, max: 360, step: 1, unit: '°', defaultValue: 30 },
    { key: 'showTan', label: 'tan Ekseni (0/1)', min: 0, max: 1, step: 1, defaultValue: 1 },
    { key: 'showCot', label: 'cot Ekseni (0/1)', min: 0, max: 1, step: 1, defaultValue: 0 },
  ],
  defaultParams,
  compute(params) {
    const deg = (((params.angleDeg ?? defaultParams.angleDeg) % 360) + 360) % 360;
    const rad = (deg * Math.PI) / 180;
    const sinV = round(Math.sin(rad));
    const cosV = round(Math.cos(rad));
    const tanV = Math.abs(cosV) < 1e-6 ? 'Tanımsız' : round(Math.tan(rad));
    const cotV = Math.abs(sinV) < 1e-6 ? 'Tanımsız' : round(cosV / sinV);
    const quadrant =
      deg === 0 || deg === 90 || deg === 180 || deg === 270 || deg === 360
        ? 'Eksen Üzerinde'
        : deg < 90
          ? 'I. Bölge'
          : deg < 180
            ? 'II. Bölge'
            : deg < 270
              ? 'III. Bölge'
              : 'IV. Bölge';

    return {
      outputs: {
        angleDeg: round(deg, 1),
        radians: round(rad),
        sin: sinV,
        cos: cosV,
        tan: tanV,
        cot: cotV,
        quadrant,
      },
      metrics: [
        { key: 'sin', label: 'sin θ', value: sinV },
        { key: 'cos', label: 'cos θ', value: cosV },
        { key: 'tan', label: 'tan θ', value: tanV },
        { key: 'cot', label: 'cot θ', value: cotV },
        { key: 'radians', label: 'Radyan', value: round(rad, 3), unit: 'rad' },
        { key: 'quadrant', label: 'Bölge', value: quadrant },
      ],
      summary: `θ = ${round(deg, 1)}° (${quadrant}): sin θ = ${sinV}, cos θ = ${cosV}, tan θ = ${tanV}.`,
    };
  },
  renderSvg(params) {
    const deg = params.angleDeg ?? defaultParams.angleDeg;
    const showTan = (params.showTan ?? defaultParams.showTan) >= 0.5;
    const showCot = (params.showCot ?? defaultParams.showCot) >= 0.5;
    return createUnitCircleSvg({
      angleDeg: deg,
      showSin: true,
      showCos: true,
      showTan,
      showCot,
      showQuadrants: true,
    });
  },
};
