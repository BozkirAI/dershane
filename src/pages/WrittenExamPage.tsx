import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconAlertTriangle,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClipboardCheck,
  IconClock,
  IconFileText,
  IconInfo,
  IconPenTool,
  IconPrinter,
  IconSettings,
  IconZap,
  SvgStage,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  buildOpenEndedGradingPrompt,
  calculateRubricSelfGrade,
  createOpenEndedSubmission,
  evaluateOpenEndedWithByok,
  getAllOpenEndedSubmissions,
  saveOpenEndedSubmission,
} from '../engines/openEnded';
import { openBookletPrintDialog } from '../engines/pdfGenerator';
import { useStorage } from '../hooks';
import {
  buildQuizSchema,
  GRADE_SUBJECT_IDS,
  parseGradeParam,
  slugToSubjectId,
  SUBJECT_LABELS,
  usePageSeo,
} from '../seo';
import type {
  Grade,
  OpenEndedAiFeedback,
  OpenEndedQuestion,
  OpenEndedSubmission,
  SubjectCurriculum,
  SubjectId,
} from '../types';

function formatDateTR(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

const WRITTEN_EXAM_PRESETS = [
  '1. Dönem 1. Yazılı',
  '1. Dönem 2. Yazılı',
  '2. Dönem 1. Yazılı',
  '2. Dönem 2. Yazılı',
] as const;

function formatTimerClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getWrittenGradeLabel(score100: number): { label: string; tone: 'success' | 'accent' | 'warn' | 'danger' } {
  if (score100 >= 85) return { label: 'Pekiyi (5)', tone: 'success' };
  if (score100 >= 70) return { label: 'İyi (4)', tone: 'accent' };
  if (score100 >= 50) return { label: 'Orta (3)', tone: 'warn' };
  return { label: 'Tekrar Gerekli', tone: 'danger' };
}

export function WrittenExamPage() {
  const quizSchema = useMemo(
    () =>
      buildQuizSchema({
        title: 'Açık Uçlu Okul Yazılısı Simülasyonu',
        description:
          'Türkiye Yüzyılı Maarif Modeli ve MEB konularıyla uyumlu bağımsız açık uçlu çalışma soruları, adım adım rubrik ve pratik çıktısı.',
        canonicalPath: '/yazili',
      }),
    [],
  );
  const meta = usePageSeo('/yazili', undefined, quizSchema);

  const [searchParams] = useSearchParams();
  const { preferences, recordDailyActivity } = useStorage();

  const initialGrade: Grade =
    parseGradeParam(searchParams.get('grade') ?? undefined) ??
    preferences.selectedGrade;
  const initialSubject: SubjectId | 'all' =
    slugToSubjectId(searchParams.get('subject') ?? undefined) ?? 'all';

  const [grade, setGrade] = useState<Grade>(initialGrade);
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>(initialSubject);
  const [curriculum, setCurriculum] = useState<SubjectCurriculum[]>([]);
  const [submissions, setSubmissions] = useState<OpenEndedSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [studentAnswer, setStudentAnswer] = useState('');
  const [showRubricAndModel, setShowRubricAndModel] = useState(false);
  const [awardedByStep, setAwardedByStep] = useState<number[]>([]);
  const [aiFeedback, setAiFeedback] = useState<OpenEndedAiFeedback | null>(
    null,
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [promptCopied, setPromptCopied] = useState(false);
  const [showUnconfiguredNotice, setShowUnconfiguredNotice] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [printError, setPrintError] = useState<string | null>(null);

  // Full Written Exam Mock Mode (40-min 100-point school exam simulation)
  const [examMode, setExamMode] = useState<'practice' | 'mock'>('practice');
  const [mockTitle, setMockTitle] = useState<string>(WRITTEN_EXAM_PRESETS[0]);
  const [mockDurationMin, setMockDurationMin] = useState<number>(40);
  const [mockQuestionCount, setMockQuestionCount] = useState<number>(5);
  const [mockPhase, setMockPhase] = useState<'setup' | 'running' | 'grading'>('setup');
  const [mockQuestions, setMockQuestions] = useState<OpenEndedQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, string>>({});
  const [mockStepScores, setMockStepScores] = useState<Record<string, number[]>>({});
  const [mockSecondsLeft, setMockSecondsLeft] = useState<number>(40 * 60);
  const [mockSavedMsg, setMockSavedMsg] = useState<string | null>(null);

  const refreshSubmissions = useCallback(async () => {
    try {
      const items = await getAllOpenEndedSubmissions();
      items.sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));
      setSubmissions(items);
    } catch {
      setSubmissions([]);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    Promise.all([loadGradeCurriculum(grade), getAllOpenEndedSubmissions()])
      .then(([subjects, subs]) => {
        if (cancelled) return;
        setCurriculum(subjects);
        subs.sort(
          (a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt),
        );
        setSubmissions(subs);
      })
      .catch(() => {
        if (!cancelled) setCurriculum([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [grade]);

  useEffect(() => {
    if (subjectId !== 'all' && !GRADE_SUBJECT_IDS[grade].includes(subjectId)) {
      setSubjectId('all');
    }
  }, [grade, subjectId]);

  const openEndedList = useMemo<OpenEndedQuestion[]>(() => {
    const list: OpenEndedQuestion[] = [];
    for (const subj of curriculum) {
      if (subjectId !== 'all' && subj.id !== subjectId) continue;
      list.push(...subj.openEndedQuestions);
    }
    return list;
  }, [curriculum, subjectId]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [grade, subjectId]);

  const activeQuestion: OpenEndedQuestion | null =
    openEndedList[selectedIndex] ?? null;

  useEffect(() => {
    if (!activeQuestion) return;
    setStudentAnswer('');
    setShowRubricAndModel(false);
    setAwardedByStep(activeQuestion.rubric.map(() => 0));
    setAiFeedback(null);
    setAiError(null);
    setPromptCopied(false);
    setShowUnconfiguredNotice(false);
    setSaveNotice(null);
  }, [activeQuestion?.id]);

  const latestSubmissionByQuestion = useMemo(() => {
    const map = new Map<string, OpenEndedSubmission>();
    for (const sub of submissions) {
      if (!map.has(sub.questionId)) {
        map.set(sub.questionId, sub);
      }
    }
    return map;
  }, [submissions]);

  const rubricCalc = useMemo(() => {
    if (!activeQuestion) return null;
    return calculateRubricSelfGrade(activeQuestion, awardedByStep);
  }, [activeQuestion, awardedByStep]);

  const byokConfigured = useMemo(() => {
    const cfg = preferences.byokAi;
    if (cfg.provider === 'none') return false;
    if ((cfg.provider === 'gemini' || cfg.provider === 'openrouter') && !cfg.apiKey?.trim()) {
      return false;
    }
    return true;
  }, [preferences.byokAi]);

  const handleToggleRubricStep = (index: number, stepMax: number) => {
    setAwardedByStep((prev) => {
      const next = [...prev];
      const current = next[index] ?? 0;
      next[index] = current >= stepMax ? 0 : stepMax;
      return next;
    });
  };

  const handleStepPointsChange = (
    index: number,
    value: number,
    stepMax: number,
  ) => {
    setAwardedByStep((prev) => {
      const next = [...prev];
      const clamped = Math.max(
        0,
        Math.min(stepMax, Number.isFinite(value) ? value : 0),
      );
      next[index] = clamped;
      return next;
    });
  };

  const handleCopyPrompt = async () => {
    if (!activeQuestion) return;
    const prompt = buildOpenEndedGradingPrompt(activeQuestion, studentAnswer);
    try {
      await navigator.clipboard.writeText(prompt);
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2600);
    } catch {
      setAiFeedback({
        provider: 'none',
        summary:
          'Pano erişimi engellendi; aşağıdaki değerlendirme istemini manuel olarak seçip kopyalayabilirsin.',
        strengths: [],
        improvements: [],
        rawPrompt: prompt,
        evaluatedAt: new Date().toISOString(),
      });
    }
  };

  const handleByokEvaluate = async () => {
    if (!activeQuestion) return;
    setAiError(null);
    if (!byokConfigured) {
      setShowUnconfiguredNotice(true);
      return;
    }

    setShowUnconfiguredNotice(false);
    setAiLoading(true);
    try {
      const feedback = await evaluateOpenEndedWithByok(
        activeQuestion,
        studentAnswer,
        preferences.byokAi,
      );
      setAiFeedback(feedback);
      setShowRubricAndModel(true);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'BYOK yapay zekâ isteği tamamlanamadı. Ayarlarını kontrol et.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveSubmission = async () => {
    if (!activeQuestion) return;
    const submission = createOpenEndedSubmission(
      activeQuestion,
      studentAnswer,
      awardedByStep,
      { aiFeedback: aiFeedback ?? undefined },
    );
    await saveOpenEndedSubmission(submission);
    recordDailyActivity(1);
    await refreshSubmissions();
    setSaveNotice(
      `Değerlendirmen kaydedildi (${submission.totalScore} / ${submission.maxPoints} puan).`,
    );
  };

  useEffect(() => {
    if (examMode !== 'mock' || mockPhase !== 'running') return;
    if (mockSecondsLeft <= 0) {
      setMockPhase('grading');
      return;
    }
    const id = window.setInterval(() => {
      setMockSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [examMode, mockPhase, mockSecondsLeft]);

  const handleStartMockExam = () => {
    if (openEndedList.length === 0) return;
    const count = Math.min(mockQuestionCount, openEndedList.length);
    const picked = openEndedList.slice(0, count);
    const initAnswers: Record<string, string> = {};
    const initScores: Record<string, number[]> = {};
    for (const q of picked) {
      initAnswers[q.id] = '';
      initScores[q.id] = q.rubric.map(() => 0);
    }
    setMockQuestions(picked);
    setMockAnswers(initAnswers);
    setMockStepScores(initScores);
    setMockSecondsLeft(mockDurationMin * 60);
    setMockSavedMsg(null);
    setMockPhase('running');
  };

  const handlePrintMockPaper = () => {
    const list = mockQuestions.length > 0 ? mockQuestions : openEndedList.slice(0, mockQuestionCount);
    if (list.length === 0) return;
    setPrintError(null);
    const subjectLabel =
      subjectId === 'all' ? 'Karma Dersler' : SUBJECT_LABELS[subjectId];
    const res = openBookletPrintDialog({
      title: `${grade}. Sınıf ${subjectLabel} — ${mockTitle}`,
      subtitle: `${list.length} Açık Uçlu Soru · Süre: ${mockDurationMin} dk · 100 Puanlık Yazılı Provası`,
      grade,
      examType: 'okul_yazilisi',
      columns: 1,
      includeOpticalSheet: false,
      includeAnswerKey: false,
      includeSolutions: false,
      includeRubric: true,
      headerNotes:
        'Tüm çözüm adımlarını açıkça yazınız. Rubrik puanlama anahtarı son sayfadadır.',
      openEndedQuestions: list,
    });
    if (!res.opened) {
      setPrintError(
        'Yazdırma penceresi açılamadı. Tarayıcı izinlerini kontrol edip tekrar dene.',
      );
    }
  };

  const mockTotals = useMemo(() => {
    let rawEarned = 0;
    let rawMax = 0;
    for (const q of mockQuestions) {
      const calc = calculateRubricSelfGrade(q, mockStepScores[q.id] ?? []);
      rawEarned += calc.totalScore;
      rawMax += calc.maxPoints;
    }
    const normalized100 =
      rawMax > 0 ? Math.round((rawEarned / rawMax) * 100) : 0;
    return { rawEarned, rawMax, normalized100 };
  }, [mockQuestions, mockStepScores]);

  const handleSaveMockSubmissions = async () => {
    for (const q of mockQuestions) {
      const sub = createOpenEndedSubmission(
        q,
        mockAnswers[q.id] ?? '',
        mockStepScores[q.id] ?? [],
      );
      await saveOpenEndedSubmission(sub);
    }
    recordDailyActivity(Math.max(2, mockQuestions.length));
    await refreshSubmissions();
    setMockSavedMsg(
      `Yazılı provası kaydedildi: 100 üzerinden ${mockTotals.normalized100} puan (${mockTotals.rawEarned}/${mockTotals.rawMax}).`,
    );
  };

  const handlePrintWrittenPaper = () => {
    if (openEndedList.length === 0) return;
    setPrintError(null);
    const subjectLabel =
      subjectId === 'all' ? 'Karma Dersler' : SUBJECT_LABELS[subjectId];
    const res = openBookletPrintDialog({
      title: `${grade}. Sınıf ${subjectLabel} Açık Uçlu Yazılı Sınavı`,
      subtitle: `${openEndedList.length} Açık Uçlu Çalışma Sorusu · Rubrikli Değerlendirme Anahtarı`,
      grade,
      examType: 'okul_yazilisi',
      columns: 1,
      includeOpticalSheet: false,
      includeAnswerKey: false,
      includeSolutions: false,
      includeRubric: true,
      headerNotes:
        'Her sorunun çözüm adımlarını eksiksiz yazınız. Puanlama anahtarı arka sayfadadır.',
      openEndedQuestions: openEndedList,
    });
    if (!res.opened) {
      setPrintError(
        'Yazdırma penceresi tarayıcı tarafından engellendi. Açılır pencere izni verip tekrar deneyin.',
      );
    }
  };

  const gradeSubmissions = useMemo(
    () => submissions.filter((s) => s.grade === grade),
    [submissions, grade],
  );

  const wordCount = studentAnswer.trim()
    ? studentAnswer.trim().split(/\s+/).length
    : 0;

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Türkiye Yüzyılı Maarif Modeli ve MEB konularıyla uyumlu bağımsız
            açık uçlu çalışma sorularını yanıtla, adım adım puanlama rubriğiyle
            kendi pratik puanını hesapla; istersen sıfır maliyetli istemi
            kopyala veya kendi yerel BYOK anahtarınla geri bildirim al.
          </p>
        </div>
        <Button
          variant="secondary"
          leftIcon={<IconPrinter size={16} />}
          disabled={openEndedList.length === 0}
          onClick={handlePrintWrittenPaper}
        >
          Yazılı Kâğıdı Olarak Yazdır
        </Button>
      </header>

      {printError ? (
        <div className="ds-callout ds-callout--warn" role="alert">
          <IconAlertTriangle size={16} />
          <span>{printError}</span>
        </div>
      ) : null}

      {/* Mode Switcher: Single Practice vs Full 40-min Written Exam Mock */}
      <section className="ds-panel stack" aria-label="Yazılı sorusu filtreleri">
        <div className="cluster-between">
          <div
            className="ds-segmented"
            role="group"
            aria-label="Yazılı çalışma modu"
          >
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={examMode === 'practice'}
              onClick={() => setExamMode('practice')}
            >
              Tek Soru Pratiği
            </button>
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={examMode === 'mock'}
              onClick={() => setExamMode('mock')}
            >
              Yazılı Provası (40 dk · 100 Puan)
            </button>
          </div>
          <Badge tone="neutral" className="tabular-nums">
            {openEndedList.length} açık uçlu soru hazır
          </Badge>
        </div>

        <div className="grid-2">
          <div className="ds-field">
            <span className="ds-label">Sınıf</span>
            <div
              className="ds-segmented ds-segmented--full"
              role="group"
              aria-label="Yazılı sınıf seçimi"
            >
              {([9, 10, 11] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={grade === g}
                  onClick={() => setGrade(g)}
                >
                  {g}. Sınıf
                </button>
              ))}
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="oe-subject" className="ds-label">
              Ders
            </label>
            <select
              id="oe-subject"
              className="ds-select"
              value={subjectId}
              onChange={(e) =>
                setSubjectId(e.target.value as SubjectId | 'all')
              }
            >
              <option value="all">Tüm Dersler</option>
              {GRADE_SUBJECT_IDS[grade].map((id) => (
                <option key={id} value={id}>
                  {SUBJECT_LABELS[id]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {examMode === 'mock' ? (
        <section className="ds-panel stack" aria-label="Yazılı öncesi deneme provası">
          {mockPhase === 'setup' ? (
            <div className="stack">
              <div className="stack-xs">
                <h2 style={{ fontSize: 'var(--text-xl)' }}>
                  Okul Yazılısı Öncesi Prova Oluştur
                </h2>
                <p className="text-sm text-muted">
                  Gerçek 40 dakikalık okul yazılısı temposunda tüm soruları tek
                  kağıtta yanıtla, bitirince adım adım rubrikle 100 üzerinden
                  notunu hesapla veya doğrudan PDF sınav kağıdı yazdır.
                </p>
              </div>

              <div className="grid-3">
                <div className="ds-field">
                  <label htmlFor="mock-title" className="ds-label">
                    Yazılı Dönemi
                  </label>
                  <select
                    id="mock-title"
                    className="ds-select"
                    value={mockTitle}
                    onChange={(e) => setMockTitle(e.target.value)}
                  >
                    {WRITTEN_EXAM_PRESETS.map((preset) => (
                      <option key={preset} value={preset}>
                        {preset}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ds-field">
                  <label htmlFor="mock-count" className="ds-label">
                    Soru Sayısı (Mevcut: {openEndedList.length})
                  </label>
                  <select
                    id="mock-count"
                    className="ds-select"
                    value={mockQuestionCount}
                    onChange={(e) => setMockQuestionCount(Number(e.target.value))}
                  >
                    {[3, 5, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} Açık Uçlu Soru
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ds-field">
                  <label htmlFor="mock-duration" className="ds-label">
                    Sınav Süresi
                  </label>
                  <select
                    id="mock-duration"
                    className="ds-select"
                    value={mockDurationMin}
                    onChange={(e) => setMockDurationMin(Number(e.target.value))}
                  >
                    <option value={25}>25 dakika (Kısa Prova)</option>
                    <option value={40}>40 dakika (Standart 1 Ders)</option>
                    <option value={50}>50 dakika (Genişletilmiş)</option>
                  </select>
                </div>
              </div>

              <div className="cluster-sm">
                <Button
                  variant="primary"
                  disabled={openEndedList.length === 0}
                  leftIcon={<IconClock size={16} />}
                  onClick={handleStartMockExam}
                >
                  Yazılı Provasını Başlat ({mockDurationMin} dk)
                </Button>
                <Button
                  variant="secondary"
                  disabled={openEndedList.length === 0}
                  leftIcon={<IconPrinter size={16} />}
                  onClick={handlePrintMockPaper}
                >
                  Bu Provayı PDF Yazdır
                </Button>
              </div>
            </div>
          ) : (
            <div className="stack">
              <div className="cluster-between">
                <div className="stack-xs">
                  <h2 style={{ fontSize: 'var(--text-lg)' }}>
                    {grade}. Sınıf{' '}
                    {subjectId === 'all'
                      ? 'Karma'
                      : SUBJECT_LABELS[subjectId]}{' '}
                    — {mockTitle}
                  </h2>
                  <span className="text-xs text-muted">
                    {mockPhase === 'running'
                      ? 'Sınav sürüyor · Çözümlerini her sorunun altına yaz.'
                      : 'Puanlama aşaması · Model cevaplarla karşılaştırıp rubrik adımlarını işaretle.'}
                  </span>
                </div>

                <div className="cluster-sm">
                  {mockPhase === 'running' ? (
                    <Badge
                      tone={mockSecondsLeft <= 300 ? 'danger' : 'accent'}
                      icon={<IconClock size={14} />}
                    >
                      <span className="tabular-nums">
                        {formatTimerClock(mockSecondsLeft)}
                      </span>
                    </Badge>
                  ) : (
                    <Badge
                      tone={getWrittenGradeLabel(mockTotals.normalized100).tone}
                    >
                      <span className="tabular-nums">
                        Not: {mockTotals.normalized100} / 100 ·{' '}
                        {getWrittenGradeLabel(mockTotals.normalized100).label}
                      </span>
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<IconPrinter size={14} />}
                    onClick={handlePrintMockPaper}
                  >
                    PDF Yazdır
                  </Button>
                </div>
              </div>

              <div className="stack">
                {mockQuestions.map((q, idx) => {
                  const qScores = mockStepScores[q.id] ?? q.rubric.map(() => 0);
                  const qCalc = calculateRubricSelfGrade(q, qScores);
                  return (
                    <Card key={q.id} padding="md" className="stack-sm">
                      <div className="cluster-between">
                        <div className="cluster-sm">
                          <Badge tone="neutral">Soru {idx + 1}</Badge>
                          <Badge tone="accent">
                            {SUBJECT_LABELS[q.subjectId]}
                          </Badge>
                          <span className="ds-course-code">{q.kazanimCode}</span>
                        </div>
                        <span className="ds-course-code tabular-nums">
                          {mockPhase === 'grading'
                            ? `${qCalc.totalScore} / ${qCalc.maxPoints} puan`
                            : `${q.maxPoints} puan`}
                        </span>
                      </div>

                      {q.svgDiagram ? (
                        <SvgStage
                          svg={q.svgDiagram}
                          title={`Soru ${idx + 1} görseli`}
                          maxHeight={220}
                        />
                      ) : null}

                      <p className="reading-surface">{q.prompt}</p>

                      <textarea
                        className="ds-textarea"
                        rows={4}
                        maxLength={2500}
                        disabled={mockPhase === 'grading'}
                        aria-label={`Soru ${idx + 1} cevabın`}
                        placeholder="Çözüm adımlarını ve sonucunu buraya yaz..."
                        value={mockAnswers[q.id] ?? ''}
                        onChange={(e) =>
                          setMockAnswers((prev) => ({
                            ...prev,
                            [q.id]: e.target.value,
                          }))
                        }
                      />

                      {mockPhase === 'grading' ? (
                        <div
                          className="stack-sm"
                          style={{
                            paddingBlockStart: 'var(--space-3)',
                            borderBlockStart: '1px solid var(--border)',
                          }}
                        >
                          <div className="ds-callout">
                            <p className="text-xs">
                              <strong>Model Cevap:</strong> {q.modelAnswer}
                            </p>
                          </div>
                          <div className="stack-xs">
                            <span className="ds-label">
                              Rubrik Adımları (Yaptıklarını İşaretle)
                            </span>
                            {q.rubric.map((step, sIdx) => {
                              const awarded = qScores[sIdx] ?? 0;
                              const checked = awarded >= step.points;
                              return (
                                <button
                                  key={sIdx}
                                  type="button"
                                  className="ds-option-btn"
                                  data-state={checked ? 'correct' : undefined}
                                  aria-pressed={checked}
                                  onClick={() =>
                                    setMockStepScores((prev) => {
                                      const arr = [
                                        ...(prev[q.id] ??
                                          q.rubric.map(() => 0)),
                                      ];
                                      arr[sIdx] =
                                        (arr[sIdx] ?? 0) >= step.points
                                          ? 0
                                          : step.points;
                                      return { ...prev, [q.id]: arr };
                                    })
                                  }
                                >
                                  <span className="ds-option-key">
                                    {checked ? '✓' : sIdx + 1}
                                  </span>
                                  <span className="text-sm" style={{ flex: 1 }}>
                                    {step.step}
                                  </span>
                                  <span className="ds-course-code tabular-nums">
                                    +{step.points}p
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </Card>
                  );
                })}
              </div>

              {mockSavedMsg ? (
                <div className="ds-callout ds-callout--success" role="status">
                  <IconCheck size={16} />
                  <span>{mockSavedMsg}</span>
                </div>
              ) : null}

              <div className="cluster-between">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setMockPhase('setup');
                    setMockSavedMsg(null);
                  }}
                >
                  Yeni Prova Ayarla
                </Button>
                {mockPhase === 'running' ? (
                  <Button
                    variant="primary"
                    leftIcon={<IconClipboardCheck size={16} />}
                    onClick={() => setMockPhase('grading')}
                  >
                    Sınavı Bitir ve 100 Üzerinden Puanla
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    leftIcon={<IconCheck size={16} />}
                    onClick={() => void handleSaveMockSubmissions()}
                  >
                    Yazılı Notunu Kaydet ({mockTotals.normalized100}/100)
                  </Button>
                )}
              </div>
            </div>
          )}
        </section>
      ) : isLoading ? (
        <div className="ds-panel" role="status" aria-live="polite">
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              {grade}. sınıf açık uçlu yazılı soruları yükleniyor...
            </span>
          </div>
        </div>
      ) : !activeQuestion ? (
        <EmptyState
          title="Bu filtrede açık uçlu soru bulunamadı"
          description="Başka bir ders veya sınıf seçerek açık uçlu yazılı pratiğine devam edebilirsin."
          action={
            <Button variant="primary" onClick={() => setSubjectId('all')}>
              Tüm Dersleri Göster
            </Button>
          }
        />
      ) : (
        <div className="split-layout">
          {/* Active Open-Ended Question Workspace */}
          <Card
            as="section"
            variant="elevated"
            padding="lg"
            header={
              <div className="cluster-between" style={{ width: '100%' }}>
                <div className="cluster-sm">
                  <Badge tone="neutral" className="tabular-nums">
                    Soru {selectedIndex + 1} / {openEndedList.length}
                  </Badge>
                  <Badge tone="accent" icon={<IconPenTool size={13} />}>
                    {SUBJECT_LABELS[activeQuestion.subjectId]}
                  </Badge>
                  <span className="ds-course-code">
                    {activeQuestion.kazanimCode}
                  </span>
                </div>
                <Badge tone="warn" size="md" className="tabular-nums">
                  {activeQuestion.maxPoints} Puan
                </Badge>
              </div>
            }
            footer={
              <div className="cluster-between" style={{ width: '100%' }}>
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<IconArrowLeft size={15} />}
                  disabled={selectedIndex <= 0}
                  onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                >
                  Önceki Soru
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  rightIcon={<IconArrowRight size={15} />}
                  disabled={selectedIndex >= openEndedList.length - 1}
                  onClick={() =>
                    setSelectedIndex((i) =>
                      Math.min(openEndedList.length - 1, i + 1),
                    )
                  }
                >
                  Sonraki Soru
                </Button>
              </div>
            }
          >
            <div className="stack">
              {activeQuestion.svgDiagram ? (
                <SvgStage
                  svg={activeQuestion.svgDiagram}
                  title="Soru Diyagramı"
                  maxHeight={260}
                />
              ) : null}

              <p
                className="reading-surface"
                style={{ fontWeight: 'var(--weight-medium)' }}
              >
                {activeQuestion.prompt}
              </p>

              {/* Student Answer Input */}
              <div className="ds-field">
                <div className="cluster-between">
                  <label htmlFor="oe-student-answer" className="ds-label">
                    Cevabın (Adım adım açıklama yaz)
                  </label>
                  <span className="text-xs text-muted tabular-nums">
                    {wordCount} kelime · {studentAnswer.length} karakter
                  </span>
                </div>
                <textarea
                  id="oe-student-answer"
                  className="ds-textarea"
                  rows={6}
                  placeholder="İşlem basamaklarını, kullandığın formülleri veya gerekçelerini açıkça yaz..."
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                />
              </div>

              {/* Action Controls */}
              <div className="cluster-sm">
                <Button
                  variant="primary"
                  leftIcon={<IconClipboardCheck size={16} />}
                  onClick={() => setShowRubricAndModel((prev) => !prev)}
                >
                  {showRubricAndModel
                    ? 'Model Cevap ve Rubriği Gizle'
                    : 'Model Cevap ve Rubriği Göster'}
                </Button>
                <Button
                  variant="secondary"
                  leftIcon={
                    promptCopied ? (
                      <IconCheck size={15} />
                    ) : (
                      <IconFileText size={15} />
                    )
                  }
                  onClick={() => void handleCopyPrompt()}
                >
                  {promptCopied
                    ? 'İstem Kopyalandı'
                    : 'AI Değerlendirme Promptunu Kopyala'}
                </Button>
                <Button
                  variant="soft"
                  leftIcon={<IconZap size={15} />}
                  isLoading={aiLoading}
                  onClick={() => void handleByokEvaluate()}
                >
                  BYOK AI ile Puanla
                </Button>
              </div>

              {/* Unconfigured BYOK Helpful Notice */}
              {showUnconfiguredNotice ? (
                <div className="ds-callout ds-callout--warn" role="status">
                  <IconInfo size={16} />
                  <div className="stack-xs">
                    <strong>BYOK Yapay Zekâ Henüz Yapılandırılmadı</strong>
                    <p className="text-sm">
                      Platformumuz %100 ücretsiz ve sunucusuzdur. Otomatik AI
                      puanlaması için kendi Gemini, OpenAI uyumlu anahtarını
                      veya yerel Ollama adresini yalnızca tarayıcında saklayarak
                      etkinleştirebilirsin. Dilersen hiçbir anahtar girmeden{' '}
                      <strong>AI Değerlendirme Promptunu Kopyala</strong>{' '}
                      düğmesini ücretsiz kullanabilirsin.
                    </p>
                    <div>
                      <Link
                        to="/ayarlar"
                        className="ds-btn ds-btn--secondary ds-btn--sm"
                      >
                        <IconSettings size={14} />
                        <span>Ayarlar’dan BYOK Yapılandır</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}

              {aiError ? (
                <div className="ds-callout ds-callout--danger" role="alert">
                  <IconAlertTriangle size={16} />
                  <span>{aiError}</span>
                </div>
              ) : null}

              {/* BYOK AI Feedback */}
              {aiFeedback ? (
                <div className="ds-callout" style={{ flexDirection: 'column' }}>
                  <div className="cluster-between" style={{ width: '100%' }}>
                    <div className="stack-xs">
                      <strong>Yapay Zekâ Geri Bildirimi</strong>
                      <span className="text-xs text-muted">
                        Sağlayıcı: {aiFeedback.provider}
                        {aiFeedback.model ? ` · ${aiFeedback.model}` : ''}
                      </span>
                    </div>
                    {aiFeedback.suggestedTotal !== undefined ? (
                      <Badge tone="accent" size="md" className="tabular-nums">
                        Önerilen: {aiFeedback.suggestedTotal} /{' '}
                        {activeQuestion.maxPoints}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-sm">{aiFeedback.summary}</p>
                  {aiFeedback.strengths.length > 0 ? (
                    <div className="stack-xs">
                      <strong className="text-xs">Güçlü Yönler</strong>
                      <ul className="text-sm">
                        {aiFeedback.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {aiFeedback.improvements.length > 0 ? (
                    <div className="stack-xs">
                      <strong className="text-xs">
                        Geliştirilebilecek Noktalar
                      </strong>
                      <ul className="text-sm">
                        {aiFeedback.improvements.map((imp, i) => (
                          <li key={i}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {aiFeedback.provider === 'none' && aiFeedback.rawPrompt ? (
                    <pre className="text-xs">{aiFeedback.rawPrompt}</pre>
                  ) : null}
                </div>
              ) : null}

              {/* Model Answer & Editorial Ledger Rubric Self-Grading */}
              {showRubricAndModel && rubricCalc ? (
                <div className="stack">
                  <div className="ds-callout" style={{ flexDirection: 'column' }}>
                    <strong className="text-sm">Örnek / Model Cevap</strong>
                    <p className="reading-surface">
                      {activeQuestion.modelAnswer}
                    </p>
                  </div>

                  <div className="stack-sm">
                    <div className="cluster-between">
                      <div className="stack-xs">
                        <strong className="text-sm">
                          Rubrik Öz-Değerlendirme
                        </strong>
                        <span className="text-xs text-muted">
                          Cevabında yer verdiğin adımları işaretle veya kısmi
                          puan gir
                        </span>
                      </div>
                      <Badge
                        tone={
                          rubricCalc.percentage >= 70
                            ? 'success'
                            : rubricCalc.percentage >= 40
                              ? 'warn'
                              : 'neutral'
                        }
                        size="md"
                        className="tabular-nums"
                      >
                        {rubricCalc.totalScore} / {rubricCalc.maxPoints} Puan (%
                        {Math.round(rubricCalc.percentage)})
                      </Badge>
                    </div>

                    <div className="ds-ledger">
                      {activeQuestion.rubric.map((step, idx) => {
                        const awarded = awardedByStep[idx] ?? 0;
                        const checked = awarded >= step.points;
                        return (
                          <div key={idx} className="ds-ledger-row">
                            <label
                              className="cluster-sm min-w-0"
                              style={{ flex: 1, cursor: 'pointer' }}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  handleToggleRubricStep(idx, step.points)
                                }
                              />
                              <span className="text-sm">{step.step}</span>
                            </label>
                            <div className="cluster-sm">
                              <label
                                htmlFor={`rubric-pts-${idx}`}
                                className="sr-only"
                              >
                                Adım {idx + 1} puanı
                              </label>
                              <input
                                id={`rubric-pts-${idx}`}
                                type="number"
                                min={0}
                                max={step.points}
                                step={1}
                                className="ds-input tabular-nums"
                                style={{ width: '4.5rem' }}
                                value={awarded}
                                onChange={(e) =>
                                  handleStepPointsChange(
                                    idx,
                                    Number(e.target.value),
                                    step.points,
                                  )
                                }
                              />
                              <span className="text-xs text-muted tabular-nums">
                                / {step.points} p
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="cluster-between">
                      <Button
                        variant="primary"
                        leftIcon={<IconCheck size={16} />}
                        onClick={() => void handleSaveSubmission()}
                      >
                        Öz-Değerlendirmeyi Kaydet
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setAwardedByStep(
                            activeQuestion.rubric.map((r) => r.points),
                          )
                        }
                      >
                        Tüm Adımları İşaretle
                      </Button>
                    </div>

                    {saveNotice ? (
                      <div
                        className="ds-callout ds-callout--success"
                        role="status"
                      >
                        <IconCheck size={16} />
                        <span>{saveNotice}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </Card>

          {/* Right Rail: Editorial Ledger Question Switcher + Past Submissions */}
          <aside className="stack" aria-label="Yazılı soruları ve geçmişi">
            <section className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">
                  Yazılı Soruları ({openEndedList.length})
                </strong>
                <span className="text-xs text-muted">{grade}. Sınıf</span>
              </div>
              <div className="ds-ledger">
                {openEndedList.map((q, idx) => {
                  const prevSub = latestSubmissionByQuestion.get(q.id);
                  const isCurrent = idx === selectedIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="ds-ledger-row-btn"
                      aria-current={isCurrent ? 'true' : undefined}
                      style={
                        isCurrent
                          ? { backgroundColor: 'var(--accent-soft)' }
                          : undefined
                      }
                    >
                      <div className="stack-xs min-w-0">
                        <strong className="text-sm tabular-nums">
                          Soru {idx + 1} · {SUBJECT_LABELS[q.subjectId]}
                        </strong>
                        <span className="text-xs text-muted">
                          {q.kazanimCode}
                        </span>
                      </div>
                      {prevSub ? (
                        <Badge tone="success" className="tabular-nums">
                          {prevSub.totalScore}/{prevSub.maxPoints}
                        </Badge>
                      ) : (
                        <Badge tone="neutral" className="tabular-nums">
                          {q.maxPoints} p
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">Kaydedilen Çalışmalarım</strong>
                <span className="text-xs text-muted tabular-nums">
                  {gradeSubmissions.length} kayıt
                </span>
              </div>
              {gradeSubmissions.length === 0 ? (
                <p className="text-xs text-muted">
                  Henüz bu sınıfta kaydedilmiş açık uçlu değerlendirmen yok.
                </p>
              ) : (
                <div className="ds-ledger">
                  {gradeSubmissions.slice(0, 6).map((sub) => (
                    <div key={sub.id} className="ds-ledger-row">
                      <div className="stack-xs min-w-0">
                        <strong className="text-xs">
                          {SUBJECT_LABELS[sub.subjectId]} · {sub.kazanimCode}
                        </strong>
                        <span className="text-xs text-muted">
                          {formatDateTR(sub.submittedAt)}
                        </span>
                      </div>
                      <Badge tone="accent" className="tabular-nums">
                        {sub.totalScore}/{sub.maxPoints}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </aside>
        </div>
      )}
    </article>
  );
}

export default WrittenExamPage;
