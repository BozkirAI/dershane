import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  Badge,
  Button,
  EmptyState,
  IconAlertTriangle,
  IconCheck,
  IconDownload,
  IconFlag,
  IconPenTool,
  IconUpload,
  IconUsers,
  Modal,
  Tabs,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  acceptQAAnswer,
  addQAAnswer,
  createCommunityQuestionDraft,
  createQAItem,
  exportDraftAsGitHubPR,
  exportQAPack,
  flagCommunityDraft,
  getAllQAItems,
  importQAPack,
  searchQAItems,
  upvoteCommunityDraft,
  validateCommunityQuestion,
  voteQAAnswer,
  voteQAItem,
  type GitHubPrExport,
} from '../engines/communityLocal';
import { useStorage } from '../hooks';
import { usePageSeo } from '../seo';
import { GRADE_SUBJECT_IDS, SUBJECT_LABELS } from '../seo/meta';
import { getAllItems } from '../storage';
import type {
  CommunityQuestionDraft,
  DifficultyTier,
  Grade,
  LocalQAItem,
  OptionKey,
  Question,
  SubjectCurriculum,
  SubjectId,
} from '../types';

const OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D', 'E'] as const;

const DIFFICULTY_LABELS: Record<DifficultyTier, string> = {
  kazanim: 'Kazanım',
  standart: 'Standart',
  yeni_nesil: 'Yeni Nesil',
  derece: 'Derece',
};

