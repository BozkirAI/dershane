/**
 * Interactive Simulation: Dalga Mekaniği ve Optik Laboratuvarı (10. Sınıf Fizik)
 */

import type { SimulationDefinition } from '../types/engines';
import { createWaveSvg } from '../assets/svg/physics';

function round(n: number, decimals = 3): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  frequency: 5,
  amplitude: 2,
  wavelength: 4,
};

export const waveOpticsLab: SimulationDefinition = {
  id: 'sim-wave-optics-lab',
  title: 'Enine Dalga ve Yayılma Hızı Laboratuvarı',
  description:
    'Frekans (f), genlik (A) ve dalga boyu (λ) parametrelerini değiştirerek periyot (T) ve dalga yayılma hızını (v = λ·f) canlı dalga grafiğinde görün.',
  grade: 10,
  subjectId: 'fizik',
  topicIds: ['fiz-10-t-dalgalar', 'dalgalar'],
  parameters: [
    { key: 'frequency', label: 'Frekans (f)', min: 0.5, max: 20, step: 0.5, unit: 'Hz', defaultValue: 5 },
    { key: 'amplitude', label: 'Genlik (A)', min: 0.5, max: 5, step: 0.5, unit: 'm', defaultValue: 2 },
    { key: 'wavelength', label: 'Dalga Boyu (λ)', min: 1, max: 12, step: 0.5, unit: 'm', defaultValue: 4 },
  ],
  defaultParams,
  compute(params) {
    const frequency = Math.max(0.1, params.frequency ?? defaultParams.frequency);
    const amplitude = Math.max(0.1, params.amplitude ?? defaultParams.amplitude);
    const wavelength = Math.max(0.1, params.wavelength ?? defaultParams.wavelength);

    const period = 1 / frequency;
    const speed = wavelength * frequency;
    const angularFreq = 2 * Math.PI * frequency;

    return {
      outputs: {
        frequency: round(frequency, 2),
        period: round(period, 3),
        wavelength: round(wavelength, 2),
        amplitude: round(amplitude, 2),
        waveSpeed: round(speed, 2),
        angularFrequency: round(angularFreq, 2),
      },
      metrics: [
        { key: 'waveSpeed', label: 'Yayılma Hızı (v = λ·f)', value: round(speed, 2), unit: 'm/s' },
        { key: 'period', label: 'Periyot (T = 1/f)', value: round(period, 3), unit: 's' },
        { key: 'wavelength', label: 'Dalga Boyu (λ)', value: round(wavelength, 2), unit: 'm' },
        { key: 'amplitude', label: 'Genlik (A)', value: round(amplitude, 2), unit: 'm' },
      ],
      summary: `f = ${frequency} Hz ve λ = ${wavelength} m için yayılma hızı v = ${round(speed, 2)} m/s, periyot T = ${round(period, 3)} s.`,
    };
  },
  renderSvg(params) {
    const frequency = Math.max(0.1, params.frequency ?? defaultParams.frequency);
    const amplitude = Math.max(0.1, params.amplitude ?? defaultParams.amplitude);
    const wavelength = Math.max(0.1, params.wavelength ?? defaultParams.wavelength);
    const cycles = Math.max(1.5, Math.min(5, 10 / wavelength));
    return createWaveSvg({
      amplitude,
      wavelength,
      frequencyHz: frequency,
      cycles,
      unit: 'm',
    });
  },
};
