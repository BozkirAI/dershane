/**
 * Interactive Simulation: Asit-Baz Titrasyon ve pH Ölçeği Laboratuvarı (10. Sınıf Kimya)
 */

import type { SimulationDefinition } from '../types/engines';
import { createPhScaleSvg } from '../assets/svg/chemistry';

function round(n: number, decimals = 2): number {
  const val = Number(n.toFixed(decimals));
  return Object.is(val, -0) ? 0 : val;
}

const defaultParams: Record<string, number> = {
  acidVolumeMl: 50,
  acidMolarity: 0.1,
  baseVolumeMl: 30,
  baseMolarity: 0.1,
};

function computeMixturePh(params: Record<string, number>) {
  const vAcid = Math.max(0, params.acidVolumeMl ?? defaultParams.acidVolumeMl);
  const mAcid = Math.max(0.001, params.acidMolarity ?? defaultParams.acidMolarity);
  const vBase = Math.max(0, params.baseVolumeMl ?? defaultParams.baseVolumeMl);
  const mBase = Math.max(0.001, params.baseMolarity ?? defaultParams.baseMolarity);

  const totalV = Math.max(1, vAcid + vBase); // mL
  const nH = vAcid * mAcid; // mmol H+
  const nOH = vBase * mBase; // mmol OH-
  const diff = nH - nOH;

  let ph: number;
  if (Math.abs(diff) < 1e-7) {
    ph = 7;
  } else if (diff > 0) {
    const cH = diff / totalV; // mol/L
    ph = -Math.log10(cH);
  } else {
    const cOH = -diff / totalV; // mol/L
    const poh = -Math.log10(cOH);
    ph = 14 - poh;
  }

  ph = Math.max(0, Math.min(14, ph));
  const poh = 14 - ph;
  const nature = ph < 6.95 ? 'Asidik' : ph > 7.05 ? 'Bazik' : 'Nötr (Eşdeğerlik Noktası)';
  const litmusColor = ph < 6.95 ? 'Kırmızı' : ph > 7.05 ? 'Mavi' : 'Mor (Değişmez)';
  const phenolphthalein = ph >= 8.2 ? 'Pembe' : 'Renksiz';

  return { ph, poh, nature, litmusColor, phenolphthalein, totalV, nH, nOH };
}

export const phTitrationLab: SimulationDefinition = {
  id: 'sim-ph-titration-lab',
  title: 'Asit-Baz Titrasyon ve pH Göstergesi',
  description:
    'Kuvvetli asit (HCl) ve kuvvetli baz (NaOH) hacim ve molaritelerini ayarlayarak karışımın pH, pOH değerlerini ve indikatör renklerini gözlemleyin.',
  grade: 10,
  subjectId: 'kimya',
  topicIds: ['kim-10-t-asit-baz', 'asitler-bazlar-tuzlar'],
  parameters: [
    { key: 'acidVolumeMl', label: 'Asit Hacmi (HCl)', min: 0, max: 100, step: 5, unit: 'mL', defaultValue: 50 },
    { key: 'acidMolarity', label: 'Asit Molaritesi', min: 0.01, max: 1, step: 0.01, unit: 'M', defaultValue: 0.1 },
    { key: 'baseVolumeMl', label: 'Baz Hacmi (NaOH)', min: 0, max: 100, step: 5, unit: 'mL', defaultValue: 30 },
    { key: 'baseMolarity', label: 'Baz Molaritesi', min: 0.01, max: 1, step: 0.01, unit: 'M', defaultValue: 0.1 },
  ],
  defaultParams,
  compute(params) {
    const res = computeMixturePh(params);
    return {
      outputs: {
        ph: round(res.ph),
        poh: round(res.poh),
        nature: res.nature,
        litmusColor: res.litmusColor,
        phenolphthalein: res.phenolphthalein,
        totalVolumeMl: round(res.totalV, 1),
      },
      metrics: [
        { key: 'ph', label: 'pH', value: round(res.ph) },
        { key: 'poh', label: 'pOH', value: round(res.poh) },
        { key: 'nature', label: 'Çözelti Ortamı', value: res.nature },
        { key: 'litmusColor', label: 'Turnusol Rengi', value: res.litmusColor },
        { key: 'phenolphthalein', label: 'Fenolftalein', value: res.phenolphthalein },
      ],
      summary: `pH = ${round(res.ph)}, pOH = ${round(res.poh)} (${res.nature}). Turnusol: ${res.litmusColor}.`,
    };
  },
  renderSvg(params) {
    const res = computeMixturePh(params);
    return createPhScaleSvg({
      ph: res.ph,
      label: `pH = ${round(res.ph)} (${res.nature})`,
    });
  },
};