function downloadTextFile(filename: string, content: string, mime: string) {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function CommunityPage() {
  const meta = usePageSeo('/topluluk');
  const { preferences } = useStorage();

  const defaultAuthor =
    preferences.profile.mode === 'named' && preferences.profile.firstName
      ? preferences.profile.firstName
      : 'ogrenci';

  const [activeTab, setActiveTab] = useState<'studio' | 'qa'>('studio');

  // Studio state
  const [drafts, setDrafts] = useState<CommunityQuestionDraft[]>([]);
  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjects, setSubjects] = useState<SubjectCurriculum[]>([]);
  const [subjectId, setSubjectId] = useState<SubjectId>('matematik');
  const [unitId, setUnitId] = useState('');
  const [topicId, setTopicId] = useState('');
  const [kazanimCode, setKazanimCode] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyTier>('standart');
  const [authorHandle, setAuthorHandle] = useState(defaultAuthor);
  const [stem, setStem] = useState('');
  const [optionTexts, setOptionTexts] = useState<Record<OptionKey, string>>({
    A: '',
    B: '',
    C: '',
    D: '',
    E: '',
  });
  const [correctKey, setCorrectKey] = useState<OptionKey>('A');
  const [solutionText, setSolutionText] = useState('');
  const [hint, setHint] = useState('');
  const [studioNotice, setStudioNotice] = useState<string | null>(null);

  const [prExportModal, setPrExportModal] = useState<{
    draft: CommunityQuestionDraft;
    data: GitHubPrExport;
  } | null>(null);
  const [copiedPrType, setCopiedPrType] = useState<'md' | 'json' | null>(null);

  // Q&A Board state
  const [qaItems, setQaItems] = useState<LocalQAItem[]>([]);
  const [qaQuery, setQaQuery] = useState('');
  const [qaGradeFilter, setQaGradeFilter] = useState<'all' | Grade>('all');
  const [qaSubjectFilter, setQaSubjectFilter] = useState<'all' | SubjectId>(
    'all',
  );
  const [qaSolvedFilter, setQaSolvedFilter] = useState<
    'all' | 'solved' | 'open'
  >('all');

  const [newQaGrade, setNewQaGrade] = useState<Grade>(preferences.selectedGrade);
  const [newQaSubject, setNewQaSubject] = useState<SubjectId>('matematik');
  const [newQaTitle, setNewQaTitle] = useState('');
  const [newQaBody, setNewQaBody] = useState('');
  const [newQaTags, setNewQaTags] = useState('');
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [qaStatusMsg, setQaStatusMsg] = useState<string | null>(null);
  const qaImportInputRef = useRef<HTMLInputElement | null>(null);

  const refreshDrafts = async () => {
    const loaded = await getAllItems('userQuestions');
    setDrafts(
      [...loaded].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    );
  };

  const refreshQA = async () => {
    const loaded = await getAllQAItems();
    setQaItems(
      [...loaded].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    );
  };

  useEffect(() => {
    void refreshDrafts();
    void refreshQA();
  }, []);

  useEffect(() => {
    let cancelled = false;
    void loadGradeCurriculum(grade).then((loaded) => {
      if (cancelled) return;
      setSubjects(loaded);
      const validSub = loaded.find((s) => s.id === subjectId) ?? loaded[0];
      if (validSub) {
        setSubjectId(validSub.id);
        const firstUnit = validSub.units[0];
        const firstTopic = firstUnit?.topics[0];
        setUnitId(firstUnit?.id ?? `${validSub.id}-${grade}-u1`);
        setTopicId(firstTopic?.id ?? `${validSub.id}-${grade}-t1`);
        if (!kazanimCode) {
          setKazanimCode(
            `${validSub.id.slice(0, 3).toUpperCase()}.${grade}.1.1`,
          );
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [grade]);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.id === subjectId),
    [subjects, subjectId],
  );

  const activeUnit = useMemo(
    () => activeSubject?.units.find((u) => u.id === unitId),
    [activeSubject, unitId],
  );

  const handleSubjectChange = (nextSubId: SubjectId) => {
    setSubjectId(nextSubId);
    const sub = subjects.find((s) => s.id === nextSubId);
    const firstUnit = sub?.units[0];
    const firstTopic = firstUnit?.topics[0];
    setUnitId(firstUnit?.id ?? `${nextSubId}-${grade}-u1`);
    setTopicId(firstTopic?.id ?? `${nextSubId}-${grade}-t1`);
  };

  const handleUnitChange = (nextUnitId: string) => {
    setUnitId(nextUnitId);
    const unit = activeSubject?.units.find((u) => u.id === nextUnitId);
    setTopicId(unit?.topics[0]?.id ?? '');
  };

  const candidateQuestion = useMemo<Question>(() => {
    const steps = solutionText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    return {
      id: `comm_${grade}_${subjectId}_${Date.now()}`,
      grade,
      curriculumVersion: grade === 11 ? 'eski_ayt' : 'maarif_2024',
      subjectId,
      unitId: unitId.trim(),
      topicId: topicId.trim(),
      kazanimCode: kazanimCode.trim(),
      difficulty,
      stem: stem.trim(),
      options: OPTION_KEYS.map((key) => ({
        key,
        text: optionTexts[key].trim(),
      })),
      correctKey,
      solutionSteps: steps,
      hint: hint.trim() || undefined,
      source: 'community',
    };
  }, [
    grade,
    subjectId,
    unitId,
    topicId,
    kazanimCode,
    difficulty,
    stem,
    optionTexts,
    correctKey,
    solutionText,
    hint,
  ]);

  const validation = useMemo(
    () => validateCommunityQuestion(candidateQuestion),
    [candidateQuestion],
  );

  const handleSaveDraft = async (event: FormEvent) => {
    event.preventDefault();
    setStudioNotice(null);
    const saved = await createCommunityQuestionDraft(
      candidateQuestion,
      authorHandle,
    );
    await refreshDrafts();
    setStem('');
    setOptionTexts({ A: '', B: '', C: '', D: '', E: '' });
    setSolutionText('');
    setHint('');
    setStudioNotice(
      saved.status === 'validated'
        ? 'Soru doğrulandı ve yerel IndexedDB soru stüdyosuna kaydedildi.'
        : 'Soru taslak olarak kaydedildi. Eksik alanları tamamladıktan sonra GitHub PR çıktısı alabilirsiniz.',
    );
  };

  const handleOpenPrExport = (draft: CommunityQuestionDraft) => {
    setCopiedPrType(null);
    setPrExportModal({
      draft,
      data: exportDraftAsGitHubPR(draft),
    });
  };

  const filteredQA = useMemo(() => {
    return searchQAItems(qaItems, qaQuery, {
      grade: qaGradeFilter === 'all' ? undefined : qaGradeFilter,
      subjectId: qaSubjectFilter === 'all' ? undefined : qaSubjectFilter,
      solved:
        qaSolvedFilter === 'all' ? undefined : qaSolvedFilter === 'solved',
    });
  }, [qaItems, qaQuery, qaGradeFilter, qaSubjectFilter, qaSolvedFilter]);

  const handleCreateQA = async (event: FormEvent) => {
    event.preventDefault();
    if (!newQaTitle.trim() || !newQaBody.trim()) return;
    const tags = newQaTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    await createQAItem({
      grade: newQaGrade,
      subjectId: newQaSubject,
      title: newQaTitle,
      body: newQaBody,
      authorHandle,
      tags,
    });
    setNewQaTitle('');
    setNewQaBody('');
    setNewQaTags('');
    setQaStatusMsg('Soru yerel Soru-Cevap panosuna eklendi.');
    await refreshQA();
  };

  const handleAddAnswer = async (itemId: string) => {
    const body = (answerDrafts[itemId] ?? '').trim();
    if (!body) return;
    await addQAAnswer(itemId, body, authorHandle);
    setAnswerDrafts((prev) => ({ ...prev, [itemId]: '' }));
    await refreshQA();
  };

  const handleExportQAPack = () => {
    const json = exportQAPack(qaItems);
    const today = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `online-dershane-soru-cevap-${today}.json`,
      json,
      'application/json;charset=utf-8',
    );
    setQaStatusMsg(
      `${qaItems.length} soru-cevap kaydı JSON paketi olarak indirildi.`,
    );
  };

  const handleImportQAPack = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = await importQAPack(text);
      if (result.errors.length > 0) {
        setQaStatusMsg(`İçe aktarma hatası: ${result.errors.join(' ')}`);
      } else {
        setQaStatusMsg(
          `${result.imported} soru-cevap kaydı başarıyla içe aktarıldı.`,
        );
        await refreshQA();
      }
    } finally {
      event.target.value = '';
    }
  };

  // -------------------------------------------------------------------------
  // Tab 1: Open Question Studio
  // -------------------------------------------------------------------------
  const studioPanel = (
    <div className="stack-lg ds-panel-enter">
      <section className="ds-panel stack">
        <div className="stack-xs">
          <div className="cluster-sm">
            <IconPenTool size={18} />
            <h2 className="ds-card-title">
              Özgün Soru Oluşturucu (Markdown / LaTeX)
            </h2>
          </div>
          <p className="ds-card-subtitle">
            Anadolu ve Fen Lisesi 9–11. sınıf müfredatına uygun özgün sorular
            yazın, doğrulayın ve GitHub PR olarak dışa aktarın.
          </p>
        </div>

        <form className="stack" onSubmit={(e) => void handleSaveDraft(e)}>
          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Sınıf</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Soru sınıf seviyesi"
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
              <span className="ds-label">Zorluk Kademesi</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Zorluk kademesi"
              >
                {(Object.keys(DIFFICULTY_LABELS) as DifficultyTier[]).map(
                  (tier) => (
                    <button
                      key={tier}
                      type="button"
                      className="ds-segmented-btn"
                      aria-pressed={difficulty === tier}
                      onClick={() => setDifficulty(tier)}
                    >
                      {DIFFICULTY_LABELS[tier]}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="grid-3">
            <div className="ds-field">
              <label htmlFor="studio-subject" className="ds-label">
                Ders
              </label>
              <select
                id="studio-subject"
                className="ds-select"
                value={subjectId}
                onChange={(e) =>
                  handleSubjectChange(e.target.value as SubjectId)
                }
              >
                {GRADE_SUBJECT_IDS[grade].map((subId) => (
                  <option key={subId} value={subId}>
                    {SUBJECT_LABELS[subId]}
                  </option>
                ))}
              </select>
            </div>

            <div className="ds-field">
              <label htmlFor="studio-unit" className="ds-label">
                Ünite
              </label>
              {activeSubject && activeSubject.units.length > 0 ? (
                <select
                  id="studio-unit"
                  className="ds-select"
                  value={unitId}
                  onChange={(e) => handleUnitChange(e.target.value)}
                >
                  {activeSubject.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      Ünite {u.order}: {u.title}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="studio-unit"
                  className="ds-input"
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                />
              )}
            </div>

            <div className="ds-field">
              <label htmlFor="studio-topic" className="ds-label">
                Konu
              </label>
              {activeUnit && activeUnit.topics.length > 0 ? (
                <select
                  id="studio-topic"
                  className="ds-select"
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                >
                  {activeUnit.topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="studio-topic"
                  className="ds-input"
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                />
              )}
            </div>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <label htmlFor="studio-kazanim" className="ds-label">
                MEB Kazanım Kodu
              </label>
              <input
                id="studio-kazanim"
                type="text"
                className="ds-input"
                placeholder="Örn: MAT.11.1.1"
                value={kazanimCode}
                onChange={(e) => setKazanimCode(e.target.value)}
              />
            </div>

            <div className="ds-field">
              <label htmlFor="studio-author" className="ds-label">
                Katkıda Bulunan Takma Adı
              </label>
              <input
                id="studio-author"
                type="text"
                className="ds-input"
                value={authorHandle}
                onChange={(e) => setAuthorHandle(e.target.value)}
              />
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="studio-stem" className="ds-label">
              Soru Kökü (LaTeX için $x^2 + 1$ biçimini kullanabilirsiniz)
            </label>
            <textarea
              id="studio-stem"
              className="ds-textarea"
              placeholder="Soru metnini buraya yazın (en az 10 karakter)..."
              value={stem}
              onChange={(e) => setStem(e.target.value)}
            />
          </div>

          <div className="grid-2">
            {OPTION_KEYS.map((key) => (
              <div key={key} className="ds-field">
                <label htmlFor={`studio-opt-${key}`} className="ds-label">
                  {key} Seçeneği
                </label>
                <input
                  id={`studio-opt-${key}`}
                  type="text"
                  className="ds-input"
                  placeholder={`${key} şıkkı metni`}
                  value={optionTexts[key]}
                  onChange={(e) =>
                    setOptionTexts((prev) => ({
                      ...prev,
                      [key]: e.target.value,
                    }))
                  }
                />
              </div>
            ))}

            <div className="ds-field">
              <span className="ds-label">Doğru Cevap Şıkkı</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Doğru cevap şıkkı"
              >
                {OPTION_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={correctKey === key}
                    onClick={() => setCorrectKey(key)}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="studio-solution" className="ds-label">
              Adım Adım Çözüm (Her satır bir çözüm adımı olur)
            </label>
            <textarea
              id="studio-solution"
              className="ds-textarea"
              placeholder={
                '1. Adım: Verilenleri yazalım...\n2. Adım: Denklemi çözelim...'
              }
              value={solutionText}
              onChange={(e) => setSolutionText(e.target.value)}
            />
          </div>

          <div className="ds-field">
            <label htmlFor="studio-hint" className="ds-label">
              İpucu (İsteğe bağlı)
            </label>
            <input
              id="studio-hint"
              type="text"
              className="ds-input"
              placeholder="Öğrenciye yol gösteren kısa ipucu"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
            />
          </div>

          <div
            className={
              validation.valid
                ? 'ds-callout ds-callout--success'
                : 'ds-callout ds-callout--warn'
            }
            role="status"
            aria-live="polite"
          >
            {validation.valid ? (
              <IconCheck size={18} />
            ) : (
              <IconAlertTriangle size={18} />
            )}
            <div className="stack-xs">
              <strong>
                {validation.valid
                  ? 'Soru şeması ve LaTeX ayraçları doğrulandı.'
                  : `Doğrulama bekliyor (${validation.errors.length} eksik alan)`}
              </strong>
              {validation.errors.length > 0 ? (
                <ul className="text-xs">
                  {validation.errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              ) : null}
              {validation.warnings.length > 0 ? (
                <p className="text-xs">{validation.warnings.join(' ')}</p>
              ) : null}
            </div>
          </div>

          {studioNotice ? (
            <div className="ds-callout ds-callout--success" role="status">
              <IconCheck size={18} />
              <span>{studioNotice}</span>
            </div>
          ) : null}

          <div>
            <Button
              type="submit"
              variant="primary"
              disabled={!validation.valid}
              leftIcon={<IconCheck size={16} />}
            >
              Soruyu Yerel Stüdyoya Kaydet
            </Button>
          </div>
        </form>
      </section>

      {/* Saved Local Questions Ledger */}
      <section
        aria-labelledby="yerel-sorular-baslik"
        className="ds-panel stack-sm"
      >
        <div className="cluster-between">
          <h2 id="yerel-sorular-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Yerel Soru Taslakların
          </h2>
          <span className="ds-course-code tabular-nums">
            {drafts.length} kayıt
          </span>
        </div>

        {drafts.length === 0 ? (
          <EmptyState
            compact
            icon={<IconPenTool size={22} />}
            title="Henüz yerel soru oluşturmadınız"
            description="Yukarıdaki formu doldurarak kendi özgün sorularınızı IndexedDB'ye kaydedebilir ve GitHub Pull Request çıktısı alabilirsiniz."
          />
        ) : (
          <div className="ds-ledger">
            {drafts.map((draft) => {
              const q = draft.question;
              return (
                <article
                  key={draft.id}
                  className="stack-sm cv-auto"
                  style={{
                    paddingBlock: 'var(--space-4)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div className="cluster-between">
                    <div className="cluster-sm">
                      <span className="ds-course-code">{q.kazanimCode}</span>
                      <strong>
                        {q.grade}. Sınıf {SUBJECT_LABELS[q.subjectId]}
                      </strong>
                      <span className="text-xs text-muted">
                        @{draft.authorHandle} · {formatDate(draft.createdAt)}
                      </span>
                    </div>
                    <div className="cluster-sm">
                      <Badge
                        tone={
                          draft.status === 'validated' ? 'success' : 'warn'
                        }
                        icon={
                          draft.status === 'validated' ? (
                            <IconCheck size={12} />
                          ) : undefined
                        }
                      >
                        {draft.status === 'validated' ? 'Doğrulandı' : 'Taslak'}
                      </Badge>
                      <Badge tone="neutral">
                        {DIFFICULTY_LABELS[q.difficulty]}
                      </Badge>
                    </div>
                  </div>

                  <p className="reading-surface">{q.stem}</p>

                  <div className="cluster-sm text-sm">
                    {q.options.map((o) => (
                      <Badge
                        key={o.key}
                        tone={o.key === q.correctKey ? 'success' : 'neutral'}
                      >
                        {o.key}) {o.text}
                      </Badge>
                    ))}
                  </div>

                  <div className="cluster-between">
                    <div className="cluster-sm">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          void upvoteCommunityDraft(draft.id).then(
                            refreshDrafts,
                          )
                        }
                      >
                        Beğen ({draft.upvotes})
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<IconFlag size={14} />}
                        onClick={() =>
                          void flagCommunityDraft(draft.id).then(refreshDrafts)
                        }
                      >
                        Bildir ({draft.flags})
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      variant="soft"
                      leftIcon={<IconDownload size={14} />}
                      onClick={() => handleOpenPrExport(draft)}
                    >
                      GitHub PR (JSON/MD) Dışa Aktar
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );

  // -------------------------------------------------------------------------
  // Tab 2: Local Q&A Board
  // -------------------------------------------------------------------------
  const qaPanel = (
    <div className="stack-lg ds-panel-enter">
      {/* Export/Import Bar */}
      <div className="ds-panel">
        <div className="cluster-between">
          <div className="stack-xs">
            <strong>Yerel Soru-Cevap Paketleri</strong>
            <span className="text-xs text-muted">
              Sınıf arkadaşlarınızla .json Soru-Cevap paketi paylaşın veya içe
              aktarın.
            </span>
          </div>
          <div className="cluster-sm">
            <Button
              size="sm"
              variant="outline"
              disabled={qaItems.length === 0}
              leftIcon={<IconDownload size={15} />}
              onClick={handleExportQAPack}
            >
              .json Dışa Aktar
            </Button>
            <Button
              size="sm"
              variant="soft"
              leftIcon={<IconUpload size={15} />}
              onClick={() => qaImportInputRef.current?.click()}
            >
              .json İçe Aktar
            </Button>
            <input
              ref={qaImportInputRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              aria-label="Soru-Cevap JSON paketi içe aktar"
              onChange={(e) => void handleImportQAPack(e)}
            />
          </div>
        </div>
      </div>

      {qaStatusMsg ? (
        <div className="ds-callout ds-callout--success" role="status">
          <IconCheck size={18} />
          <span>{qaStatusMsg}</span>
        </div>
      ) : null}

      {/* Ask New Question Form */}
      <section className="ds-panel stack">
        <div className="stack-xs">
          <h2 className="ds-card-title">Yeni Soru Sor</h2>
          <p className="ds-card-subtitle">
            Takıldığınız konu veya soru çözümünü yerel panoya ekleyin.
          </p>
        </div>

        <form className="stack-sm" onSubmit={(e) => void handleCreateQA(e)}>
          <div className="grid-3">
            <div className="ds-field">
              <span className="ds-label">Sınıf</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Soru-Cevap sınıf seçimi"
              >
                {([9, 10, 11] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={newQaGrade === g}
                    onClick={() => setNewQaGrade(g)}
                  >
                    {g}. Sınıf
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-field">
              <label htmlFor="qa-new-subject" className="ds-label">
                Ders
              </label>
              <select
                id="qa-new-subject"
                className="ds-select"
                value={newQaSubject}
                onChange={(e) =>
                  setNewQaSubject(e.target.value as SubjectId)
                }
              >
                {GRADE_SUBJECT_IDS[newQaGrade].map((subId) => (
                  <option key={subId} value={subId}>
                    {SUBJECT_LABELS[subId]}
                  </option>
                ))}
              </select>
            </div>

            <div className="ds-field">
              <label htmlFor="qa-new-tags" className="ds-label">
                Etiketler (virgülle)
              </label>
              <input
                id="qa-new-tags"
                type="text"
                className="ds-input"
                placeholder="trigonometri, birim-çember"
                value={newQaTags}
                onChange={(e) => setNewQaTags(e.target.value)}
              />
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="qa-new-title" className="ds-label">
              Soru Başlığı
            </label>
            <input
              id="qa-new-title"
              type="text"
              className="ds-input"
              required
              placeholder="Örn: Eğik atışta maksimum yükseklik formülü nasıl türetilir?"
              value={newQaTitle}
              onChange={(e) => setNewQaTitle(e.target.value)}
            />
          </div>

          <div className="ds-field">
            <label htmlFor="qa-new-body" className="ds-label">
              Açıklama ve Denediğiniz Adımlar
            </label>
            <textarea
              id="qa-new-body"
              className="ds-textarea"
              required
              placeholder="Takıldığınız noktayı ayrıntılı yazın..."
              value={newQaBody}
              onChange={(e) => setNewQaBody(e.target.value)}
            />
          </div>

          <div>
            <Button type="submit" variant="primary">
              Soruyu Yayınla
            </Button>
          </div>
        </form>
      </section>

      {/* Search & Filter Q&A */}
      <div className="ds-panel stack-sm">
        <div className="grid-2">
          <div className="ds-field">
            <label htmlFor="qa-search" className="ds-label">
              Panoda Ara
            </label>
            <input
              id="qa-search"
              type="search"
              className="ds-input"
              placeholder="Başlık, içerik veya etiket..."
              value={qaQuery}
              onChange={(e) => setQaQuery(e.target.value)}
            />
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <label htmlFor="qa-filter-grade" className="ds-label">
                Sınıf
              </label>
              <select
                id="qa-filter-grade"
                className="ds-select"
                value={String(qaGradeFilter)}
                onChange={(e) =>
                  setQaGradeFilter(
                    e.target.value === 'all'
                      ? 'all'
                      : (Number(e.target.value) as Grade),
                  )
                }
              >
                <option value="all">Tüm Sınıflar</option>
                <option value="9">9. Sınıf</option>
                <option value="10">10. Sınıf</option>
                <option value="11">11. Sınıf</option>
              </select>
            </div>
            <div className="ds-field">
              <label htmlFor="qa-filter-subject" className="ds-label">
                Ders
              </label>
              <select
                id="qa-filter-subject"
                className="ds-select"
                value={qaSubjectFilter}
                onChange={(e) =>
                  setQaSubjectFilter(e.target.value as 'all' | SubjectId)
                }
              >
                <option value="all">Tüm Dersler</option>
                {(Object.keys(SUBJECT_LABELS) as SubjectId[]).map((subId) => (
                  <option key={subId} value={subId}>
                    {SUBJECT_LABELS[subId]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="cluster-between">
          <div
            className="ds-segmented"
            role="group"
            aria-label="Çözüm durumu filtresi"
          >
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'solved', label: 'Çözüldü' },
                { id: 'open', label: 'Cevap Bekliyor' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="ds-segmented-btn"
                aria-pressed={qaSolvedFilter === opt.id}
                onClick={() => setQaSolvedFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="ds-course-code tabular-nums">
            {filteredQA.length} başlık
          </span>
        </div>
      </div>

      {/* Q&A Threads */}
      {filteredQA.length === 0 ? (
        <EmptyState
          compact
          icon={<IconUsers size={22} />}
          title="Listelenecek soru-cevap başlığı yok"
          description="Yukarıdaki formdan yeni bir soru ekleyebilir veya sınıf arkadaşlarınızdan aldığınız .json Soru-Cevap paketini içe aktarabilirsiniz."
        />
      ) : (
        <div className="stack">
          {filteredQA.map((item) => (
            <article key={item.id} className="ds-panel stack cv-auto">
              <div className="cluster-between">
                <div className="stack-xs">
                  <h3 style={{ fontSize: 'var(--text-lg)' }}>{item.title}</h3>
                  <span className="text-xs text-muted">
                    @{item.authorHandle} · {formatDate(item.createdAt)}
                  </span>
                </div>
                <div className="cluster-sm">
                  <Badge
                    tone={item.solved ? 'success' : 'warn'}
                    dot
                    icon={item.solved ? <IconCheck size={12} /> : undefined}
                  >
                    {item.solved ? 'Çözüldü' : 'Açık'}
                  </Badge>
                  <span className="ds-course-code">{item.grade}. Sınıf</span>
                  <Badge tone="accent">{SUBJECT_LABELS[item.subjectId]}</Badge>
                </div>
              </div>

              <p className="reading-surface">{item.body}</p>

              <div className="cluster-between">
                <div className="cluster-sm">
                  {item.tags.map((tag) => (
                    <span key={tag} className="ds-course-code">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="cluster-sm">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      void voteQAItem(item.id, 1).then(refreshQA)
                    }
                  >
                    ▲ {item.votes}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      void voteQAItem(item.id, -1).then(refreshQA)
                    }
                  >
                    ▼
                  </Button>
                </div>
              </div>

              {/* Answers Ledger */}
              <div className="stack-sm">
                <span className="ds-label">
                  Yanıtlar ({item.answers.length})
                </span>
                {item.answers.length > 0 ? (
                  <div className="ds-ledger">
                    {item.answers.map((ans) => (
                      <div
                        key={ans.id}
                        className="stack-xs"
                        style={{
                          padding: 'var(--space-3)',
                          borderBottom: '1px solid var(--border)',
                          backgroundColor: ans.isAccepted
                            ? 'var(--success-soft)'
                            : undefined,
                          borderRadius: ans.isAccepted
                            ? 'var(--radius-control)'
                            : undefined,
                        }}
                      >
                        <div className="cluster-between">
                          <span className="text-xs text-muted">
                            @{ans.authorHandle} · {formatDate(ans.createdAt)}
                          </span>
                          <div className="cluster-sm">
                            {ans.isAccepted ? (
                              <Badge
                                tone="success"
                                dot
                                icon={<IconCheck size={12} />}
                              >
                                Kabul Edilen Çözüm
                              </Badge>
                            ) : (
                              <Button
                                size="sm"
                                variant="ghost"
                                leftIcon={<IconCheck size={14} />}
                                onClick={() =>
                                  void acceptQAAnswer(item.id, ans.id).then(
                                    refreshQA,
                                  )
                                }
                              >
                                Çözüm Olarak İşaretle
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                void voteQAAnswer(item.id, ans.id, 1).then(
                                  refreshQA,
                                )
                              }
                            >
                              ▲ {ans.votes}
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm">{ans.body}</p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Add Answer Row */}
                <div className="cluster-sm" style={{ alignItems: 'flex-end' }}>
                  <div className="ds-field" style={{ flex: '1 1 16rem' }}>
                    <label htmlFor={`qa-reply-${item.id}`} className="sr-only">
                      Yanıt ekle
                    </label>
                    <input
                      id={`qa-reply-${item.id}`}
                      type="text"
                      className="ds-input"
                      placeholder="Çözüm veya açıklama yanıtı yazın..."
                      value={answerDrafts[item.id] ?? ''}
                      onChange={(e) =>
                        setAnswerDrafts((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => void handleAddAnswer(item.id)}
                  >
                    Yanıtla
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <article className="stack-lg">
      <header className="stack-xs">
        <div className="cluster-between">
          <h1>{meta.h1}</h1>
          <Badge tone="neutral" icon={<IconUsers size={13} />}>
            Yerel İlkeli Topluluk
          </Badge>
        </div>
        <p className="text-muted prose">
          Kendi özgün sorularınızı hazırlayıp açık kaynak müfredata GitHub PR
          olarak katkı sunun veya yerel soru-cevap panosunda çözüm paylaşımları
          oluşturup arkadaşlarınızla JSON paketleriyle aktarın.
        </p>
      </header>

      <Tabs
        ariaLabel="Topluluk araçları sekmeleri"
        value={activeTab}
        onChange={(id) => setActiveTab(id as 'studio' | 'qa')}
        items={[
          {
            id: 'studio',
            label: 'Açık Soru Stüdyosu',
            badge: drafts.length,
            icon: <IconPenTool size={15} />,
            content: studioPanel,
          },
          {
            id: 'qa',
            label: 'Yerel Soru-Cevap Panosu',
            badge: qaItems.length,
            icon: <IconUsers size={15} />,
            content: qaPanel,
          },
        ]}
      />

      {/* GitHub PR Export Modal */}
      <Modal
        open={Boolean(prExportModal)}
        onClose={() => setPrExportModal(null)}
        title="GitHub Pull Request Dışa Aktarımı"
        description={
          prExportModal
            ? `Önerilen hedef dosya: ${prExportModal.data.suggestedPath}`
            : undefined
        }
        size="lg"
        footer={
          prExportModal ? (
            <>
              <Button
                variant="outline"
                leftIcon={<IconDownload size={15} />}
                onClick={() => {
                  downloadTextFile(
                    `${prExportModal.draft.question.id}.json`,
                    prExportModal.data.json,
                    'application/json;charset=utf-8',
                  );
                }}
              >
                JSON İndir
              </Button>
              <Button
                variant="outline"
                leftIcon={<IconDownload size={15} />}
                onClick={() => {
                  downloadTextFile(
                    `${prExportModal.draft.question.id}-pr.md`,
                    prExportModal.data.markdown,
                    'text/markdown;charset=utf-8',
                  );
                }}
              >
                Markdown İndir
              </Button>
              <Button variant="primary" onClick={() => setPrExportModal(null)}>
                Kapat
              </Button>
            </>
          ) : null
        }
      >
        {prExportModal ? (
          <div className="stack">
            <div className="stack-xs">
              <div className="cluster-between">
                <span className="ds-label">PR Açıklaması (Markdown)</span>
                <Button
                  size="sm"
                  variant="soft"
                  leftIcon={
                    copiedPrType === 'md' ? <IconCheck size={14} /> : undefined
                  }
                  onClick={() =>
                    void copyText(prExportModal.data.markdown).then((ok) => {
                      if (ok) setCopiedPrType('md');
                    })
                  }
                >
                  {copiedPrType === 'md'
                    ? 'Markdown Kopyalandı'
                    : 'Markdown Kopyala'}
                </Button>
              </div>
              <pre>
                <code>{prExportModal.data.markdown}</code>
              </pre>
            </div>

            <div className="stack-xs">
              <div className="cluster-between">
                <span className="ds-label">Soru Kaydı (JSON)</span>
                <Button
                  size="sm"
                  variant="soft"
                  leftIcon={
                    copiedPrType === 'json' ? (
                      <IconCheck size={14} />
                    ) : undefined
                  }
                  onClick={() =>
                    void copyText(prExportModal.data.json).then((ok) => {
                      if (ok) setCopiedPrType('json');
                    })
                  }
                >
                  {copiedPrType === 'json' ? 'JSON Kopyalandı' : 'JSON Kopyala'}
                </Button>
              </div>
              <pre>
                <code>{prExportModal.data.json}</code>
              </pre>
            </div>
          </div>
        ) : null}
      </Modal>
    </article>
  );
}

export default CommunityPage;
