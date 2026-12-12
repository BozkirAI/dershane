/**
 * Interactive Simulation: 2B Vektör Toplama ve Bileşenler (11. Sınıf Fizik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createVectorAdditionSvg } from '../assets/svg/physics';

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  f1: 6,
  theta1: 0,
  f2: 8,
  theta2: 90,
};

export const vectorAddition: SimulationDefinition = {
  id: 'sim-vector-addition',
  title: 'İki Boyutta Vektör Toplama ve Bileşke',
  description:
    'İki kuvvet vektörünün büyüklük ve açılarını ayarlayarak paralelkenar yöntemini, x-y bileşenlerini ve bileşke vektör R değerini gözlemleyin.',
  grade: 11,
  subjectId: 'fizik',
  topicIds: ['fiz-11-t-vektorler', 'vektorler'],
  parameters: [
    { key: 'f1', label: 'F₁ Büyüklüğü', min: 1, max: 30, step: 1, unit: 'N', defaultValue: 6 },
    { key: 'theta1', label: 'F₁ Açısı (θ₁)', min: 0, max: 360, step: 5, unit: '°', defaultValue: 0 },
    { key: 'f2', label: 'F₂ Büyüklüğü', min: 1, max: 30, step: 1, unit: 'N', defaultValue: 8 },
    { key: 'theta2', label: 'F₂ Açısı (θ₂)', min: 0, max: 360, step: 5, unit: '°', defaultValue: 90 },
  ],
  defaultParams,
  compute(params) {
    const f1 = params.f1 ?? defaultParams.f1;
    const t1 = params.theta1 ?? defaultParams.theta1;
    const f2 = params.f2 ?? defaultParams.f2;
    const t2 = params.theta2 ?? defaultParams.theta2;

    const r1 = (t1 * Math.PI) / 180;
    const r2 = (t2 * Math.PI) / 180;
    const rx = f1 * Math.cos(r1) + f2 * Math.cos(r2);
    const ry = f1 * Math.sin(r1) + f2 * Math.sin(r2);
    const magnitude = Math.hypot(rx, ry);
    const angleDeg = ((Math.atan2(ry, rx) * 180) / Math.PI + 360) % 360;

    return {
      outputs: {
        rx: round(rx),
        ry: round(ry),
        resultant: round(magnitude),
        resultantAngleDeg: round(angleDeg, 1),
      },
      metrics: [
        { key: 'resultant', label: 'Bileşke Büyüklüğü (R)', value: round(magnitude), unit: 'N' },
        { key: 'resultantAngleDeg', label: 'Bileşke Açısı (θ_R)', value: round(angleDeg, 1), unit: '°' },
        { key: 'rx', label: 'Yatay Bileşen (Rx)', value: round(rx), unit: 'N' },
        { key: 'ry', label: 'Düşey Bileşen (Ry)', value: round(ry), unit: 'N' },
      ],
      summary: `Bileşke kuvvet R = ${round(magnitude)} N, yönü ${round(angleDeg, 1)}° (Rx = ${round(rx)} N, Ry = ${round(ry)} N).`,
    };
  },
  renderSvg(params) {
    return createVectorAdditionSvg({
      f1: params.f1 ?? defaultParams.f1,
      angle1Deg: params.theta1 ?? defaultParams.theta1,
      f2: params.f2 ?? defaultParams.f2,
      angle2Deg: params.theta2 ?? defaultParams.theta2,
    });
  },
};
