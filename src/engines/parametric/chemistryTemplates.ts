/**
 * Parametric Chemistry Templates — Grades 9, 10 (maarif_2024), and 11 (eski_ayt)
 * Generates deterministic chemistry questions with Turkish solutions & SVG diagrams.
 */

import type { Question } from '../../types/curriculum';
import type { ParametricTemplate } from '../../types/engines';
import {
  createBohrAtomSvg,
  createEnthalpyGraphSvg,
  createGasPistonSvg,
} from '../../assets/svg/chemistry';
import {
  buildNumericOptions,
  combineSeed,
  createRng,
  pick,
  randInt,
} from './seed';

export const CHEMISTRY_PARAMETRIC_TEMPLATES: ParametricTemplate[] = [
  // ======================== GRADE 9 ========================
  {
    id: 'kim-9-atom-ion',
    title: 'Atom Numarası, Kütle Numarası ve İyon Elektron Sayısı',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'kimya',
    unitId: 'kim-9-u2',
    topicId: 'kim-9-t-atom-yapisi',
    kazanimCode: 'KIM.9.2.2',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const ions = [
        { symbol: 'O', z: 8, n: 8, charge: -2 },
        { symbol: 'F', z: 9, n: 10, charge: -1 },
        { symbol: 'Na', z: 11, n: 12, charge: 1 },
        { symbol: 'Mg', z: 12, n: 12, charge: 2 },
        { symbol: 'Al', z: 13, n: 14, charge: 3 },
        { symbol: 'S', z: 16, n: 16, charge: -2 },
        { symbol: 'Cl', z: 17, n: 18, charge: -1 },
        { symbol: 'K', z: 19, n: 20, charge: 1 },
        { symbol: 'Ca', z: 20, n: 20, charge: 2 },
      ];
      const chosen = pick(rng, ions);
      const massNumber = chosen.z + chosen.n;
      const electrons = chosen.z - chosen.charge;
      const chargeLabel =
        chosen.charge > 0 ? `${chosen.charge}+` : `${Math.abs(chosen.charge)}-`;

      const askElectrons = randInt(rng, 0, 1) === 0;
      const ans = askElectrons ? electrons : chosen.n;

      const svgDiagram = createBohrAtomSvg({
        atomicNumber: chosen.z,
        charge: chosen.charge,
        symbol: chosen.symbol,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        ans,
        [-2, -1, 1, 2, 3, -3],
        (v) => String(v),
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: askElectrons
          ? `Atom numarası ${chosen.z} ve kütle numarası ${massNumber} olan ${chosen.symbol}^(${chargeLabel}) iyonunun elektron sayısı kaçtır?`
          : `Atom numarası ${chosen.z} ve kütle numarası ${massNumber} olan ${chosen.symbol}^(${chargeLabel}) iyonunun nötron sayısı kaçtır?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: askElectrons
          ? [
              `İyon yükü = Proton sayısı - Elektron sayısı bağıntısı kullanılır.`,
              `${chosen.charge} = ${chosen.z} - e⁻ → e⁻ = ${chosen.z} - (${chosen.charge}) = ${electrons}.`,
            ]
          : [
              `Kütle numarası = Proton sayısı + Nötron sayısıdır.`,
              `${massNumber} = ${chosen.z} + n⁰ → n⁰ = ${massNumber} - ${chosen.z} = ${chosen.n}.`,
            ],
        hint: 'Kütle numarası = p⁺ + n⁰; İyon yükü = p⁺ - e⁻.',
        tags: ['atom', 'iyon', 'elektron', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 10 ========================
  {
    id: 'kim-10-mole-calc',
    title: 'Mol Kavramı ve Kütle Hesabı (n = m / M_A)',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'kimya',
    unitId: 'kim-10-u1',
    topicId: 'kim-10-t-mol',
    kazanimCode: 'KIM.10.1.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const compounds = [
        { formula: 'H₂O', ma: 18, info: 'H: 1, O: 16' },
        { formula: 'CO₂', ma: 44, info: 'C: 12, O: 16' },
        { formula: 'CH₄', ma: 16, info: 'C: 12, H: 1' },
        { formula: 'NaOH', ma: 40, info: 'Na: 23, O: 16, H: 1' },
        { formula: 'CaCO₃', ma: 100, info: 'Ca: 40, C: 12, O: 16' },
        { formula: 'NH₃', ma: 17, info: 'N: 14, H: 1' },
      ];
      const comp = pick(rng, compounds);
      const moles = pick(rng, [0.2, 0.25, 0.5, 1.5, 2, 2.5, 3]);
      const mass = Number((moles * comp.ma).toFixed(2));

      const { options, correctKey } = buildNumericOptions(
        rng,
        moles,
        [-0.5, -0.25, 0.25, 0.5, 1, 1.5],
        (v) => `${Number(v.toFixed(2))} mol`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${mass} gram ${comp.formula} bileşiği kaç moldür? (${comp.info} g/mol)`,
        options,
        correctKey,
        solutionSteps: [
          `${comp.formula} bileşiğinin mol kütlesi M_A = ${comp.ma} g/mol olarak hesaplanır.`,
          `n = m / M_A = ${mass} / ${comp.ma} = ${moles} mol bulunur.`,
        ],
        hint: 'Önce verilen atom kütlelerinden mol kütlesini (M_A) bul, sonra n = m / M_A uygula.',
        tags: ['mol', 'mol-kutlesi', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'kim-10-mass-percent',
    title: 'Kütlece Yüzde Derişim ve Molarite',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'kimya',
    unitId: 'kim-10-u2',
    topicId: 'kim-10-t-karisimlar',
    kazanimCode: 'KIM.10.2.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const percent = pick(rng, [10, 15, 20, 25, 30, 40]);
      const totalMass = pick(rng, [200, 300, 400, 500]);
      const soluteMass = (totalMass * percent) / 100;
      const waterMass = totalMass - soluteMass;

      const { options, correctKey } = buildNumericOptions(
        rng,
        percent,
        [-10, -5, 5, 10, 15],
        (v) => `%${v}`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${waterMass} g saf su içinde ${soluteMass} g şeker tamamen çözülerek homojen bir çözelti hazırlanıyor. Elde edilen çözeltinin kütlece yüzde derişimi kaçtır?`,
        options,
        correctKey,
        solutionSteps: [
          `Toplam çözelti kütlesi: m_çözelti = m_su + m_şeker = ${waterMass} + ${soluteMass} = ${totalMass} g.`,
          `Kütlece yüzde derişim = (m_çözünen / m_çözelti) × 100 = (${soluteMass} / ${totalMass}) × 100 = %${percent}.`,
        ],
        hint: 'Paydaya yalnızca su kütlesini değil, toplam çözelti kütlesini (su + çözünen) yaz.',
        tags: ['derisim', 'karisimlar', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 11 ========================
  {
    id: 'kim-11-ideal-gas',
    title: 'İdeal Gaz Yasası (P · V = n · R · T)',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'kimya',
    unitId: 'kim-11-u2',
    topicId: 'kim-11-t-gazlar',
    kazanimCode: 'KIM.11.2.2',
    difficulty: 'yeni_nesil',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      // Use T = 273 K (0°C) or 546 K (273°C) with R = 22.4 / 273 so P*V = n * 22.4 * (T/273)
      const tempFactor = pick(rng, [1, 2]);
      const tempK = 273 * tempFactor;
      const tempC = tempK - 273;
      const moles = pick(rng, [0.5, 1, 1.5, 2]);
      const volumeL = pick(rng, [5.6, 11.2, 22.4]);
      const pressure = Number(((moles * 22.4 * tempFactor) / volumeL).toFixed(2));

      const svgDiagram = createGasPistonSvg({
        volumeL,
        maxVolumeL: 25,
        pressureAtm: pressure,
        temperatureK: tempK,
        moles,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        pressure,
        [-2, -1, 1, 2, 3, 0.5],
        (v) => `${Number(v.toFixed(2))} atm`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${volumeL} litrelik sabit hacimli kapta ${tempC} °C sıcaklıkta ${moles} mol ideal gaz bulunmaktadır. Kabın içindeki gaz basıncı kaç atm'dir? (R = 22,4 / 273 L·atm/mol·K)`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Sıcaklığı Kelvin'e çevirelim: T = ${tempC} + 273 = ${tempK} K.`,
          `P · V = n · R · T bağıntısında P · ${volumeL} = ${moles} · (22,4 / 273) · ${tempK} yazılır.`,
          `P = (${moles} · 22,4 · ${tempFactor}) / ${volumeL} = ${pressure} atm bulunur.`,
        ],
        hint: 'Sıcaklığı mutlaka Kelvin birimine (T = t + 273) çevir.',
        tags: ['ideal-gaz', 'gazlar', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'kim-11-enthalpy',
    title: 'Tepkime Entalpisi (ΔH) ve Potansiyel Enerji Grafiği',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'kimya',
    unitId: 'kim-11-u4',
    topicId: 'kim-11-t-entalpi',
    kazanimCode: 'KIM.11.4.1',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const isExo = randInt(rng, 0, 1) === 0;
      const eR = randInt(rng, 3, 9) * 10; // 30..90
      const deltaMag = randInt(rng, 2, 6) * 10; // 20..60
      const eP = isExo ? eR - deltaMag : eR + deltaMag;
      const eA = Math.max(eR, eP) + randInt(rng, 3, 7) * 10;
      const deltaH = eP - eR;

      const svgDiagram = createEnthalpyGraphSvg({
        reactantsEnergyKj: eR,
        productsEnergyKj: eP,
        activationPeakKj: eA,
      });

      const formatKj = (v: number) => `${v > 0 ? '+' : ''}${v} kJ`;
      const { options, correctKey } = buildNumericOptions(
        rng,
        deltaH,
        [-deltaH * 2, -20, -10, 10, 20, eA - eR - deltaH],
        formatKj,
        true,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Potansiyel enerji - tepkime koordinatı grafiğinde girenlerin enerjisi ${eR} kJ, aktifleşmiş kompleksin enerjisi ${eA} kJ ve ürünlerin enerjisi ${eP} kJ'dir. Bu tepkimenin entalpi değişimi (ΔH) kaç kJ'dir?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Tepkime entalpisi ΔH = H_ürünler - H_girenler bağıntısı ile bulunur.`,
          `ΔH = ${eP} - ${eR} = ${formatKj(deltaH)} (${deltaH < 0 ? 'ekzotermik' : 'endotermik'}).`,
        ],
        hint: 'Aktifleşme enerjisi tepkime entalpisini değiştirmez; ΔH = Ürünler - Girenler.',
        tags: ['entalpi', 'termodinamik', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'kim-11-equilibrium-kc',
    title: 'Kimyasal Denge ve Denge Sabiti (Kc)',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'kimya',
    unitId: 'kim-11-u6',
    topicId: 'kim-11-t-denge',
    kazanimCode: 'KIM.11.6.2',
    difficulty: 'derece',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      // Reaction: A(g) + B(g) ⇌ 2C(g)  => Kc = [C]^2 / ([A]*[B])
      const cA = pick(rng, [0.2, 0.4, 0.5, 1]);
      const cB = pick(rng, [0.5, 1, 2]);
      const cC = pick(rng, [0.4, 0.8, 1, 2]);
      const kc = Number(((cC * cC) / (cA * cB)).toFixed(2));

      const { options, correctKey } = buildNumericOptions(
        rng,
        kc,
        [-2, -1, 1, 2, 4, 0.5],
        (v) => String(Number(v.toFixed(2))),
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'kimya',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Sabit sıcaklıkta A(g) + B(g) ⇌ 2C(g) tepkimesi dengeye ulaştığında kapta [A] = ${cA} M, [B] = ${cB} M ve [C] = ${cC} M olarak ölçülüyor. Bu sıcaklıkta derişimler türünden denge sabiti (Kc) kaçtır?`,
        options,
        correctKey,
        solutionSteps: [
          `Denge bağıntısı: Kc = [C]² / ([A] · [B]).`,
          `Değerler yerine yazılırsa Kc = (${cC})² / (${cA} · ${cB}) = ${Number((cC * cC).toFixed(4))} / ${Number((cA * cB).toFixed(4))} = ${kc}.`,
        ],
        hint: 'Ürünlerin katsayıları üs olarak yazılır: Kc = [C]² / ([A]·[B]).',
        tags: ['kimyasal-denge', 'kc', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
];
