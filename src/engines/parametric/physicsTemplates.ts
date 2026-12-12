/**
 * Parametric Physics Templates — Grades 9, 10 (maarif_2024), and 11 (eski_ayt)
 * Dynamic Turkish physics problems with exact calculations, distractors,
 * solution steps, and crisp SVG diagrams.
 */

import type { Question } from '../../types/curriculum';
import type { ParametricTemplate } from '../../types/engines';
import {
  createCircuitSvg,
  createInclinedPlaneSvg,
  createProjectileSvg,
  createVectorAdditionSvg,
  createWaveSvg,
} from '../../assets/svg/physics';
import {
  buildNumericOptions,
  combineSeed,
  createRng,
  pick,
  randInt,
} from './seed';

export const PHYSICS_PARAMETRIC_TEMPLATES: ParametricTemplate[] = [
  // ======================== GRADE 9 ========================
  {
    id: 'fiz-9-uniform-motion',
    title: 'Düzgün Doğrusal Hareket (x = v · t)',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-9-u2',
    topicId: 'fiz-9-t-hareket',
    kazanimCode: 'FIZ.9.2.2',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const v1 = randInt(rng, 8, 20);
      const v2 = randInt(rng, 6, 18);
      const tMeet = randInt(rng, 4, 15);
      const dist = (v1 + v2) * tMeet;

      const { options, correctKey } = buildNumericOptions(
        rng,
        tMeet,
        [-2, -1, 1, 2, 3, 4],
        (n) => `${n} s`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Doğrusal bir yolda aralarında ${dist} m mesafe bulunan iki araç, aynı anda birbirlerine doğru sabit ${v1} m/s ve ${v2} m/s süratlerle harekete başlıyor. İki araç kaç saniye sonra karşılaşır?`,
        options,
        correctKey,
        solutionSteps: [
          `Birbirine doğru hareket eden araçların bağıl yaklaşma hızı v_bağıl = v₁ + v₂ = ${v1} + ${v2} = ${v1 + v2} m/s'dir.`,
          `x = v_bağıl · t bağıntısından ${dist} = ${v1 + v2} · t yazılır.`,
          `t = ${dist} / ${v1 + v2} = ${tMeet} s bulunur.`,
        ],
        hint: 'Zıt yönlü yaklaşan hareketlilerin hızları toplanır: x = (v₁ + v₂)·t.',
        tags: ['hareket', 'sabit-hiz', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-9-density',
    title: 'Özkütle Hesabı (d = m / V)',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-9-u3',
    topicId: 'fiz-9-t-ozkutle',
    kazanimCode: 'FIZ.9.3.1',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const d = pick(rng, [1.5, 2, 2.5, 3, 4, 5, 8]);
      const v = randInt(rng, 20, 80) * 5; // 100..400 cm³
      const m = d * v;

      const { options, correctKey } = buildNumericOptions(
        rng,
        d,
        [-1, -0.5, 0.5, 1, 1.5, 2],
        (n) => `${Number(n.toFixed(2))} g/cm³`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Sabit sıcaklıkta kütlesi ${m} g ve hacmi ${v} cm³ olan türdeş bir katı cismin özkütlesi kaç g/cm³'tür?`,
        options,
        correctKey,
        solutionSteps: [
          `Özkütle d = m / V bağıntısı ile bulunur.`,
          `d = ${m} g / ${v} cm³ = ${d} g/cm³ elde edilir.`,
        ],
        hint: 'Özkütle, birim hacmin kütlesidir: d = m / V.',
        tags: ['ozkutle', 'madde-ozellikleri', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 10 ========================
  {
    id: 'fiz-10-ohm-circuit',
    title: 'Ohm Yasası ve Eşdeğer Direnç',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-10-u1',
    topicId: 'fiz-10-t-elektrik',
    kazanimCode: 'FIZ.10.1.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const mode: 'series' | 'parallel' = randInt(rng, 0, 1) === 0 ? 'series' : 'parallel';

      let r1: number;
      let r2: number;
      let rEq: number;
      if (mode === 'series') {
        r1 = randInt(rng, 2, 10);
        r2 = randInt(rng, 2, 10);
        rEq = r1 + r2;
      } else {
        const pairs: readonly [number, number, number][] = [
          [6, 3, 2],
          [12, 4, 3],
          [12, 6, 4],
          [10, 10, 5],
          [15, 10, 6],
        ];
        [r1, r2, rEq] = pick(rng, pairs);
      }
      const current = randInt(rng, 2, 6);
      const voltage = current * rEq;

      const svgDiagram = createCircuitSvg({
        mode,
        voltageV: voltage,
        r1Ohm: r1,
        r2Ohm: r2,
        currentA: current,
        title: `${mode === 'series' ? 'Seri' : 'Paralel'} Elektrik Devresi`,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        current,
        [-2, -1, 1, 2, 3],
        (n) => `${n} A`,
        false,
      );

      const modeText = mode === 'series' ? 'seri' : 'paralel';

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `İç direnci önemsiz ${voltage} V gerilimli üretece ${modeText} bağlanan R₁ = ${r1} Ω ve R₂ = ${r2} Ω dirençlerinden oluşan devrede ampermetrenin gösterdiği anakol akımı kaç amperdir?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          mode === 'series'
            ? `Seri bağlı dirençlerde R_eş = R₁ + R₂ = ${r1} + ${r2} = ${rEq} Ω bulunur.`
            : `Paralel bağlı dirençlerde R_eş = (R₁·R₂)/(R₁ + R₂) = (${r1}·${r2})/(${r1} + ${r2}) = ${rEq} Ω bulunur.`,
          `Ohm yasası (V = I · R_eş) gereği I = ${voltage} / ${rEq} = ${current} A olur.`,
        ],
        hint: 'Önce eşdeğer direnci R_eş hesapla, ardından I = V / R_eş bağıntısını uygula.',
        tags: ['ohm-yasasi', 'elektrik-devresi', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-10-wave-speed',
    title: 'Periyodik Dalgalarda Yayılma Hızı (v = λ · f)',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-10-u3',
    topicId: 'fiz-10-t-dalgalar',
    kazanimCode: 'FIZ.10.3.1',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const wavelength = randInt(rng, 2, 12);
      const frequency = randInt(rng, 2, 10);
      const amp = randInt(rng, 1, 4);
      const speed = wavelength * frequency;

      const svgDiagram = createWaveSvg({
        amplitude: amp,
        wavelength,
        frequencyHz: frequency,
        unit: 'cm',
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        speed,
        [-wavelength, wavelength, -frequency, frequency, 10],
        (n) => `${n} cm/s`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Esnek bir yayda oluşturulan periyodik dalgaların ardışık iki tepe noktası arası uzaklık ${wavelength} cm ve kaynağın frekansı ${frequency} s⁻¹ olduğuna göre dalganın yayılma hızı kaç cm/s'dir?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Ardışık iki tepe arası mesafe bir dalga boyuna eşittir: λ = ${wavelength} cm.`,
          `Yayılma hızı v = λ · f = ${wavelength} · ${frequency} = ${speed} cm/s bulunur.`,
        ],
        hint: 'Ardışık iki tepe noktası arası 1 dalga boyudur (λ); v = λ · f.',
        tags: ['dalgalar', 'frekans', 'dalga-boyu', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-10-pressure',
    title: 'Katı Basıncı (P = F / A)',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-10-u2',
    topicId: 'fiz-10-t-basinc',
    kazanimCode: 'FIZ.10.2.1',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const area = pick(rng, [0.2, 0.25, 0.4, 0.5, 2, 4]);
      const mass = randInt(rng, 4, 24);
      const force = mass * 10; // g = 10 m/s²
      const pressure = force / area;

      const { options, correctKey } = buildNumericOptions(
        rng,
        pressure,
        [-40, -20, 20, 40, 50, -50],
        (n) => `${Number(n.toFixed(1))} Pa`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Kütlesi ${mass} kg olan düzgün katı bir cisim, taban alanı ${area} m² olan yüzeyi üzerine yatay zemine bırakılıyor. Cismin zemine uyguladığı basınç kaç Pascal (Pa) olur? (g = 10 m/s²)`,
        options,
        correctKey,
        solutionSteps: [
          `Cismin ağırlığı G = m · g = ${mass} · 10 = ${force} N.`,
          `Katı basıncı P = F / A = ${force} / ${area} = ${Number(pressure.toFixed(1))} Pa bulunur.`,
        ],
        hint: 'Önce ağırlığı G = m·g ile bul, sonra yüzey alanına böl: P = G / A.',
        tags: ['basinc', 'kati-basinci', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 11 ========================
  {
    id: 'fiz-11-vector-resultant',
    title: 'İki Boyutta Vektör Bileşkesi',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'fizik',
    unitId: 'fiz-11-u1',
    topicId: 'fiz-11-t-vektorler',
    kazanimCode: 'FIZ.11.1.1',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const triples: readonly [number, number, number][] = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [9, 12, 15],
        [8, 15, 17],
      ];
      const [f1, f2, rMag] = pick(rng, triples);
      const svgDiagram = createVectorAdditionSvg({
        f1,
        angle1Deg: 0,
        f2,
        angle2Deg: 90,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        rMag,
        [f1 + f2 - rMag, -2, -1, 1, 2, 3],
        (n) => `${n} N`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Aynı düzlemde ve aralarındaki açı 90° olan F₁ = ${f1} N ile F₂ = ${f2} N büyüklüğündeki iki kuvvetin bileşkesinin büyüklüğü kaç N'dir?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Aralarında 90° bulunan iki vektörün bileşkesi R = √(F₁² + F₂²) ile hesaplanır.`,
          `R = √(${f1}² + ${f2}²) = √(${f1 * f1} + ${f2 * f2}) = √${rMag * rMag} = ${rMag} N bulunur.`,
        ],
        hint: 'Dik bileşenlerde Pisagor teoremi geçerlidir: R² = F₁² + F₂².',
        tags: ['vektorler', 'bileske', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-11-newton-inclined',
    title: 'Eğik Düzlemde Newton’un İkinci Hareket Yasası',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'fizik',
    unitId: 'fiz-11-u1',
    topicId: 'fiz-11-t-newton',
    kazanimCode: 'FIZ.11.1.3',
    difficulty: 'yeni_nesil',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const mass = pick(rng, [2, 4, 5, 6, 8]);
      const angle = 30; // sin30° = 0.5
      const mgSin = mass * 10 * 0.5;
      const maxFriction = Math.max(2, Math.floor(mgSin / 2));
      const friction = pick(rng, [0, Math.min(mass, maxFriction), Math.min(2 * mass, maxFriction)]);
      const acc = (mgSin - friction) / mass;

      const svgDiagram = createInclinedPlaneSvg({
        angleDeg: angle,
        massKg: mass,
        frictionForceN: friction > 0 ? friction : undefined,
        showComponents: true,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        acc,
        [-2, -1, 1, 2, 3],
        (n) => `${Number(n.toFixed(1))} m/s²`,
        false,
      );

      const frictionClause =
        friction === 0
          ? 'Sürtünmesiz'
          : `Cismin hareketine zıt yönde ${friction} N sabit sürtünme kuvveti etki eden`;

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${frictionClause}, yatayla 30° açı yapan eğik düzlem üzerinden serbest bırakılan ${mass} kg kütleli cismin aşağı yönlü ivmesi kaç m/s² olur? (g = 10 m/s², sin 30° = 0,5)`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Ağırlığın eğik düzleme paralel bileşeni: F_paralel = m · g · sin 30° = ${mass} · 10 · 0,5 = ${mgSin} N.`,
          `Net kuvvet: F_net = F_paralel - f_s = ${mgSin} - ${friction} = ${mgSin - friction} N.`,
          `Newton'un 2. yasasından a = F_net / m = ${mgSin - friction} / ${mass} = ${Number(acc.toFixed(1))} m/s² bulunur.`,
        ],
        hint: 'Eğik düzlem boyunca net kuvvet F_net = m·g·sin θ - f_s şeklindedir.',
        tags: ['newton-yasalari', 'egik-duzlem', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-11-projectile',
    title: 'İki Boyutta Eğik Atış Hareketi',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'fizik',
    unitId: 'fiz-11-u1',
    topicId: 'fiz-11-t-atislar',
    kazanimCode: 'FIZ.11.1.5',
    difficulty: 'yeni_nesil',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const v0 = pick(rng, [25, 50, 75]);
      const angle = pick(rng, [37, 53]);
      // Standard MEB approximation: sin37=0.6, cos37=0.8
      const sinA = angle === 37 ? 0.6 : 0.8;
      const cosA = angle === 37 ? 0.8 : 0.6;
      const g = 10;
      const vx = v0 * cosA;
      const vy = v0 * sinA;
      const tFlight = (2 * vy) / g;
      const hMax = (vy * vy) / (2 * g);
      const range = vx * tFlight;

      const askRange = randInt(rng, 0, 1) === 0;
      const ans = askRange ? range : hMax;

      const svgDiagram = createProjectileSvg({ v0, angleDeg: angle, g });

      const { options, correctKey } = buildNumericOptions(
        rng,
        ans,
        askRange ? [-40, -20, 20, 40, 60] : [-15, -10, 10, 15, 25],
        (n) => `${Number(n.toFixed(1))} m`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: askRange
          ? `Hava direncinin önemsenmediği ortamda yatayla ${angle}° açı yapacak biçimde v₀ = ${v0} m/s hızla eğik atılan cismin yatay menzili (X) kaç metredir? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)`
          : `Hava direncinin önemsenmediği ortamda yatayla ${angle}° açı yapacak biçimde v₀ = ${v0} m/s hızla eğik atılan cismin çıkabileceği maksimum yükseklik (h_max) kaç metredir? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Hız bileşenleri: v_0x = ${v0} · ${cosA} = ${vx} m/s ve v_0y = ${v0} · ${sinA} = ${vy} m/s.`,
          `Çıkış süresi t_çıkış = v_0y / g = ${vy} / 10 = ${vy / g} s, toplam uçuş süresi t_uçuş = ${tFlight} s.`,
          askRange
            ? `Yatay menzil X = v_0x · t_uçuş = ${vx} · ${tFlight} = ${range} m bulunur.`
            : `Maksimum yükseklik h_max = v_0y² / (2g) = ${vy * vy} / 20 = ${hMax} m bulunur.`,
        ],
        hint: 'Hızı yatay (v₀·cos θ) ve düşey (v₀·sin θ) bileşenlerine ayır.',
        tags: ['egik-atis', 'kinematik', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'fiz-11-coulomb-efield',
    title: 'Elektriksel Kuvvet ve Elektrik Alan',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'fizik',
    unitId: 'fiz-11-u2',
    topicId: 'fiz-11-t-elektrik-alan',
    kazanimCode: 'FIZ.11.2.1',
    difficulty: 'derece',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      // Use clean k = 9e9 N m^2 / C^2, q in microcoulombs (10^-6 C), d in meters (1..3 m)
      const d = pick(rng, [1, 2, 3]);
      const qMicro = d === 2 ? pick(rng, [4, 8, 12, 16]) : d === 3 ? pick(rng, [3, 6, 9, 12]) : pick(rng, [2, 4, 5, 8]);
      // E = (9e9 * qMicro * 1e-6) / d^2 = (9 * qMicro / d^2) * 10^3 N/C
      const eKilo = (9 * qMicro) / (d * d);

      const { options, correctKey } = buildNumericOptions(
        rng,
        eKilo,
        [-6, -3, 3, 6, 9, 12],
        (n) => `${n}·10³ N/C`,
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'fizik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Hava ortamında bulunan q = +${qMicro} μC noktasal yükünden d = ${d} m uzaklıktaki bir K noktasında oluşan elektrik alan şiddeti kaç N/C'dir? (k = 9·10⁹ N·m²/C², 1 μC = 10⁻⁶ C)`,
        options,
        correctKey,
        solutionSteps: [
          `Noktasal yükün elektrik alan şiddeti E = k · |q| / d² bağıntısı ile bulunur.`,
          `q = ${qMicro}·10⁻⁶ C ve d² = ${d * d} m² yerine yazılırsa E = (9·10⁹ · ${qMicro}·10⁻⁶) / ${d * d}.`,
          `E = (${9 * qMicro} / ${d * d}) · 10³ = ${eKilo}·10³ N/C bulunur.`,
        ],
        hint: 'Mikrokulonu (μC) 10⁻⁶ C olarak dönüştürüp E = k·q/d² formülünde yerine koy.',
        tags: ['elektrik-alan', 'coulomb', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
];
