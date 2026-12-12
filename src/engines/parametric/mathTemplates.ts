/**
 * Parametric Math Templates — Grades 9, 10 (maarif_2024), and 11 (eski_ayt)
 * Every template deterministically generates a full Question with dynamic values,
 * unique distractors, Turkish solutionSteps, and dynamic SVG diagrams where helpful.
 */

import type { Question } from '../../types/curriculum';
import type { ParametricTemplate } from '../../types/engines';
import {
  createCoordinateLineSvg,
  createParabolaSvg,
  createRightTriangleSvg,
  createUnitCircleSvg,
} from '../../assets/svg/geometry';
import {
  buildNumericOptions,
  buildShuffledOptions,
  combineSeed,
  createRng,
  pick,
  randInt,
} from './seed';

function formatLinearExpr(coeff: number, constant: number): string {
  const xPart = coeff === 1 ? 'x' : coeff === -1 ? '-x' : `${coeff}x`;
  if (constant === 0) return xPart;
  return constant > 0 ? `${xPart} + ${constant}` : `${xPart} - ${Math.abs(constant)}`;
}

function factorial(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function combination(n: number, r: number): number {
  return Math.round(factorial(n) / (factorial(r) * factorial(n - r)));
}

function permutation(n: number, r: number): number {
  return Math.round(factorial(n) / factorial(n - r));
}

export const MATH_PARAMETRIC_TEMPLATES: ParametricTemplate[] = [
  // ======================== GRADE 9 ========================
  {
    id: 'mat-9-linear-eq',
    title: 'Birinci Dereceden Bir Bilinmeyenli Denklem',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-9-u2',
    topicId: 'mat-9-t-denklem',
    kazanimCode: 'MAT.9.2.1',
    difficulty: 'kazanim',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const xAns = randInt(rng, -6, 12);
      const a = randInt(rng, 3, 8);
      let c = randInt(rng, 1, 6);
      if (c === a) c = a - 2;
      const b = randInt(rng, -15, 15);
      const d = (a - c) * xAns + b;

      const lhs = formatLinearExpr(a, b);
      const rhs = formatLinearExpr(c, d);
      const { options, correctKey } = buildNumericOptions(rng, xAns, [-2, -1, 1, 2, 3, -3]);

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${lhs} = ${rhs} denklemini sağlayan x gerçek sayısı kaçtır?`,
        options,
        correctKey,
        solutionSteps: [
          `Bilinmeyenleri eşitliğin sol tarafında, sabit terimleri sağ tarafında toplayalım: (${a} - ${c})x = ${d} - (${b}).`,
          `${a - c}x = ${d - b} elde edilir.`,
          `Her iki tarafı ${a - c} sayısına bölersek x = ${(d - b) / (a - c)} bulunur.`,
        ],
        hint: 'x içeren terimleri bir tarafa, sabit sayıları diğer tarafa geçir.',
        tags: ['denklem', 'cebir', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-9-triangle-pythagoras',
    title: 'Dik Üçgende Pisagor Bağıntısı',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-9-u4',
    topicId: 'mat-9-t-ucgenler',
    kazanimCode: 'MAT.9.4.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const triples: readonly [number, number, number][] = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [baseA, baseB, baseC] = pick(rng, triples);
      const k = baseC <= 13 ? randInt(rng, 1, 3) : 1;
      const a = baseA * k;
      const b = baseB * k;
      const c = baseC * k;
      const askHypotenuse = randInt(rng, 0, 1) === 0;

      const svgDiagram = createRightTriangleSvg({
        a,
        b: askHypotenuse ? b : 'x',
        c: askHypotenuse ? 'x' : c,
        labels: {
          a: `${a} cm`,
          b: askHypotenuse ? `${b} cm` : 'x',
          c: askHypotenuse ? 'x' : `${c} cm`,
        },
        title: 'ABC Dik Üçgeni',
      });

      const answer = askHypotenuse ? c : b;
      const { options, correctKey } = buildNumericOptions(
        rng,
        answer,
        [-2, -1, 1, 2, 4, -3],
        (n) => `${n} cm`,
        false,
      );

      const stem = askHypotenuse
        ? `Şekildeki ABC dik üçgeninde m(B) = 90°, |AB| = ${a} cm ve |BC| = ${b} cm olduğuna göre |AC| = x kaç cm'dir?`
        : `Şekildeki ABC dik üçgeninde m(B) = 90°, |AB| = ${a} cm ve hipotenüs |AC| = ${c} cm olduğuna göre |BC| = x kaç cm'dir?`;

      const solutionSteps = askHypotenuse
        ? [
            'Pisagor teoremine göre |AB|² + |BC|² = |AC|² yazılır.',
            `${a}² + ${b}² = x² → ${a * a} + ${b * b} = ${c * c}.`,
            `x = √${c * c} = ${c} cm bulunur.`,
          ]
        : [
            'Pisagor teoremine göre |AB|² + x² = |AC|² yazılır.',
            `${a}² + x² = ${c}² → x² = ${c * c} - ${a * a} = ${b * b}.`,
            `x = √${b * b} = ${b} cm bulunur.`,
          ];

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem,
        svgDiagram,
        options,
        correctKey,
        solutionSteps,
        hint: 'Dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir.',
        tags: ['pisagor', 'dik-ucgen', 'geometri', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-9-ratio-proportion',
    title: 'Oran ve Orantı Paylaştırma Problemi',
    grade: 9,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-9-u2',
    topicId: 'mat-9-t-oran-oranti',
    kazanimCode: 'MAT.9.2.3',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const r1 = randInt(rng, 2, 5);
      const r2 = randInt(rng, r1 + 1, 8);
      const r3 = randInt(rng, r2 + 1, 11);
      const k = randInt(rng, 6, 20);
      const total = (r1 + r2 + r3) * k;
      const askMax = randInt(rng, 0, 1) === 0;
      const ans = (askMax ? r3 : r2 - r1) * k;

      const { options, correctKey } = buildNumericOptions(
        rng,
        ans,
        [-k, k, 2 * k, -2 * k, k + 5],
        (n) => `${n} TL`,
        false,
      );

      const stem = askMax
        ? `${total} TL, üç kardeş arasında ${r1}, ${r2} ve ${r3} sayıları ile doğru orantılı olarak paylaştırılıyor. En fazla parayı alan kardeş kaç TL alır?`
        : `${total} TL, üç kardeş arasında ${r1}, ${r2} ve ${r3} sayıları ile doğru orantılı olarak paylaştırılıyor. Ortanca kardeş, en küçük kardeşten kaç TL fazla alır?`;

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 9,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem,
        options,
        correctKey,
        solutionSteps: [
          `Paylar sırasıyla ${r1}k, ${r2}k ve ${r3}k olsun.`,
          `Toplam: (${r1} + ${r2} + ${r3})k = ${r1 + r2 + r3}k = ${total} → k = ${k} bulunur.`,
          askMax
            ? `En büyük pay ${r3}k = ${r3} · ${k} = ${ans} TL olur.`
            : `İstenen fark (${r2} - ${r1})k = ${r2 - r1} · ${k} = ${ans} TL olur.`,
        ],
        hint: 'Doğru orantılı payları orantı sabiti k cinsinden yaz ve toplamı eşitle.',
        tags: ['oran-oranti', 'problemler', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 10 ========================
  {
    id: 'mat-10-quadratic-discriminant',
    title: 'İkinci Dereceden Denklem ve Diskriminant',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-10-u4',
    topicId: 'mat-10-t-ikinci-derece',
    kazanimCode: 'MAT.10.4.1',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const r1 = randInt(rng, -5, 4);
      let r2 = randInt(rng, -4, 6);
      if (r2 === r1) r2 = r1 + 2;
      const a = pick(rng, [1, 1, 2]);
      const b = -a * (r1 + r2);
      const c = a * r1 * r2;
      const delta = b * b - 4 * a * c;

      const askDelta = randInt(rng, 0, 1) === 0;
      const ans = askDelta ? delta : Math.abs(r1 - r2);

      const eqStr = `${a === 1 ? '' : a}x²${b === 0 ? '' : b > 0 ? ` + ${b}x` : ` - ${Math.abs(b)}x`}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`} = 0`;
      const svgDiagram = createParabolaSvg({
        a,
        b,
        c,
        showVertex: true,
        showRoots: true,
        title: `y = ${eqStr.replace(' = 0', '')} Grafiği`,
      });

      const { options, correctKey } = buildNumericOptions(
        rng,
        ans,
        askDelta ? [-8, -4, 4, 8, 12] : [-2, -1, 1, 2, 3],
        (n) => String(n),
        false,
      );

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: askDelta
          ? `${eqStr} ikinci dereceden denkleminin diskriminantı (Δ) kaçtır?`
          : `${eqStr} denkleminin kökleri x₁ ve x₂ olduğuna göre |x₁ - x₂| değeri kaçtır?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Katsayılar: a = ${a}, b = ${b}, c = ${c}.`,
          `Diskriminant: Δ = b² - 4ac = (${b})² - 4·(${a})·(${c}) = ${b * b} - ${4 * a * c} = ${delta}.`,
          askDelta
            ? `Dolayısıyla Δ = ${delta} bulunur.`
            : `|x₁ - x₂| = √Δ / |a| = √${delta} / ${a} = ${ans} elde edilir.`,
        ],
        hint: 'Δ = b² - 4ac ve |x₁ - x₂| = √Δ / |a| bağıntılarını kullan.',
        tags: ['ikinci-derece-denklem', 'diskriminant', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-10-polynomial-remainder',
    title: 'Polinomlarda Kalan Bulma',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-10-u3',
    topicId: 'mat-10-t-polinomlar',
    kazanimCode: 'MAT.10.3.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const a = randInt(rng, 1, 4);
      const b = randInt(rng, -5, 5);
      const c = randInt(rng, -6, 6);
      const d = randInt(rng, -8, 10);
      const k = pick(rng, [-2, -1, 1, 2, 3]);
      const remainder = a * k * k * k + b * k * k + c * k + d;

      const poly = `${a === 1 ? '' : a}x³${b === 0 ? '' : b > 0 ? ` + ${b}x²` : ` - ${Math.abs(b)}x²`}${c === 0 ? '' : c > 0 ? ` + ${c}x` : ` - ${Math.abs(c)}x`}${d === 0 ? '' : d > 0 ? ` + ${d}` : ` - ${Math.abs(d)}`}`;
      const divisor = k > 0 ? `x - ${k}` : `x + ${Math.abs(k)}`;

      const { options, correctKey } = buildNumericOptions(rng, remainder, [-6, -3, -1, 2, 4, 6]);

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `P(x) = ${poly} polinomunun (${divisor}) ile bölümünden kalan kaçtır?`,
        options,
        correctKey,
        solutionSteps: [
          `Böleni sıfıra eşitleyelim: ${divisor} = 0 → x = ${k}.`,
          `Kalan P(${k}) değerine eşittir.`,
          `P(${k}) = ${a}·(${k})³ + (${b})·(${k})² + (${c})·(${k}) + (${d}) = ${a * k * k * k} + ${b * k * k} + ${c * k} + ${d} = ${remainder}.`,
        ],
        hint: 'Bir P(x) polinomunun (x - k) ile bölümünden kalan P(k) değeridir.',
        tags: ['polinom', 'kalan-teoremi', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-10-perm-comb',
    title: 'Permütasyon ve Kombinasyon Sayma Problemi',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'matematik',
    unitId: 'mat-10-u1',
    topicId: 'mat-10-t-sayma',
    kazanimCode: 'MAT.10.1.3',
    difficulty: 'yeni_nesil',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const isComb = randInt(rng, 0, 1) === 0;
      const n = randInt(rng, 5, 8);
      const r = randInt(rng, 2, 3);
      const ans = isComb ? combination(n, r) : permutation(n, r);

      const { options, correctKey } = buildNumericOptions(
        rng,
        ans,
        isComb
          ? [permutation(n, r) - ans, -5, 5, 10, -3]
          : [combination(n, r) - ans, -12, 12, 24, -6],
        (v) => String(v),
        false,
      );

      const stem = isComb
        ? `Bir sınıftaki ${n} öğrenci arasından proje ekibi oluşturmak için ${r} kişilik bir grup kaç farklı şekilde seçilebilir?`
        : `${n} farklı yarışmacının katıldığı bir koşuda ilk ${r} derece (sıralama önemli olacak şekilde) kaç farklı biçimde oluşabilir?`;

      const solutionSteps = isComb
        ? [
            `Seçimde sıralama önemsiz olduğu için kombinasyon C(${n}, ${r}) kullanılır.`,
            `C(${n}, ${r}) = ${n}! / (${r}! · ${n - r}!) = ${ans}.`,
          ]
        : [
            `Derece sıralaması önemli olduğu için permütasyon P(${n}, ${r}) kullanılır.`,
            `P(${n}, ${r}) = ${n}! / (${n - r})! = ${ans}.`,
          ];

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 10,
        curriculumVersion: 'maarif_2024',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem,
        options,
        correctKey,
        solutionSteps,
        hint: isComb
          ? 'Grup seçiminde sıra önemsizdir: C(n, r).'
          : 'Sıralı dizilimlerde permütasyon P(n, r) kullanılır.',
        tags: ['sayma', isComb ? 'kombinasyon' : 'permutasyon', 'parametrik'],
        source: 'parametric',
      };
    },
  },

  // ======================== GRADE 11 ========================
  {
    id: 'mat-11-trig-unit-circle',
    title: 'Trigonometrik Özdeşlikler ve Birim Çember',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'matematik',
    unitId: 'mat-11-u1',
    topicId: 'mat-11-t-trigonometri',
    kazanimCode: 'MAT.11.1.2',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const cases = [
        { opp: 3, adj: 4, hyp: 5, deg: 37 },
        { opp: 4, adj: 3, hyp: 5, deg: 53 },
        { opp: 5, adj: 12, hyp: 13, deg: 23 },
        { opp: 12, adj: 5, hyp: 13, deg: 67 },
        { opp: 8, adj: 15, hyp: 17, deg: 28 },
      ];
      const chosen = pick(rng, cases);
      const quadrant = pick(rng, [1, 2] as const);
      const displayDeg = quadrant === 1 ? chosen.deg : 180 - chosen.deg;
      const cosSign = quadrant === 1 ? '' : '-';
      const correctTan = `${cosSign}${chosen.opp}/${chosen.adj}`;

      const svgDiagram = createUnitCircleSvg({
        angleDeg: displayDeg,
        showSin: true,
        showCos: true,
        showQuadrants: true,
        title: `Birim Çember (${quadrant}. Bölge)`,
      });

      const distractors = [
        `${quadrant === 1 ? '-' : ''}${chosen.opp}/${chosen.adj}`,
        `${cosSign}${chosen.adj}/${chosen.opp}`,
        `${cosSign}${chosen.adj}/${chosen.hyp}`,
        `${chosen.opp}/${chosen.hyp}`,
      ];

      const { options, correctKey } = buildShuffledOptions(rng, correctTan, distractors);

      const regionText =
        quadrant === 1 ? '0 < θ < π/2 (I. bölge)' : 'π/2 < θ < π (II. bölge)';

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `${regionText} olmak üzere sin θ = ${chosen.opp}/${chosen.hyp} olduğuna göre tan θ değeri kaçtır?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `sin²θ + cos²θ = 1 özdeşliğinden cos²θ = 1 - (${chosen.opp}/${chosen.hyp})² = ${chosen.adj * chosen.adj}/${chosen.hyp * chosen.hyp} bulunur.`,
          `${quadrant === 1 ? 'I. bölgede cos θ > 0' : 'II. bölgede cos θ < 0'} olduğundan cos θ = ${cosSign}${chosen.adj}/${chosen.hyp} olur.`,
          `tan θ = sin θ / cos θ = (${chosen.opp}/${chosen.hyp}) / (${cosSign}${chosen.adj}/${chosen.hyp}) = ${correctTan} elde edilir.`,
        ],
        hint: 'sin²θ + cos²θ = 1 bağıntısını ve açının bulunduğu bölgenin işaretini kontrol et.',
        tags: ['trigonometri', 'birim-cember', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-11-analytic-slope-dist',
    title: 'Analitik Düzlemde İki Nokta Arası Uzaklık ve Eğim',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'matematik',
    unitId: 'mat-11-u2',
    topicId: 'mat-11-t-analitik',
    kazanimCode: 'MAT.11.2.1',
    difficulty: 'standart',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const deltas: readonly [number, number, number][] = [
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 6, 10],
      ];
      const [dxBase, dyBase, dist] = pick(rng, deltas);
      const x1 = randInt(rng, -4, 4);
      const y1 = randInt(rng, -4, 4);
      const signY = pick(rng, [1, -1]);
      const x2 = x1 + dxBase;
      const y2 = y1 + signY * dyBase;

      const askDistance = randInt(rng, 0, 1) === 0;
      const svgDiagram = createCoordinateLineSvg({
        x1,
        y1,
        x2,
        y2,
        showSlopeTriangle: true,
      });

      if (askDistance) {
        const { options, correctKey } = buildNumericOptions(
          rng,
          dist,
          [-2, -1, 1, 2, 3],
          (n) => `${n} birim`,
          false,
        );
        return {
          id: `${this.id}-${seed >>> 0}`,
          grade: 11,
          curriculumVersion: 'eski_ayt',
          subjectId: 'matematik',
          unitId: this.unitId,
          topicId: this.topicId,
          kazanimCode: this.kazanimCode,
          difficulty: this.difficulty,
          stem: `Analitik düzlemde A(${x1}, ${y1}) ve B(${x2}, ${y2}) noktaları arasındaki |AB| uzaklığı kaç birimdir?`,
          svgDiagram,
          options,
          correctKey,
          solutionSteps: [
            `İki nokta arası uzaklık: |AB| = √[(x₂ - x₁)² + (y₂ - y₁)²].`,
            `Δx = ${x2} - (${x1}) = ${dxBase}, Δy = ${y2} - (${y1}) = ${signY * dyBase}.`,
            `|AB| = √(${dxBase}² + (${signY * dyBase})²) = √(${dxBase * dxBase + dyBase * dyBase}) = ${dist} birim.`,
          ],
          hint: 'Koordinat farklarının kareleri toplamının karekökünü al.',
          tags: ['analitik-geometri', 'uzaklik', 'parametrik'],
          source: 'parametric',
        };
      }

      // Ask slope
      const gcd = (p: number, q: number): number => (q === 0 ? Math.abs(p) : gcd(q, p % q));
      const g = gcd(dyBase, dxBase);
      const num = (signY * dyBase) / g;
      const den = dxBase / g;
      const slopeText = den === 1 ? `${num}` : `${num}/${den}`;
      const distractors = [
        den === 1 ? `${-num}` : `${-num}/${den}`,
        `${den}/${Math.abs(num)}`,
        `${-den}/${Math.abs(num)}`,
        `${num + 1}/${den}`,
      ];
      const { options, correctKey } = buildShuffledOptions(rng, slopeText, distractors);

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `Analitik düzlemde A(${x1}, ${y1}) ve B(${x2}, ${y2}) noktalarından geçen AB doğrusunun eğimi kaçtır?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Doğrunun eğimi m = (y₂ - y₁) / (x₂ - x₁) formülüyle hesaplanır.`,
          `m = (${y2} - (${y1})) / (${x2} - (${x1})) = ${signY * dyBase} / ${dxBase} = ${slopeText}.`,
        ],
        hint: 'Eğim, ordinatlar farkının apsisler farkına oranıdır: m = Δy / Δx.',
        tags: ['analitik-geometri', 'egim', 'parametrik'],
        source: 'parametric',
      };
    },
  },
  {
    id: 'mat-11-parabola-vertex',
    title: 'Parabolün Tepe Noktası ve En Küçük/En Büyük Değeri',
    grade: 11,
    curriculumVersion: 'eski_ayt',
    subjectId: 'matematik',
    unitId: 'mat-11-u3',
    topicId: 'mat-11-t-parabol',
    kazanimCode: 'MAT.11.3.2',
    difficulty: 'yeni_nesil',
    generate(seed: number): Question {
      const rng = createRng(combineSeed(this.id, seed));
      const a = pick(rng, [-2, -1, 1, 2]);
      const r = randInt(rng, -4, 5);
      const k = randInt(rng, -7, 8);
      // y = a(x - r)^2 + k = a x^2 - 2ar x + (a r^2 + k)
      const b = -2 * a * r;
      const c = a * r * r + k;

      const expr = `${a === 1 ? '' : a === -1 ? '-' : a}x²${b === 0 ? '' : b > 0 ? ` + ${b}x` : ` - ${Math.abs(b)}x`}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`}`;
      const svgDiagram = createParabolaSvg({
        a,
        b,
        c,
        showVertex: true,
        showRoots: false,
        showAxisOfSymmetry: true,
        title: `f(x) = ${expr} Parabolü`,
      });

      const extremumWord = a > 0 ? 'en küçük' : 'en büyük';
      const { options, correctKey } = buildNumericOptions(rng, k, [-3, -2, -1, 1, 2, 3, r - k]);

      return {
        id: `${this.id}-${seed >>> 0}`,
        grade: 11,
        curriculumVersion: 'eski_ayt',
        subjectId: 'matematik',
        unitId: this.unitId,
        topicId: this.topicId,
        kazanimCode: this.kazanimCode,
        difficulty: this.difficulty,
        stem: `f(x) = ${expr} parabolünün alabileceği ${extremumWord} değer kaçtır?`,
        svgDiagram,
        options,
        correctKey,
        solutionSteps: [
          `Parabolün tepe noktası T(r, k) olmak üzere r = -b / (2a) = -(${b}) / (2·(${a})) = ${r} bulunur.`,
          `a = ${a} ${a > 0 ? '> 0 olduğundan kollar yukarı bakar ve en küçük değer' : '< 0 olduğundan kollar aşağı bakar ve en büyük değer'} k = f(r) olur.`,
          `k = f(${r}) = ${a}·(${r})² + (${b})·(${r}) + (${c}) = ${k} bulunur.`,
        ],
        hint: 'Tepe noktasının apsisi r = -b / (2a) ve ekstremum değeri k = f(r) olarak hesaplanır.',
        tags: ['parabol', 'tepe-noktasi', 'ayt', 'parametrik'],
        source: 'parametric',
      };
    },
  },
];
