import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconAlertTriangle,
  IconArrowRight,
  IconBookmark,
  IconCheck,
  IconDownload,
  IconInfo,
  IconRefresh,
  IconRotateCw,
  IconTrash,
  IconX,
  Modal,
  SvgStage,
  Tabs,
  type BadgeTone,
  type TabItem,
} from '../components/ui';
import { getAudioTrackById } from '../data/audioCatalog';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  analyzeQuestionMistakeWithByok,
  ByokRateLimitError,
  pickNextFreeFallbackModel,
} from '../engines/byokAi';
import { previewSchedule } from '../engines/fsrs';
import {
  generateQuestionFromTemplate,
  generateTwinForTemplate,
  PARAMETRIC_TEMPLATES,
} from '../engines/parametric';
import { useErrorBox, useStorage } from '../hooks';
import { SUBJECT_LABELS, subjectIdToSlug, usePageSeo } from '../seo';
import { getAllItems } from '../storage/indexedDb';
import type {
  DifficultyTier,
  ErrorBoxEntry,
  FSRSCardState,
  FSRSRating,
  Grade,
  MistakeReason,
  OptionKey,
  ParametricTemplate,
  Question,
  QuestionDistractorAnalysis,
  SubjectId,
} from '../types';

const DIFFICULTY_LABELS: Record<DifficultyTier, string> = {
  kazanim: 'Kazanım',
  standart: 'Standart',
  yeni_nesil: 'Yeni Nesil',
  derece: 'Derece',
};

const DIFFICULTY_TONES: Record<DifficultyTier, BadgeTone> = {
  kazanim: 'success',
  standart: 'accent',
  yeni_nesil: 'warn',
  derece: 'danger',
};

const REASON_OPTIONS: ReadonlyArray<{ value: MistakeReason; label: string }> = [
  { value: 'islem_hatasi', label: 'İşlem' },
  { value: 'bilgi_eksikligi', label: 'Bilgi Eksikliği' },
  { value: 'dikkat', label: 'Dikkat' },
  { value: 'sure', label: 'Süre' },
  { value: 'diger', label: 'Diğer' },
];

const REASON_LABELS: Record<MistakeReason, string> = {
  islem_hatasi: 'İşlem Hatası',
  bilgi_eksikligi: 'Bilgi Eksikliği',
  dikkat: 'Dikkat Hatası',
  sure: 'Süre Yetmedi',
  diger: 'Diğer',
};

const RATING_META: ReadonlyArray<{
  rating: FSRSRating;
  keyCap: string;
  label: string;
  variant: 'danger' | 'secondary' | 'soft' | 'primary';
}> = [
  { rating: 1, keyCap: '1', label: 'Tekrar', variant: 'danger' },
  { rating: 2, keyCap: '2', label: 'Zor', variant: 'secondary' },
  { rating: 3, keyCap: '3', label: 'İyi', variant: 'soft' },
  { rating: 4, keyCap: '4', label: 'Kolay', variant: 'primary' },
];

function formatNextInterval(nextCard: FSRSCardState, nowMs: number): string {
  if (nextCard.scheduledDays >= 1) {
    return `${nextCard.scheduledDays} gün`;
  }
  const diffMin = Math.max(
    1,
    Math.round((Date.parse(nextCard.due) - nowMs) / 60_000),
  );
  if (diffMin < 60) {
    return `${diffMin} dk`;
  }
  const hrs = Math.max(1, Math.round(diffMin / 60));
  return `${hrs} sa`;
}

function formatDueRelative(dueIso: string): string {
  const diffMs = Date.parse(dueIso) - Date.now();
  if (!Number.isFinite(diffMs) || diffMs <= 0) {
    return 'Şimdi tekrar edilmeli';
  }
  const diffHours = Math.round(diffMs / 3_600_000);
  if (diffHours < 24) {
    return `${Math.max(1, diffHours)} saat sonra`;
  }
  const days = Math.round(diffHours / 24);
  return `${days} gün sonra`;
}

