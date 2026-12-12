/**
 * Interactive Simulation: İdeal Gaz Pistonu ve P-V İzotermi (11. Sınıf Kimya)
 */

import type { SimulationDefinition } from '../types/engines';
import { createGasPistonSvg } from '../assets/svg/chemistry';

const R_ATM = 0.08206; // L·atm / (mol·K)
const R_JOULE = 8.314; // J / (mol·K)

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  moles: 1,
  temperatureK: 300,
  volumeL: 8.2,
};

export const idealGasPiston: SimulationDefinition = {
  id: 'sim-ideal-gas-piston',
  title: 'İdeal Gaz Yasası Pistonu (P·V = n·R·T)',
  description:
    'Mol sayısı (n), mutlak sıcaklık (T) ve hacmi (V) değiştirerek gaz basıncı (P), P-V izoterm eğrisi ve ortalama kinetik enerjiyi gözlemleyin.',
  grade: 11,
  subjectId: 'kimya',
  topicIds: ['kim-11-t-gazlar', 'gazlar'],
  parameters: [
    { key: 'moles', label: 'Mol Sayısı (n)', min: 0.2, max: 5, step: 0.2, unit: 'mol', defaultValue: 1 },
    { key: 'temperatureK', label: 'Sıcaklık (T)', min: 150, max: 600, step: 10, unit: 'K', defaultValue: 300 },
    { key: 'volumeL', label: 'Hacim (V)', min: 2, max: 25, step: 0.5, unit: 'L', defaultValue: 8.2 },
  ],
  defaultParams,
  compute(params) {
    const n = Math.max(0.1, params.moles ?? defaultParams.moles);
    const T = Math.max(50, params.temperatureK ?? defaultParams.temperatureK);
    const V = Math.max(0.5, params.volumeL ?? defaultParams.volumeL);

    const pressureAtm = (n * R_ATM * T) / V;
    const tempC = T - 273.15;
    // Average translational kinetic energy per mole: Ek = (3/2) * R * T (kJ/mol)
    const molarEkKj = (1.5 * R_JOULE * T) / 1000;
    const totalEkKj = n * molarEkKj;

    return {
      outputs: {
        pressureAtm: round(pressureAtm),
        temperatureC: round(tempC, 1),
        molarKineticEnergyKj: round(molarEkKj),
        totalKineticEnergyKj: round(totalEkKj),
        pvProduct: round(pressureAtm * V),
      },
      metrics: [
        { key: 'pressureAtm', label: 'Basınç (P)', value: round(pressureAtm), unit: 'atm' },
        { key: 'temperatureC', label: 'Sıcaklık (°C)', value: round(tempC, 1), unit: '°C' },
        { key: 'molarKineticEnergyKj', label: 'Molar Ortalama Kinetik Enerji', value: round(molarEkKj), unit: 'kJ/mol' },
        { key: 'totalKineticEnergyKj', label: 'Toplam Kinetik Enerji', value: round(totalEkKj), unit: 'kJ' },
      ],
      summary: `n = ${n} mol, T = ${T} K, V = ${V} L için basınç P = ${round(pressureAtm)} atm, molar kinetik enerji ${round(molarEkKj)} kJ/mol.`,
    };
  },
  renderSvg(params) {
    const n = Math.max(0.1, params.moles ?? defaultParams.moles);
    const T = Math.max(50, params.temperatureK ?? defaultParams.temperatureK);
    const V = Math.max(0.5, params.volumeL ?? defaultParams.volumeL);
    const pressureAtm = (n * R_ATM * T) / V;
    return createGasPistonSvg({
      volumeL: V,
      maxVolumeL: 25,
      pressureAtm,
      temperatureK: T,
      moles: n,
    });
  },
};
