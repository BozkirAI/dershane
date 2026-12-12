/**
 * Interactive Simulation: Bohr Atom Modeli ve Katman Elektron Dağılımı (9 & 11. Sınıf Kimya)
 */

import type { SimulationDefinition } from '../types/engines';
import { createBohrAtomSvg, getBohrShells } from '../assets/svg/chemistry';

const ELEMENTS: Record<number, { symbol: string; name: string; category: string }> = {
  1: { symbol: 'H', name: 'Hidrojen', category: 'Ametal' },
  2: { symbol: 'He', name: 'Helyum', category: 'Soygaz' },
  3: { symbol: 'Li', name: 'Lityum', category: 'Alkali Metal' },
  4: { symbol: 'Be', name: 'Berilyum', category: 'Toprak Alkali Metal' },
  5: { symbol: 'B', name: 'Bor', category: 'Yarı Metal' },
  6: { symbol: 'C', name: 'Karbon', category: 'Ametal' },
  7: { symbol: 'N', name: 'Azot', category: 'Ametal' },
  8: { symbol: 'O', name: 'Oksijen', category: 'Ametal' },
  9: { symbol: 'F', name: 'Flor', category: 'Halojen (Ametal)' },
  10: { symbol: 'Ne', name: 'Neon', category: 'Soygaz' },
  11: { symbol: 'Na', name: 'Sodyum', category: 'Alkali Metal' },
  12: { symbol: 'Mg', name: 'Magnezyum', category: 'Toprak Alkali Metal' },
  13: { symbol: 'Al', name: 'Alüminyum', category: 'Metal' },
  14: { symbol: 'Si', name: 'Silisyum', category: 'Yarı Metal' },
  15: { symbol: 'P', name: 'Fosfor', category: 'Ametal' },
  16: { symbol: 'S', name: 'Kükürt', category: 'Ametal' },
  17: { symbol: 'Cl', name: 'Klor', category: 'Halojen (Ametal)' },
  18: { symbol: 'Ar', name: 'Argon', category: 'Soygaz' },
  19: { symbol: 'K', name: 'Potasyum', category: 'Alkali Metal' },
  20: { symbol: 'Ca', name: 'Kalsiyum', category: 'Toprak Alkali Metal' },
};

const defaultParams: Record<string, number> = {
  atomicNumber: 11,
};

export const bohrAtomBuilder: SimulationDefinition = {
  id: 'sim-bohr-atom-builder',
  title: 'Bohr Atom Oluşturucu ve Periyodik Konum (Z = 1..20)',
  description:
    'Atom numarasını (Z) seçerek katman elektron dizilimini (2-8-8-2), değerlik elektron sayısını, periyot ve IUPAC/A grubunu anında belirleyin.',
  grade: [9, 11],
  subjectId: 'kimya',
  topicIds: ['kim-9-t-atom-yapisi', 'kim-11-t-modern-atom'],
  parameters: [
    { key: 'atomicNumber', label: 'Atom Numarası (Z)', min: 1, max: 20, step: 1, defaultValue: 11 },
  ],
  defaultParams,
  compute(params) {
    const z = Math.max(1, Math.min(20, Math.round(params.atomicNumber ?? defaultParams.atomicNumber)));
    const el = ELEMENTS[z];
    const shells = getBohrShells(z);
    const period = shells.length;
    const valence = shells[shells.length - 1] ?? 0;
    const groupA = z === 2 ? '8A' : `${valence}A`;
    const shellDistribution = shells.join('-');

    return {
      outputs: {
        atomicNumber: z,
        symbol: el.symbol,
        name: el.name,
        category: el.category,
        shellDistribution,
        period,
        group: groupA,
        valenceElectrons: valence,
      },
      metrics: [
        { key: 'element', label: 'Element', value: `${el.name} (${el.symbol})` },
        { key: 'shellDistribution', label: 'Katman Dizilimi', value: shellDistribution },
        { key: 'period', label: 'Periyot', value: `${period}. Periyot` },
        { key: 'group', label: 'Grup', value: groupA },
        { key: 'category', label: 'Sınıf', value: el.category },
      ],
      summary: `${el.name} (Z=${z}): Katman dağılımı ${shellDistribution}, ${period}. Periyot ${groupA} grubu (${el.category}).`,
    };
  },
  renderSvg(params) {
    const z = Math.max(1, Math.min(20, Math.round(params.atomicNumber ?? defaultParams.atomicNumber)));
    return createBohrAtomSvg({ atomicNumber: z, charge: 0 });
  },
};