function reconstructParametricQuestion(questionId: string): Question | null {
  for (const tpl of PARAMETRIC_TEMPLATES) {
    const prefix = `${tpl.id}-`;
    if (questionId.startsWith(prefix)) {
      const seed = Number.parseInt(questionId.slice(prefix.length), 10);
      if (Number.isFinite(seed)) {
        try {
          return {
            ...generateQuestionFromTemplate(tpl.id, seed),
            source: 'parametric',
          };
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function findMatchingParametricTemplate(
  entry: ErrorBoxEntry,
): { template: ParametricTemplate; seed: number } | null {
  for (const tpl of PARAMETRIC_TEMPLATES) {
    const prefix = `${tpl.id}-`;
    if (entry.questionId.startsWith(prefix)) {
      const seed = Number.parseInt(entry.questionId.slice(prefix.length), 10);
      return { template: tpl, seed: Number.isFinite(seed) ? seed : 101 };
    }
  }
  const byTopic = PARAMETRIC_TEMPLATES.find(
    (t) =>
      t.grade === entry.grade &&
      t.subjectId === entry.subjectId &&
      t.topicId === entry.topicId,
  );
  if (byTopic) {
    return { template: byTopic, seed: Date.now() & 0xffff };
  }
  const bySubject = PARAMETRIC_TEMPLATES.find(
    (t) => t.grade === entry.grade && t.subjectId === entry.subjectId,
  );
  if (bySubject) {
    return { template: bySubject, seed: Date.now() & 0xffff };
  }
  return null;
}

function playSfx(trackId: 'correct-ding' | 'wrong-thud', muted: boolean): void {
  if (muted || typeof Audio === 'undefined') return;
  const track = getAudioTrackById(trackId);
  if (!track) return;
  try {
    const audio = new Audio(track.src);
    audio.volume = track.defaultVolume;
    void audio.play().catch(() => {});
  } catch {
    // ignore
  }
}

interface TopicRefInfo {
  topicId: string;
  grade: Grade;
  subjectId: SubjectId;
  subjectName: string;
  title: string;
}

export function ErrorBoxPage() {
  const meta = usePageSeo('/hata-kutusu');
  const {
    entries,
    dueQueue,
    stats,
    isLoading,
    reviewEntry,
    updateMeta,
    resolveEntry,
    reopenEntry,
    deleteEntry,
  } = useErrorBox();

  const {
    preferences,
    recordDailyActivity,
    toggleTopicBookmark,
    setTopicNote,
  } = useStorage();

  const [activeTab, setActiveTab] = useState<string>('due');
  const [questionMap, setQuestionMap] = useState<Map<string, Question>>(
    () => new Map(),
  );
  const [topicLookup, setTopicLookup] = useState<Map<string, TopicRefInfo>>(
    () => new Map(),
  );

  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [retryOption, setRetryOption] = useState<OptionKey | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  const [twinModalState, setTwinModalState] = useState<{
    open: boolean;
    templateId: string;
    seed: number;
    question: Question | null;
    selected: OptionKey | null;
    checked: boolean;
  }>({
    open: false,
    templateId: '',
    seed: 101,
    question: null,
    selected: null,
    checked: false,
  });
  const [aiAnalysis, setAiAnalysis] = useState<QuestionDistractorAnalysis | null>(
    null,
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiRateLimitedModel, setAiRateLimitedModel] = useState<string | null>(
    null,
  );
  const [aiPromptCopied, setAiPromptCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const neededGrades = new Set<Grade>([preferences.selectedGrade]);
    for (const e of entries) {
      neededGrades.add(e.grade);
    }

    const gradesArr = Array.from(neededGrades);
    Promise.all([
      Promise.all(gradesArr.map((g) => loadGradeCurriculum(g))),
      getAllItems('userQuestions'),
    ])
      .then(([gradeLists, communityDrafts]) => {
        if (cancelled) return;
        const qMap = new Map<string, Question>();
        const tMap = new Map<string, TopicRefInfo>();

        for (const subjects of gradeLists) {
          for (const subj of subjects) {
            for (const q of subj.questions) {
              qMap.set(q.id, q);
            }
            for (const unit of subj.units) {
              for (const topic of unit.topics) {
                tMap.set(topic.id, {
                  topicId: topic.id,
                  grade: subj.grade,
                  subjectId: subj.id,
                  subjectName: subj.name,
                  title: topic.title,
                });
              }
            }
          }
        }

        for (const draft of communityDrafts) {
          qMap.set(draft.question.id, draft.question);
        }

        for (const e of entries) {
          if (!qMap.has(e.questionId)) {
            const reconstructed = reconstructParametricQuestion(e.questionId);
            if (reconstructed) {
              qMap.set(e.questionId, reconstructed);
            }
          }
        }

        setQuestionMap(qMap);
        setTopicLookup(tMap);
      })
      .catch(() => {
        // Non-blocking
      });

    return () => {
      cancelled = true;
    };
  }, [entries, preferences.selectedGrade]);

  const activeEntry: ErrorBoxEntry | null = useMemo(() => {
    if (selectedEntryId) {
      const found = entries.find((e) => e.id === selectedEntryId);
      if (found) return found;
    }
    if (activeTab === 'due') {
      return dueQueue[0] ?? null;
    }
    return null;
  }, [selectedEntryId, entries, activeTab, dueQueue]);

  useEffect(() => {
    setAiAnalysis(null);
    setAiError(null);
    setAiRateLimitedModel(null);
    setAiPromptCopied(false);
  }, [activeEntry?.id]);

  const handleRunMistakeAnalysis = async (
    entry: ErrorBoxEntry,
    question: Question,
    overrideModel?: string,
  ) => {
    setAiLoading(true);
    setAiError(null);
    setAiRateLimitedModel(null);
    setAiPromptCopied(false);
    try {
      const result = await analyzeQuestionMistakeWithByok(
        {
          question,
          selectedOption: retryOption ?? entry.wrongAnswer,
          mistakeReason: entry.reason,
          studentNote: noteDraft || entry.note,
        },
        preferences.byokAi,
        undefined,
        overrideModel,
      );
      setAiAnalysis(result);
    } catch (err) {
      if (err instanceof ByokRateLimitError) {
        setAiRateLimitedModel(
          err.model ?? preferences.byokAi.model ?? 'openrouter/free',
        );
      }
      setAiError(
        err instanceof Error
          ? err.message
          : 'Soru analizi sırasında bir hata oluştu.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyAnalysisPrompt = async (rawPrompt: string) => {
    try {
      await navigator.clipboard.writeText(rawPrompt);
      setAiPromptCopied(true);
    } catch {
      setAiPromptCopied(false);
    }
  };

  useEffect(() => {
    setShowSolution(false);
    setRetryOption(null);
    setNoteDraft(activeEntry?.note ?? '');
    setNoteSavedMsg(false);
  }, [activeEntry?.id]);

  const masteredEntries = useMemo(
    () =>
      entries.filter(
        (e) => e.status === 'mastered' || e.status === 'resolved',
      ),
    [entries],
  );

  const handleRateEntry = async (entry: ErrorBoxEntry, rating: FSRSRating) => {
    playSfx(rating >= 3 ? 'correct-ding' : 'wrong-thud', preferences.audioMuted);
    await reviewEntry(entry.id, rating, {
      reason: entry.reason,
      note: noteDraft.trim() || undefined,
    });
    recordDailyActivity(1);
    setShowSolution(false);
    setRetryOption(null);
    setSelectedEntryId(null);
  };

  const handleReasonChange = async (
    entry: ErrorBoxEntry,
    reason: MistakeReason,
  ) => {
    await updateMeta(entry.id, { reason });
  };

  const handleSaveNote = async (entry: ErrorBoxEntry) => {
    await updateMeta(entry.id, { note: noteDraft.trim() });
    setNoteSavedMsg(true);
    window.setTimeout(() => setNoteSavedMsg(false), 2000);
  };

  const openTwinModal = (entry: ErrorBoxEntry) => {
    const match = findMatchingParametricTemplate(entry);
    if (!match) return;
    const { question, seed } = generateTwinForTemplate(
      match.template.id,
      match.seed,
    );
    setTwinModalState({
      open: true,
      templateId: match.template.id,
      seed,
      question,
      selected: null,
      checked: false,
    });
  };

  const regenerateTwinInModal = () => {
    if (!twinModalState.templateId) return;
    const { question, seed } = generateTwinForTemplate(
      twinModalState.templateId,
      twinModalState.seed,
    );
    setTwinModalState((prev) => ({
      ...prev,
      seed,
      question,
      selected: null,
      checked: false,
    }));
  };

  const handleExportMarkdown = useCallback(() => {
    const lines: string[] = [
      '# BozkırEdu Dershane — Yer İmlerim, Notlarım ve Hata Defterim',
      '',
      `Dışa aktarma tarihi: ${new Date().toLocaleDateString('tr-TR')}`,
      '',
      '## Yer İmli Konular',
      '',
    ];

    if (preferences.bookmarkedTopics.length === 0) {
      lines.push('_Henüz yer imi eklenmiş konu bulunmuyor._', '');
    } else {
      for (const topicId of preferences.bookmarkedTopics) {
        const info = topicLookup.get(topicId);
        const label = info
          ? `${info.grade}. Sınıf ${info.subjectName} — ${info.title}`
          : topicId;
        lines.push(`- **${label}** (\`${topicId}\`)`);
        const note = preferences.topicNotes[topicId];
        if (note && note.trim().length > 0) {
          lines.push(`  > ${note.trim().replace(/\n/g, '\n  > ')}`);
        }
      }
      lines.push('');
    }

    const noteEntries = Object.entries(preferences.topicNotes).filter(
      ([, v]) => v && v.trim().length > 0,
    );
    lines.push('## Konu Notlarım', '');
    if (noteEntries.length === 0) {
      lines.push('_Henüz kaydedilmiş konu notu bulunmuyor._', '');
    } else {
      for (const [topicId, note] of noteEntries) {
        const info = topicLookup.get(topicId);
        const heading = info
          ? `${info.grade}. Sınıf ${info.subjectName}: ${info.title}`
          : topicId;
        lines.push(`### ${heading}`, '', note.trim(), '');
      }
    }

    const errorNotes = entries.filter(
      (e) => e.note && e.note.trim().length > 0,
    );
    if (errorNotes.length > 0) {
      lines.push('## Hata Kutusu Notlarım', '');
      for (const e of errorNotes) {
        lines.push(
          `- **${e.grade}. Sınıf ${SUBJECT_LABELS[e.subjectId]} (${e.kazanimCode})**: ${e.note}`,
        );
      }
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `online-dershane-notlarim-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [
    preferences.bookmarkedTopics,
    preferences.topicNotes,
    topicLookup,
    entries,
  ]);

  const renderReviewCard = (entry: ErrorBoxEntry) => {
    const question = questionMap.get(entry.questionId) ?? null;
    const now = new Date();
    const previews = previewSchedule(entry.fsrs, now);
    const matchingTwin = findMatchingParametricTemplate(entry);

    return (
      <Card
        variant="elevated"
        padding="lg"
        header={
          <div className="cluster-between" style={{ width: '100%' }}>
            <div className="cluster-sm">
              <Badge tone="neutral">{entry.grade}. Sınıf</Badge>
              <Badge tone="neutral">{SUBJECT_LABELS[entry.subjectId]}</Badge>
              <Badge tone={DIFFICULTY_TONES[entry.difficulty]}>
                {DIFFICULTY_LABELS[entry.difficulty]}
              </Badge>
              <span className="ds-course-code">{entry.kazanimCode}</span>
              <Badge
                tone={
                  entry.status === 'mastered'
                    ? 'success'
                    : entry.status === 'resolved'
                      ? 'accent'
                      : 'warn'
                }
              >
                {entry.status === 'mastered'
                  ? 'Ustalaşıldı'
                  : entry.status === 'resolved'
                    ? 'Çözüldü'
                    : 'Aktif Tekrar'}
              </Badge>
            </div>
            <div className="cluster-sm">
              <span className="text-xs text-muted tabular-nums">
                Deneme: {entry.attempts} · {formatDueRelative(entry.fsrs.due)}
              </span>
              {selectedEntryId ? (
                <Button
                  size="sm"
                  variant="ghost"
                  leftIcon={<IconX size={15} />}
                  onClick={() => setSelectedEntryId(null)}
                >
                  Kapat
                </Button>
              ) : null}
            </div>
          </div>
        }
        footer={
          <div className="cluster-between" style={{ width: '100%' }}>
            <div className="cluster-sm">
              {matchingTwin ? (
                <Button
                  size="sm"
                  variant="soft"
                  leftIcon={<IconRotateCw size={15} />}
                  onClick={() => openTwinModal(entry)}
                >
                  İkiz Soru Çöz
                </Button>
              ) : null}
              {entry.status === 'active' ? (
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<IconCheck size={15} />}
                  onClick={() => void resolveEntry(entry.id, true)}
                >
                  Ustalaşıldı İşaretle
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<IconRefresh size={15} />}
                  onClick={() => void reopenEntry(entry.id)}
                >
                  Tekrar Kuyruğuna Al
                </Button>
              )}
            </div>
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<IconTrash size={15} />}
              onClick={() => {
                void deleteEntry(entry.id);
                setSelectedEntryId(null);
              }}
            >
              Kaydı Sil
            </Button>
          </div>
        }
      >
        <div className="stack">
          <div className="ds-callout ds-callout--warn">
            <IconAlertTriangle size={16} />
            <span className="text-sm">
              {entry.wrongAnswer
                ? `Önceki yanlış seçimin: ${entry.wrongAnswer} şıkkı.`
                : 'Bu soruyu daha önce boş bırakmıştın.'}{' '}
              Çözümü açmadan önce yeniden denemek istersen aşağıdan şık
              seçebilirsin.
            </span>
          </div>

          {question ? (
            <>
              {question.svgDiagram ? (
                <SvgStage
                  svg={question.svgDiagram}
                  title="Soru Diyagramı"
                  maxHeight={260}
                />
              ) : null}

              <p
                className="reading-surface"
                style={{ fontWeight: 'var(--weight-medium)' }}
              >
                {question.stem}
              </p>

              <div
                className="stack-xs"
                role="radiogroup"
                aria-label="Hata tekrar seçenekleri"
              >
                {question.options.map((opt) => {
                  const isCorrect = opt.key === question.correctKey;
                  const isRetrySelected = retryOption === opt.key;
                  const wasWrong = entry.wrongAnswer === opt.key;

                  let dataState: 'selected' | 'correct' | 'wrong' | undefined;
                  if (showSolution) {
                    if (isCorrect) dataState = 'correct';
                    else if (isRetrySelected || wasWrong) dataState = 'wrong';
                  } else if (isRetrySelected) {
                    dataState = 'selected';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={isRetrySelected}
                      disabled={showSolution}
                      data-state={dataState}
                      onClick={() => setRetryOption(opt.key)}
                      className="ds-option-btn"
                    >
                      <span className="ds-option-key" aria-hidden="true">
                        {opt.key}
                      </span>
                      <span style={{ flex: 1 }}>{opt.text}</span>
                      {showSolution && isCorrect ? (
                        <Badge tone="success" icon={<IconCheck size={13} />}>
                          Doğru
                        </Badge>
                      ) : null}
                      {wasWrong ? (
                        <Badge tone="danger">Önceki Yanlış</Badge>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="ds-callout">
              <IconInfo size={16} />
              <p className="text-sm">
                Soru metni yerel havuzda bulunamadı (ID:{' '}
                <code>{entry.questionId}</code>). Doğru cevap:{' '}
                <strong>{entry.correctKey}</strong>.
              </p>
            </div>
          )}

          {/* Mistake Reason Segmented Picker & Personal Note */}
          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Hata Nedeni</span>
              <div
                className="ds-segmented"
                role="group"
                aria-label="Hata nedeni seçimi"
                style={{ flexWrap: 'wrap' }}
              >
                {REASON_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={entry.reason === opt.value}
                    onClick={() => void handleReasonChange(entry, opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-field">
              <label htmlFor={`note-${entry.id}`} className="ds-label">
                Kısa Hata Notu
              </label>
              <div className="cluster-sm">
                <input
                  id={`note-${entry.id}`}
                  type="text"
                  className="ds-input"
                  style={{ flex: 1 }}
                  placeholder="Örn: İşaret hatası yaptım, eşitsizlik yönünü unutma"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                />
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={noteSavedMsg ? <IconCheck size={15} /> : undefined}
                  onClick={() => void handleSaveNote(entry)}
                >
                  {noteSavedMsg ? 'Kaydedildi' : 'Kaydet'}
                </Button>
              </div>
            </div>
          </div>

          {/* Solution Disclosure & FSRS Rating */}
          {!showSolution ? (
            <div className="cluster-sm">
              <Button variant="primary" onClick={() => setShowSolution(true)}>
                Çözümü Göster ve FSRS Puanla
              </Button>
            </div>
          ) : (
            <div className="stack">
              {question ? (
                <div className="stack-xs">
                  <strong className="text-sm">
                    Çözüm Adımları (Doğru Cevap: {question.correctKey})
                  </strong>
                  <div className="ds-ledger">
                    {question.solutionSteps.map((step, i) => (
                      <div key={i} className="ds-ledger-row">
                        <div
                          className="cluster-sm min-w-0"
                          style={{ alignItems: 'flex-start', flex: 1 }}
                        >
                          <span className="ds-course-code">{i + 1}</span>
                          <span className="reading-surface text-sm">{step}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Optional BYOK Distractor & Misconception Analysis */}
                  <div
                    className="ds-panel stack-xs"
                    style={{ marginBlockStart: 'var(--space-2)' }}
                  >
                    <div className="cluster-between">
                      <span className="ds-label">
                        Çeldirici &amp; Kavram Yanılgısı Analizi (İsteğe Bağlı BYOK)
                      </span>
                      <div className="cluster-sm">
                        <Button
                          size="sm"
                          variant="soft"
                          isLoading={aiLoading}
                          onClick={() =>
                            void handleRunMistakeAnalysis(entry, question)
                          }
                        >
                          {preferences.byokAi.provider === 'none'
                            ? 'Analiz İstemini Hazırla'
                            : 'Neden Yanlış Yaptım?'}
                        </Button>
                        {preferences.byokAi.provider === 'none' ? (
                          <Link
                            to="/ayarlar"
                            className="ds-btn ds-btn--ghost ds-btn--sm"
                          >
                            Ücretsiz OpenRouter Bağla
                          </Link>
                        ) : null}
                      </div>
                    </div>

                    {aiError ? (
                      <div
                        className="ds-callout ds-callout--danger stack-xs"
                        role="alert"
                      >
                        <p className="text-xs">{aiError}</p>
                        {aiRateLimitedModel &&
                        preferences.byokAi.provider === 'openrouter' ? (
                          <div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                const fallback =
                                  pickNextFreeFallbackModel(aiRateLimitedModel);
                                if (fallback) {
                                  void handleRunMistakeAnalysis(
                                    entry,
                                    question,
                                    fallback,
                                  );
                                }
                              }}
                            >
                              Başka :free Modelle Tekrar Dene
                            </Button>
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {aiAnalysis ? (
                      <div className="stack-xs">
                        <p className="text-sm">{aiAnalysis.whyWrong}</p>
                        {aiAnalysis.misconception ? (
                          <p className="text-xs text-muted">
                            <strong style={{ color: 'var(--text)' }}>
                              Kavram yanılgısı:
                            </strong>{' '}
                            {aiAnalysis.misconception}
                          </p>
                        ) : null}
                        {aiAnalysis.studyTip ? (
                          <p className="text-xs text-muted">
                            <strong style={{ color: 'var(--text)' }}>
                              Benzer soru ipucu:
                            </strong>{' '}
                            {aiAnalysis.studyTip}
                          </p>
                        ) : null}
                        <div className="cluster-between text-xs text-muted">
                          <span>
                            {aiAnalysis.model
                              ? `Model: ${aiAnalysis.model}`
                              : 'Yerel istem hazırlandı'}
                          </span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              void handleCopyAnalysisPrompt(aiAnalysis.rawPrompt)
                            }
                          >
                            {aiPromptCopied ? 'İstem Kopyalandı' : 'İstemi Kopyala'}
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="stack-xs">
                <span className="ds-label">
                  Bu soruyu şimdi ne kadar rahat çözdün? (FSRS Tekrar Planı)
                </span>
                <div className="grid-2">
                  {RATING_META.map((item) => (
                    <Button
                      key={item.rating}
                      variant={item.variant}
                      onClick={() => void handleRateEntry(entry, item.rating)}
                    >
                      <kbd className="ds-kbd">{item.keyCap}</kbd>
                      <span>{item.label}</span>
                      <span className="text-xs tabular-nums">
                        (
                        {formatNextInterval(
                          previews[item.rating],
                          now.getTime(),
                        )}
                        )
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    );
  };

  const renderEntryLedger = (list: ErrorBoxEntry[], emptyTitle: string) => {
    if (list.length === 0) {
      return (
        <EmptyState
          title={emptyTitle}
          description="Soru Bankası veya Deneme Sınavında yanlış ya da boş bıraktığın sorular otomatik olarak burada toplanır."
          action={
            <Link to="/soru-bankasi" className="ds-btn ds-btn--primary">
              Soru Bankasına Git
            </Link>
          }
        />
      );
    }

    return (
      <section className="ds-panel stack-xs">
        <div className="ds-ledger">
          {list.map((entry) => {
            const q = questionMap.get(entry.questionId);
            const matchingTwin = findMatchingParametricTemplate(entry);
            return (
              <div key={entry.id} className="ds-ledger-row cv-auto-sm">
                <div className="stack-xs min-w-0" style={{ flex: 1 }}>
                  <div className="cluster-sm">
                    <Badge tone="neutral">{entry.grade}. Sınıf</Badge>
                    <Badge tone="neutral">
                      {SUBJECT_LABELS[entry.subjectId]}
                    </Badge>
                    <Badge tone={DIFFICULTY_TONES[entry.difficulty]}>
                      {DIFFICULTY_LABELS[entry.difficulty]}
                    </Badge>
                    <span className="ds-course-code">{entry.kazanimCode}</span>
                    {entry.reason ? (
                      <Badge tone="warn">{REASON_LABELS[entry.reason]}</Badge>
                    ) : null}
                  </div>
                  <p className="text-sm">
                    {q
                      ? q.stem.length > 140
                        ? `${q.stem.slice(0, 140)}…`
                        : q.stem
                      : `Soru #${entry.questionId}`}
                  </p>
                  <span className="text-xs text-muted tabular-nums">
                    {entry.status === 'active'
                      ? `Sıradaki tekrar: ${formatDueRelative(entry.fsrs.due)}`
                      : entry.status === 'mastered'
                        ? 'Ustalaşıldı'
                        : 'Çözüldü'}{' '}
                    · {entry.attempts} deneme
                    {entry.note ? ` · Not: ${entry.note}` : ''}
                  </span>
                </div>

                <div className="cluster-sm">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => setSelectedEntryId(entry.id)}
                  >
                    Tekrar Et
                  </Button>
                  {matchingTwin ? (
                    <Button
                      size="sm"
                      variant="soft"
                      leftIcon={<IconRotateCw size={14} />}
                      onClick={() => openTwinModal(entry)}
                    >
                      İkiz Çöz
                    </Button>
                  ) : null}
                  {entry.status === 'active' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<IconCheck size={14} />}
                      onClick={() => void resolveEntry(entry.id, true)}
                    >
                      Ustalaştım
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<IconRefresh size={14} />}
                      onClick={() => void reopenEntry(entry.id)}
                    >
                      Yeniden Aç
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const allNoteTopicIds = useMemo(() => {
    const set = new Set<string>(preferences.bookmarkedTopics);
    for (const [k, v] of Object.entries(preferences.topicNotes)) {
      if (v && v.trim().length > 0) set.add(k);
    }
    return Array.from(set);
  }, [preferences.bookmarkedTopics, preferences.topicNotes]);

  const tabItems: TabItem[] = [
    {
      id: 'due',
      label: 'Tekrarı Gelenler',
      badge: dueQueue.length,
      content: isLoading ? (
        <div className="ds-panel">
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              Hata kutusu yükleniyor...
            </span>
          </div>
        </div>
      ) : activeEntry && activeTab === 'due' ? (
        <div className="stack">
          {renderReviewCard(activeEntry)}
          {dueQueue.length > 1 ? (
            <section className="ds-panel stack-sm">
              <strong className="text-sm">
                Bekleyen Diğer Tekrarlar ({dueQueue.length - 1})
              </strong>
              <div className="cluster-sm">
                {dueQueue
                  .filter((e) => e.id !== activeEntry.id)
                  .slice(0, 12)
                  .map((e) => (
                    <Button
                      key={e.id}
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedEntryId(e.id)}
                    >
                      {e.kazanimCode} · {SUBJECT_LABELS[e.subjectId]}
                    </Button>
                  ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : (
        <EmptyState
          title="Bugün tekrarı gelen hatan yok"
          description="Tüm aktif hataların planlanan tarihlerine ertelendi veya ustalaşıldı. Yeni sorular çözerek eksiklerini yakalayabilirsin."
          action={
            <Link to="/soru-bankasi" className="ds-btn ds-btn--primary">
              Soru Çözmeye Devam Et
            </Link>
          }
        />
      ),
    },
    {
      id: 'all',
      label: 'Tüm Hatalar',
      badge: entries.length,
      content: (
        <div className="stack">
          {selectedEntryId && activeEntry ? renderReviewCard(activeEntry) : null}
          {renderEntryLedger(entries, 'Hata kutunda henüz kayıt yok')}
        </div>
      ),
    },
    {
      id: 'mastered',
      label: 'Ustalaşılanlar',
      badge: masteredEntries.length,
      content: (
        <div className="stack">
          {selectedEntryId && activeEntry ? renderReviewCard(activeEntry) : null}
          {renderEntryLedger(
            masteredEntries,
            'Henüz ustalaşılan hata kaydı bulunmuyor',
          )}
        </div>
      ),
    },
    {
      id: 'notes',
      label: 'Yer İmli & Notlarım',
      badge: allNoteTopicIds.length,
      content: (
        <section className="ds-panel stack">
          <div className="cluster-between">
            <p className="text-sm text-muted">
              Konu sayfalarında eklediğin yer imleri ve çalışma notların burada
              toplanır. Tek tıkla Markdown (.md) olarak dışa aktarabilirsin.
            </p>
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<IconDownload size={15} />}
              onClick={handleExportMarkdown}
            >
              Notları .md Dışa Aktar
            </Button>
          </div>

          {allNoteTopicIds.length === 0 ? (
            <EmptyState
              compact
              title="Henüz yer imli konu veya çalışma notun yok"
              description="Bir dersin konu anlatım sayfasında yer imi eklediğinde veya kendi notunu yazdığında burada listelenir."
              action={
                <Link
                  to={`/sinif/${preferences.selectedGrade}`}
                  className="ds-btn ds-btn--primary"
                >
                  {preferences.selectedGrade}. Sınıf Derslerine Git
                </Link>
              }
            />
          ) : (
            <div className="ds-ledger">
              {allNoteTopicIds.map((topicId) => {
                const info = topicLookup.get(topicId);
                const isBookmarked =
                  preferences.bookmarkedTopics.includes(topicId);
                const noteVal = preferences.topicNotes[topicId] ?? '';

                return (
                  <div
                    key={topicId}
                    className="ds-ledger-row"
                    style={{ flexDirection: 'column', alignItems: 'stretch' }}
                  >
                    <div className="cluster-between">
                      <div className="cluster-sm">
                        {info ? (
                          <>
                            <Badge tone="neutral">{info.grade}. Sınıf</Badge>
                            <Badge tone="accent">{info.subjectName}</Badge>
                            <strong>{info.title}</strong>
                          </>
                        ) : (
                          <strong>{topicId}</strong>
                        )}
                      </div>
                      <div className="cluster-sm">
                        {info ? (
                          <Link
                            to={`/konu/${info.grade}/${subjectIdToSlug(info.subjectId)}/${info.topicId}`}
                            className="ds-btn ds-btn--soft ds-btn--sm"
                          >
                            <span>Konuya Git</span>
                            <IconArrowRight size={14} />
                          </Link>
                        ) : null}
                        <Button
                          size="sm"
                          variant="ghost"
                          leftIcon={<IconBookmark size={14} />}
                          onClick={() => toggleTopicBookmark(topicId)}
                        >
                          {isBookmarked ? 'Yer İmini Kaldır' : 'Yer İmine Ekle'}
                        </Button>
                      </div>
                    </div>

                    <div className="ds-field">
                      <label
                        htmlFor={`topic-note-${topicId}`}
                        className="sr-only"
                      >
                        Konu Notu
                      </label>
                      <textarea
                        id={`topic-note-${topicId}`}
                        className="ds-textarea"
                        rows={3}
                        placeholder="Bu konuyla ilgili önemli formülleri veya püf noktalarını buraya yaz..."
                        value={noteVal}
                        onChange={(e) => setTopicNote(topicId, e.target.value)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ),
    },
  ];

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Yanlış ve boş bıraktığın soruları hata nedenine göre etiketle, FSRS
            aralıklı tekrar algoritmasıyla tam unutacağın gün tekrar çöz ve ikiz
            sorularla açığını kalıcı kapat.
          </p>
        </div>
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<IconDownload size={15} />}
          onClick={handleExportMarkdown}
        >
          Defteri .md Dışa Aktar
        </Button>
      </header>

      {/* Summary KPI Strip */}
      <section className="ds-stat-strip" aria-label="Hata kutusu özeti">
        <div className="ds-stat-item">
          <span className="ds-stat-label">Toplam Hata</span>
          <span className="ds-stat-value tabular-nums">{stats.total}</span>
          <span className="ds-stat-delta tabular-nums">
            {stats.active} aktif takip
          </span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Tekrarı Gelen</span>
          <span className="ds-stat-value tabular-nums">{stats.dueCount}</span>
          <span className="ds-stat-delta">FSRS öncelikli kuyruk</span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Ustalaşılan</span>
          <span className="ds-stat-value tabular-nums">
            {stats.mastered + stats.resolved}
          </span>
          <span className="ds-stat-delta tabular-nums">
            {stats.mastered} tam ustalık · {stats.resolved} çözüldü
          </span>
        </div>
      </section>

      <Tabs
        items={tabItems}
        value={activeTab}
        onChange={(next) => {
          setActiveTab(next);
          if (next === 'due') setSelectedEntryId(null);
        }}
        ariaLabel="Hata kutusu sekmeleri"
      />

      {/* Parametric Twin Practice Modal with ds-option-btn */}
      <Modal
        open={twinModalState.open}
        onClose={() => setTwinModalState((prev) => ({ ...prev, open: false }))}
        title="Parametrik İkiz Soru Pratiği"
        description="Aynı kazanımdan yeni sayılarla üretilmiş ikiz soruyu çözerek hatayı kalıcı olarak gider."
        size="lg"
        footer={
          <>
            <Button
              variant="secondary"
              leftIcon={<IconRotateCw size={15} />}
              onClick={regenerateTwinInModal}
            >
              Yeni İkiz Üret
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                setTwinModalState((prev) => ({ ...prev, open: false }))
              }
            >
              Tamam
            </Button>
          </>
        }
      >
        {twinModalState.question ? (
          <div className="stack">
            <div className="cluster-sm">
              <span className="ds-course-code">
                {twinModalState.question.kazanimCode}
              </span>
              <Badge tone="accent">Parametrik İkiz</Badge>
            </div>

            {twinModalState.question.svgDiagram ? (
              <SvgStage
                svg={twinModalState.question.svgDiagram}
                maxHeight={220}
              />
            ) : null}

            <p
              className="reading-surface"
              style={{ fontWeight: 'var(--weight-medium)' }}
            >
              {twinModalState.question.stem}
            </p>

            <div className="stack-xs">
              {twinModalState.question.options.map((opt) => {
                const isSelected = twinModalState.selected === opt.key;
                const isCorrect =
                  opt.key === twinModalState.question?.correctKey;

                let dataState: 'selected' | 'correct' | 'wrong' | undefined;
                if (twinModalState.checked) {
                  if (isCorrect) dataState = 'correct';
                  else if (isSelected) dataState = 'wrong';
                } else if (isSelected) {
                  dataState = 'selected';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={twinModalState.checked}
                    data-state={dataState}
                    onClick={() =>
                      setTwinModalState((prev) => ({
                        ...prev,
                        selected: opt.key,
                      }))
                    }
                    className="ds-option-btn"
                  >
                    <span className="ds-option-key" aria-hidden="true">
                      {opt.key}
                    </span>
                    <span style={{ flex: 1 }}>{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {!twinModalState.checked ? (
              <div>
                <Button
                  variant="primary"
                  leftIcon={<IconCheck size={16} />}
                  disabled={!twinModalState.selected}
                  onClick={() => {
                    const correct =
                      twinModalState.selected ===
                      twinModalState.question?.correctKey;
                    playSfx(
                      correct ? 'correct-ding' : 'wrong-thud',
                      preferences.audioMuted,
                    );
                    recordDailyActivity(1);
                    setTwinModalState((prev) => ({ ...prev, checked: true }));
                  }}
                >
                  Kontrol Et
                </Button>
              </div>
            ) : (
              <div className="stack-sm">
                <div
                  className={
                    twinModalState.selected ===
                    twinModalState.question.correctKey
                      ? 'ds-callout ds-callout--success'
                      : 'ds-callout ds-callout--danger'
                  }
                >
                  {twinModalState.selected ===
                  twinModalState.question.correctKey ? (
                    <IconCheck size={16} />
                  ) : (
                    <IconX size={16} />
                  )}
                  <span>
                    {twinModalState.selected ===
                    twinModalState.question.correctKey
                      ? 'Harika! İkiz soruyu doğru çözdün.'
                      : `Doğru cevap: ${twinModalState.question.correctKey}. Çözüm adımlarını inceleyip yeni bir ikiz daha deneyebilirsin.`}
                  </span>
                </div>
                <div className="ds-ledger">
                  {twinModalState.question.solutionSteps.map((s, idx) => (
                    <div key={idx} className="ds-ledger-row">
                      <div
                        className="cluster-sm"
                        style={{ alignItems: 'flex-start' }}
                      >
                        <span className="ds-course-code">{idx + 1}</span>
                        <span className="text-sm">{s}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </Modal>
    </article>
  );
}

export default ErrorBoxPage;
