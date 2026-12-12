/**
 * Interactive Simulation: Ohm Yasası ve Seri/Paralel Devre Laboratuvarı (10. Sınıf Fizik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createCircuitSvg } from '../assets/svg/physics';

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  voltage: 24,
  r1: 4,
  r2: 8,
  parallel: 0, // 0 = series, 1 = parallel
};

export const ohmCircuitLab: SimulationDefinition = {
  id: 'sim-ohm-circuit-lab',
  title: 'Ohm Yasası ve Seri / Paralel Devre Laboratuvarı',
  description:
    'Üreteç gerilimi (V), R₁ ve R₂ dirençleri ile bağlantı türünü değiştirerek eşdeğer direnç, anakol akımı ve elektriksel gücü hesaplayın.',
  grade: 10,
  subjectId: 'fizik',
  topicIds: ['fiz-10-t-elektrik', 'elektrik-ve-manyetizma'],
  parameters: [
    { key: 'voltage', label: 'Gerilim (V)', min: 1, max: 120, step: 1, unit: 'V', defaultValue: 24 },
    { key: 'r1', label: 'Direnç R₁', min: 1, max: 50, step: 1, unit: 'Ω', defaultValue: 4 },
    { key: 'r2', label: 'Direnç R₂', min: 1, max: 50, step: 1, unit: 'Ω', defaultValue: 8 },
    { key: 'parallel', label: 'Bağlantı (0: Seri, 1: Paralel)', min: 0, max: 1, step: 1, defaultValue: 0 },
  ],
  defaultParams,
  compute(params) {
    const voltage = Math.max(0.1, params.voltage ?? defaultParams.voltage);
    const r1 = Math.max(0.5, params.r1 ?? defaultParams.r1);
    const r2 = Math.max(0.5, params.r2 ?? defaultParams.r2);
    const isParallel = (params.parallel ?? defaultParams.parallel) >= 0.5;

    const rEq = isParallel ? (r1 * r2) / (r1 + r2) : r1 + r2;
    const totalCurrent = voltage / rEq;
    const powerW = voltage * totalCurrent;
    const i1 = isParallel ? voltage / r1 : totalCurrent;
    const i2 = isParallel ? voltage / r2 : totalCurrent;

    return {
      outputs: {
        mode: isParallel ? 'parallel' : 'series',
        equivalentResistance: round(rEq),
        totalCurrent: round(totalCurrent),
        i1: round(i1),
        i2: round(i2),
        powerW: round(powerW),
      },
      metrics: [
        { key: 'equivalentResistance', label: 'Eşdeğer Direnç (R_eş)', value: round(rEq), unit: 'Ω' },
        { key: 'totalCurrent', label: 'Anakol Akımı (I)', value: round(totalCurrent), unit: 'A' },
        { key: 'i1', label: 'R₁ Akımı (I₁)', value: round(i1), unit: 'A' },
        { key: 'i2', label: 'R₂ Akımı (I₂)', value: round(i2), unit: 'A' },
        { key: 'powerW', label: 'Toplam Güç (P)', value: round(powerW), unit: 'W' },
      ],
      summary: `${isParallel ? 'Paralel' : 'Seri'} devrede R_eş = ${round(rEq)} Ω, I = ${round(totalCurrent)} A, P = ${round(powerW)} W.`,
    };
  },
  renderSvg(params) {
    const voltageV = Math.max(0.1, params.voltage ?? defaultParams.voltage);
    const r1Ohm = Math.max(0.5, params.r1 ?? defaultParams.r1);
    const r2Ohm = Math.max(0.5, params.r2 ?? defaultParams.r2);
    const mode = (params.parallel ?? defaultParams.parallel) >= 0.5 ? 'parallel' : 'series';
    return createCircuitSvg({ mode, voltageV, r1Ohm, r2Ohm });
  },
};
