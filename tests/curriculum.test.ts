import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  allCurricula,
  curriculumByGrade,
  getAllFlashcards,
  getAllOpenEndedQuestions,
  getAllQuestions,
  getCurriculumByGrade,
  getSubjectCurriculum,
  getTopicById,
  grade10Curriculum,
  grade11Curriculum,
  grade9Curriculum,
} from '../src/data/curriculum';
import type { DifficultyTier, SubjectCurriculum, SubjectId } from '../src/types';

const ROOT_DIR = path.resolve(__dirname, '..');

const GRADE_9_SUBJECTS: SubjectId[] = [
  'matematik',
  'fizik',
  'kimya',
  'biyoloji',
  'edebiyat',
  'tarih',
  'cografya',
  'ingilizce',
  'din_kulturu',
];

const GRADE_10_11_SUBJECTS: SubjectId[] = [
  ...GRADE_9_SUBJECTS,
  'felsefe',
];

const ALL_TIERS: DifficultyTier[] = ['kazanim', 'standart', 'yeni_nesil', 'derece'];

function collectFilesRecursive(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function validateSubjectStructure(
  subject: SubjectCurriculum,
  expectedGrade: 9 | 10 | 11,
  expectedVersion: 'maarif_2024' | 'eski_ayt',
  globalQuestionIds: Set<string>,
  globalOpenEndedIds: Set<string>,
  globalFlashcardIds: Set<string>,
): void {
  const label = `Grade ${expectedGrade} ${subject.id}`;

  expect(subject.grade, `${label}: grade mismatch`).toBe(expectedGrade);
  expect(subject.curriculumVersion, `${label}: version mismatch`).toBe(expectedVersion);
  expect(subject.name.trim().length, `${label}: empty name`).toBeGreaterThan(2);
  expect(subject.description.trim().length, `${label}: empty description`).toBeGreaterThan(15);

  // Units & topics
  expect(subject.units.length, `${label}: must have units`).toBeGreaterThanOrEqual(2);
  const unitIds = new Set<string>();
  const topicIds = new Set<string>();

  for (const unit of subject.units) {
    expect(unitIds.has(unit.id), `${label}: duplicate unitId ${unit.id}`).toBe(false);
    unitIds.add(unit.id);
    expect(unit.title.trim().length, `${label} ${unit.id}: empty unit title`).toBeGreaterThan(2);
    expect(unit.order, `${label} ${unit.id}: order must be >= 1`).toBeGreaterThanOrEqual(1);
    expect(unit.topics.length, `${label} ${unit.id}: must have topics`).toBeGreaterThanOrEqual(1);

    for (const topic of unit.topics) {
      expect(topic.unitId, `${label} ${topic.id}: topic.unitId mismatch`).toBe(unit.id);
      expect(topicIds.has(topic.id), `${label}: duplicate topicId ${topic.id}`).toBe(false);
      topicIds.add(topic.id);

      expect(topic.title.trim().length, `${label} ${topic.id}: empty topic title`).toBeGreaterThan(2);
      expect(topic.kazanimlar.length, `${label} ${topic.id}: missing kazanimlar`).toBeGreaterThanOrEqual(1);
      expect(topic.ozet.trim().length, `${label} ${topic.id}: ozet too short`).toBeGreaterThan(30);
      expect(topic.konuAnlatimi.trim().length, `${label} ${topic.id}: konuAnlatimi too short`).toBeGreaterThan(80);
      expect(topic.anahtarKavramlar.length, `${label} ${topic.id}: missing anahtarKavramlar`).toBeGreaterThanOrEqual(1);

      for (const kv of topic.anahtarKavramlar) {
        expect(kv.term.trim().length).toBeGreaterThan(0);
        expect(kv.definition.trim().length).toBeGreaterThan(5);
      }
    }
  }

  // Multiple-choice questions covering all 4 tiers
  expect(subject.questions.length, `${label}: needs >= 4 questions`).toBeGreaterThanOrEqual(4);
  const seenTiers = new Set<DifficultyTier>();

  for (const q of subject.questions) {
    expect(globalQuestionIds.has(q.id), `Duplicate global question ID: ${q.id}`).toBe(false);
    globalQuestionIds.add(q.id);

    expect(q.grade).toBe(expectedGrade);
    expect(q.curriculumVersion).toBe(expectedVersion);
    expect(q.subjectId).toBe(subject.id);
    expect(unitIds.has(q.unitId), `${label} ${q.id}: invalid unitId ${q.unitId}`).toBe(true);
    expect(topicIds.has(q.topicId), `${label} ${q.id}: invalid topicId ${q.topicId}`).toBe(true);
    expect(q.kazanimCode.trim().length, `${label} ${q.id}: empty kazanimCode`).toBeGreaterThan(2);
    expect(q.stem.trim().length, `${label} ${q.id}: stem too short`).toBeGreaterThan(10);

    seenTiers.add(q.difficulty);

    expect(q.options, `${label} ${q.id}: must have 5 options`).toHaveLength(5);
    expect(q.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D', 'E']);
    expect(['A', 'B', 'C', 'D', 'E']).toContain(q.correctKey);
    for (const opt of q.options) {
      expect(opt.text.trim().length, `${label} ${q.id} opt ${opt.key}: empty`).toBeGreaterThan(0);
    }

    expect(q.solutionSteps.length, `${label} ${q.id}: missing solutionSteps`).toBeGreaterThanOrEqual(1);

    if (q.svgDiagram) {
      const trimmed = q.svgDiagram.trim();
      expect(trimmed.startsWith('<svg'), `${label} ${q.id}: invalid svgDiagram`).toBe(true);
      expect(trimmed.endsWith('</svg>'), `${label} ${q.id}: unclosed svgDiagram`).toBe(true);
    }
  }

  for (const tier of ALL_TIERS) {
    expect(seenTiers.has(tier), `${label}: missing difficulty tier '${tier}'`).toBe(true);
  }

  // Open-ended questions with rubrics
  expect(subject.openEndedQuestions.length, `${label}: needs >= 2 open-ended questions`).toBeGreaterThanOrEqual(2);
  for (const oe of subject.openEndedQuestions) {
    expect(globalOpenEndedIds.has(oe.id), `Duplicate global open-ended ID: ${oe.id}`).toBe(false);
    globalOpenEndedIds.add(oe.id);

    expect(oe.grade).toBe(expectedGrade);
    expect(oe.curriculumVersion).toBe(expectedVersion);
    expect(oe.subjectId).toBe(subject.id);
    expect(unitIds.has(oe.unitId), `${label} ${oe.id}: invalid unitId ${oe.unitId}`).toBe(true);
    expect(topicIds.has(oe.topicId), `${label} ${oe.id}: invalid topicId ${oe.topicId}`).toBe(true);
    expect(oe.prompt.trim().length).toBeGreaterThan(15);
    expect(oe.modelAnswer.trim().length).toBeGreaterThan(10);
    expect(oe.rubric.length).toBeGreaterThanOrEqual(2);

    const rubricSum = oe.rubric.reduce((sum, step) => sum + step.points, 0);
    expect(rubricSum, `${label} ${oe.id}: rubric sum (${rubricSum}) !== maxPoints (${oe.maxPoints})`).toBe(
      oe.maxPoints,
    );
  }

  // Flashcards
  expect(subject.flashcards.length, `${label}: needs >= 6 flashcards`).toBeGreaterThanOrEqual(6);
  for (const fc of subject.flashcards) {
    expect(globalFlashcardIds.has(fc.id), `Duplicate global flashcard ID: ${fc.id}`).toBe(false);
    globalFlashcardIds.add(fc.id);

    expect(fc.grade).toBe(expectedGrade);
    expect(fc.curriculumVersion).toBe(expectedVersion);
    expect(fc.subjectId).toBe(subject.id);
    expect(unitIds.has(fc.unitId), `${label} ${fc.id}: invalid unitId ${fc.unitId}`).toBe(true);
    expect(topicIds.has(fc.topicId), `${label} ${fc.id}: invalid topicId ${fc.topicId}`).toBe(true);
    expect(fc.front.trim().length).toBeGreaterThan(3);
    expect(fc.back.trim().length).toBeGreaterThan(1);
  }
}

describe('Curriculum Data Integrity (Grades 9, 10, 11)', () => {
  it('contains exact subject sets for Grade 9 (maarif_2024, 9), Grade 10 (maarif_2024, 10), and Grade 11 (eski_ayt, 10 + tracks)', () => {
    expect(grade9Curriculum).toHaveLength(9);
    expect(grade10Curriculum).toHaveLength(10);
    expect(grade11Curriculum).toHaveLength(10);
    expect(allCurricula).toHaveLength(29);

    expect(new Set(grade9Curriculum.map((s) => s.id))).toEqual(new Set(GRADE_9_SUBJECTS));
    expect(new Set(grade10Curriculum.map((s) => s.id))).toEqual(new Set(GRADE_10_11_SUBJECTS));
    expect(new Set(grade11Curriculum.map((s) => s.id))).toEqual(new Set(GRADE_10_11_SUBJECTS));

    // Verify Grade 11 track annotations
    const g11TrackBySubject = Object.fromEntries(
      grade11Curriculum.map((s) => [s.id, s.track]),
    );
    expect(g11TrackBySubject.matematik).toBe('sayisal');
    expect(g11TrackBySubject.fizik).toBe('sayisal');
    expect(g11TrackBySubject.kimya).toBe('sayisal');
    expect(g11TrackBySubject.biyoloji).toBe('sayisal');
    expect(g11TrackBySubject.cografya).toBe('esit_agirlik');
    expect(g11TrackBySubject.edebiyat).toBe('ortak');
    expect(g11TrackBySubject.tarih).toBe('ortak');
    expect(g11TrackBySubject.felsefe).toBe('ortak');
    expect(g11TrackBySubject.ingilizce).toBe('ortak');
    expect(g11TrackBySubject.din_kulturu).toBe('ortak');

    // Lookup helpers
    expect(curriculumByGrade[9]).toBe(grade9Curriculum);
    expect(getCurriculumByGrade(10)).toBe(grade10Curriculum);
    const g11Math = getSubjectCurriculum(11, 'matematik');
    expect(g11Math?.curriculumVersion).toBe('eski_ayt');
    const firstTopic = g11Math!.units[0].topics[0];
    expect(getTopicById(11, 'matematik', firstTopic.id)?.topic.id).toBe(firstTopic.id);
    expect(getAllQuestions().length).toBeGreaterThanOrEqual(150);
    expect(getAllOpenEndedQuestions().length).toBeGreaterThanOrEqual(80);
    expect(getAllFlashcards().length).toBeGreaterThanOrEqual(200);
  });

  it('validates every subject, unit, topic, 4-tier question, open-ended rubric, and flashcard across grades 9, 10, 11', () => {
    const qIds = new Set<string>();
    const oeIds = new Set<string>();
    const fcIds = new Set<string>();

    for (const s of grade9Curriculum) {
      validateSubjectStructure(s, 9, 'maarif_2024', qIds, oeIds, fcIds);
    }
    for (const s of grade10Curriculum) {
      validateSubjectStructure(s, 10, 'maarif_2024', qIds, oeIds, fcIds);
    }
    for (const s of grade11Curriculum) {
      validateSubjectStructure(s, 11, 'eski_ayt', qIds, oeIds, fcIds);
    }
  });

  it('contains ZERO MTAL or MESEM references anywhere in production code, assets, or docs', () => {
    const filesToScan = [
      ...collectFilesRecursive(path.join(ROOT_DIR, 'src')),
      ...collectFilesRecursive(path.join(ROOT_DIR, 'public')).filter(
        (f) => !f.endsWith('.wav'),
      ),
      path.join(ROOT_DIR, 'index.html'),
      path.join(ROOT_DIR, 'README.md'),
      path.join(ROOT_DIR, 'package.json'),
    ];

    const forbidden = /\b(mtal|mesem|mesleki ve teknik anadolu|mesleki eğitim merkezi)\b/i;
    const violations: string[] = [];

    for (const file of filesToScan) {
      if (!fs.existsSync(file)) continue;
      const content = fs.readFileSync(file, 'utf-8');
      if (forbidden.test(content)) {
        violations.push(path.relative(ROOT_DIR, file));
      }
    }

    expect(violations, `Found forbidden MTAL/MESEM references in: ${violations.join(', ')}`).toEqual([]);
  });

  it('contains ZERO em/en dashes or chatbot residue in curriculum prose', () => {
    const violations: string[] = [];
    const chatbotResidue = /(umarım yardımcı|tabii ki!|harika soru!|işte size|sonuç olarak,|gelin inceleyelim)/i;

    for (const subject of allCurricula) {
      const texts: Array<[string, string]> = [
        [`${subject.grade}/${subject.id}:description`, subject.description],
      ];
      for (const u of subject.units) {
        for (const t of u.topics) {
          texts.push([`${subject.grade}/${subject.id}/${t.id}:ozet`, t.ozet]);
          texts.push([`${subject.grade}/${subject.id}/${t.id}:konuAnlatimi`, t.konuAnlatimi]);
        }
      }
      for (const q of subject.questions) {
        texts.push([`${subject.grade}/${subject.id}/${q.id}:stem`, q.stem]);
        q.solutionSteps.forEach((step, idx) =>
          texts.push([`${subject.grade}/${subject.id}/${q.id}:step${idx}`, step]),
        );
      }

      for (const [loc, text] of texts) {
        if (text.includes('—') || text.includes('–')) {
          violations.push(`${loc} contains em/en dash`);
        }
        if (chatbotResidue.test(text)) {
          violations.push(`${loc} matches chatbot/AI fluff pattern`);
        }
      }
    }

    expect(violations, `Humanizer violations:\n${violations.join('\n')}`).toEqual([]);
  });
});
