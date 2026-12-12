import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconBookOpen,
  IconBookmark,
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconDownload,
  IconFileText,
  IconFlask,
  IconLayers,
  IconPenTool,
  SvgStage,
} from '../components/ui';
import { getSvgDiagramById } from '../assets/svg';
import { loadTopicById } from '../data/curriculum/loader';
import { useStorage } from '../hooks';
import {
  buildBreadcrumbSchema,
  parseGradeParam,
  slugToSubjectId,
  SUBJECT_LABELS,
  subjectIdToSlug,
  usePageSeo,
} from '../seo';
import { getSimulationById, simulations } from '../simulations';
import type {
  ReadingScale,
  SimulationDefinition,
  SubjectCurriculum,
  TopicContent,
  UnitContent,
} from '../types';

type ReadingMode = 'flow' | 'step';

const SVG_DIAGRAM_ALIASES: Record<string, string> = {
  'g10-trig-right-triangle': 'geom-right-triangle',
  'g10-analytic-line': 'geom-coordinate-line',
};

const SIMULATION_ID_ALIASES: Record<string, string> = {
  'kinematics-1d': 'projectile-motion',
  'ohms-law-circuit': 'ohm-circuit-lab',
  'wave-superposition': 'wave-optics-lab',
  'ideal-gas-lab': 'ideal-gas-piston',
};

function resolveSvgDiagram(svgDiagramId?: string): string | undefined {
  if (!svgDiagramId) return undefined;
  return (
    getSvgDiagramById(svgDiagramId) ??
    (SVG_DIAGRAM_ALIASES[svgDiagramId]
      ? getSvgDiagramById(SVG_DIAGRAM_ALIASES[svgDiagramId])
      : undefined)
  );
}

function resolveTopicSimulations(
  topic: TopicContent,
  subjectId: SubjectCurriculum['id'],
): SimulationDefinition[] {
  const found = new Map<string, SimulationDefinition>();

  for (const rawId of topic.simulationIds ?? []) {
    const direct =
      getSimulationById(rawId) ??
      (SIMULATION_ID_ALIASES[rawId]
        ? getSimulationById(SIMULATION_ID_ALIASES[rawId])
        : undefined);
    if (direct) {
      found.set(direct.id, direct);
    }
  }

  for (const sim of simulations) {
    if (sim.topicIds.includes(topic.id)) {
      found.set(sim.id, sim);
    }
  }

  if (found.size === 0 && (topic.simulationIds?.length ?? 0) > 0) {
    for (const sim of simulations) {
      if (sim.subjectId === subjectId) {
        found.set(sim.id, sim);
      }
    }
  }

  return Array.from(found.values());
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

interface LoadedTopicState {
  subject: SubjectCurriculum;
  unit: UnitContent;
  topic: TopicContent;
}

export function TopicPage() {
  const {
    grade: rawGrade,
    subjectId: rawSubject,
    topicId: rawTopicId,
  } = useParams();
  const grade = parseGradeParam(rawGrade) ?? 9;
  const subjectId = slugToSubjectId(rawSubject) ?? 'matematik';
  const topicId = rawTopicId ?? '';
  const subjectLabel = SUBJECT_LABELS[subjectId];
  const slug = subjectIdToSlug(subjectId);
  const currentPath = `/konu/${grade}/${slug}/${topicId}`;

  const {
    preferences,
    setReadingScale,
    toggleTopicUnderstood,
    toggleTopicBookmark,
    setTopicNote,
    recordDailyActivity,
    updatePreferences,
  } = useStorage();

  const [loaded, setLoaded] = useState<LoadedTopicState | null>(null);
  const [loading, setLoading] = useState(true);
  const [readingMode, setReadingMode] = useState<ReadingMode>('flow');
  const [stepIndex, setStepIndex] = useState(0);
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedHint, setNoteSavedHint] = useState(false);

  const recordedVisitRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setStepIndex(0);
    setOpenSolutions({});

    void loadTopicById(grade, subjectId, topicId)
      .then((result) => {
        if (!cancelled) {
          setLoaded(result ?? null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoaded(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [grade, subjectId, topicId]);

  useEffect(() => {
    if (!loaded) return;
    setNoteDraft(preferences.topicNotes[loaded.topic.id] ?? '');
    setNoteSavedHint(false);
  }, [loaded?.topic.id]);

  useEffect(() => {
    if (!loaded) return;
    if (recordedVisitRef.current !== loaded.topic.id) {
      recordedVisitRef.current = loaded.topic.id;
      recordDailyActivity(1);
    }
    if (preferences.lastVisitedPath !== currentPath) {
      updatePreferences({ lastVisitedPath: currentPath });
    }
  }, [loaded?.topic.id, currentPath]);

  const breadcrumbSchema = useMemo(
    () =>
      buildBreadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: `${grade}. Sınıf`, path: `/sinif/${grade}` },
        { name: loaded?.subject.name ?? subjectLabel, path: `/ders/${grade}/${slug}` },
        { name: loaded?.topic.title ?? topicId, path: currentPath },
      ]),
    [grade, slug, subjectLabel, loaded, topicId, currentPath],
  );

  const meta = usePageSeo(
    currentPath,
    {
      grade,
      subjectId,
      topicId,
      topicTitle: loaded?.topic.title ?? topicId,
    },
    breadcrumbSchema,
  );

  const isUnderstood = loaded
    ? preferences.understoodTopics.includes(loaded.topic.id)
    : false;
  const isBookmarked = loaded
    ? preferences.bookmarkedTopics.includes(loaded.topic.id)
    : false;

  const paragraphs = useMemo(
    () => (loaded ? splitParagraphs(loaded.topic.konuAnlatimi) : []),
    [loaded],
  );

  const svgMarkup = useMemo(
    () => (loaded ? resolveSvgDiagram(loaded.topic.svgDiagramId) : undefined),
    [loaded],
  );

  const linkedSimulations = useMemo(
    () => (loaded ? resolveTopicSimulations(loaded.topic, loaded.subject.id) : []),
    [loaded],
  );

  const topicStats = useMemo(() => {
    if (!loaded) return { questionCount: 0, flashcardCount: 0, openEndedCount: 0 };
    const tid = loaded.topic.id;
    return {
      questionCount: loaded.subject.questions.filter((q) => q.topicId === tid).length,
      flashcardCount: loaded.subject.flashcards.filter((c) => c.topicId === tid).length,
      openEndedCount: loaded.subject.openEndedQuestions.filter((q) => q.topicId === tid)
        .length,
    };
  }, [loaded]);

  const adjacentTopics = useMemo(() => {
    if (!loaded) return { prev: null, next: null };
    const flat = loaded.subject.units.flatMap((u) => u.topics);
    const idx = flat.findIndex((t) => t.id === loaded.topic.id);
    return {
      prev: idx > 0 ? flat[idx - 1] : null,
      next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null,
    };
  }, [loaded]);

  interface StudyStep {
    id: string;
    label: string;
    kind: 'summary' | 'paragraph' | 'diagram' | 'concepts' | 'examples';
    paragraphIndex?: number;
  }

  const steps = useMemo<StudyStep[]>(() => {
    if (!loaded) return [];
    const list: StudyStep[] = [
      { id: 'ozet', label: 'Özet ve Kazanımlar', kind: 'summary' },
    ];
    paragraphs.forEach((_, idx) => {
      list.push({
        id: `p-${idx}`,
        label: `Anlatım ${idx + 1}`,
        kind: 'paragraph',
        paragraphIndex: idx,
      });
    });
    if (svgMarkup) {
      list.push({ id: 'sema', label: 'Konu Şeması', kind: 'diagram' });
    }
    if (loaded.topic.anahtarKavramlar.length > 0) {
      list.push({ id: 'kavramlar', label: 'Anahtar Kavramlar', kind: 'concepts' });
    }
    if ((loaded.topic.ornekler?.length ?? 0) > 0) {
      list.push({ id: 'ornekler', label: 'Çözümlü Örnekler', kind: 'examples' });
    }
    return list;
  }, [loaded, paragraphs, svgMarkup]);

  const safeStepIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));

  useEffect(() => {
    if (readingMode !== 'step' || steps.length <= 1) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingMode, steps.length]);

  const handleNoteChange = (nextText: string) => {
    setNoteDraft(nextText);
    if (loaded) {
      setTopicNote(loaded.topic.id, nextText);
      setNoteSavedHint(true);
    }
  };

  const handleExportMarkdown = useCallback(() => {
    if (!loaded) return;
    const { subject, unit, topic } = loaded;
    const lines: string[] = [
      `# ${topic.title}`,
      '',
      `- **Sınıf:** ${grade}. Sınıf`,
      `- **Ders:** ${subject.name}`,
      `- **Ünite:** ${unit.title}`,
      '',
      '## Konu Özeti',
      topic.ozet,
      '',
      '## Kazanımlar',
      ...topic.kazanimlar.map((k) => `- ${k}`),
      '',
      '## Konu Anlatımı',
      topic.konuAnlatimi,
      '',
    ];

    if (topic.anahtarKavramlar.length > 0) {
      lines.push('## Anahtar Kavramlar');
      for (const concept of topic.anahtarKavramlar) {
        lines.push(`- **${concept.term}:** ${concept.definition}`);
      }
      lines.push('');
    }

    if (topic.ornekler && topic.ornekler.length > 0) {
      lines.push('## Çözümlü Örnekler');
      topic.ornekler.forEach((ex, idx) => {
        lines.push(`### Örnek ${idx + 1}`);
        lines.push(`**Soru:** ${ex.soru}`);
        lines.push(`**Çözüm:** ${ex.cozum}`);
        lines.push('');
      });
    }

    if (noteDraft.trim()) {
      lines.push('## Kişisel Notlarım');
      lines.push(noteDraft.trim());
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${topic.id}-not.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [loaded, grade, noteDraft]);

  const scaleOptions: ReadonlyArray<{
    value: ReadingScale;
    label: string;
    aria: string;
  }> = [
    { value: 'sm', label: 'A-', aria: 'Küçük okuma boyutu' },
    { value: 'md', label: 'A', aria: 'Normal okuma boyutu' },
    { value: 'lg', label: 'A+', aria: 'Büyük okuma boyutu' },
  ];

  const renderSummaryBlock = (topic: TopicContent) => (
    <div className="stack">
      <div className="ds-callout">
        <div className="stack-xs">
          <span className="ds-label">Konu Özeti</span>
          <p className="reading-surface">{topic.ozet}</p>
        </div>
      </div>

      {topic.kazanimlar.length > 0 ? (
        <section className="stack-xs" aria-labelledby="topic-kazanimlar-heading">
          <h2 id="topic-kazanimlar-heading" style={{ fontSize: 'var(--text-lg)' }}>
            Kazanımlar
          </h2>
          <ul className="stack-xs text-sm text-muted">
            {topic.kazanimlar.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );

  const renderConceptsBlock = (topic: TopicContent) => (
    <section
      className="stack-sm"
      aria-labelledby="topic-concepts-heading"
      style={{
        paddingBlockStart: 'var(--space-5)',
        borderBlockStart: '1px solid var(--border)',
      }}
    >
      <div className="cluster-between">
        <h2 id="topic-concepts-heading" style={{ fontSize: 'var(--text-xl)' }}>
          Anahtar Kavramlar
        </h2>
        <Badge tone="neutral">
          <span className="tabular-nums">{topic.anahtarKavramlar.length} kavram</span>
        </Badge>
      </div>
      <div className="ds-ledger">
        {topic.anahtarKavramlar.map((concept) => (
          <div
            key={concept.term}
            className="ds-ledger-row"
            style={{ alignItems: 'baseline', flexWrap: 'wrap' }}
          >
            <strong
              style={{
                minWidth: '11rem',
                fontSize: 'var(--text-sm)',
                color: 'var(--text)',
              }}
            >
              {concept.term}
            </strong>
            <p className="text-sm text-muted" style={{ flex: '1 1 18rem' }}>
              {concept.definition}
            </p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderExamplesBlock = (topic: TopicContent) => {
    const examples = topic.ornekler ?? [];
    if (examples.length === 0) return null;
    const allOpen = examples.every((_, idx) => Boolean(openSolutions[idx]));

    return (
      <section
        className="stack-sm"
        aria-labelledby="topic-examples-heading"
        style={{
          paddingBlockStart: 'var(--space-5)',
          borderBlockStart: '1px solid var(--border)',
        }}
      >
        <div className="cluster-between">
          <h2 id="topic-examples-heading" style={{ fontSize: 'var(--text-xl)' }}>
            Çözümlü Örnekler
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const next: Record<number, boolean> = {};
              examples.forEach((_, idx) => {
                next[idx] = !allOpen;
              });
              setOpenSolutions(next);
            }}
          >
            {allOpen ? 'Tüm Çözümleri Gizle' : 'Tüm Çözümleri Göster'}
          </Button>
        </div>

        <div className="ds-ledger">
          {examples.map((ex, idx) => {
            const isShown = Boolean(openSolutions[idx]);
            return (
              <div
                key={idx}
                className="stack-sm"
                style={{
                  paddingBlock: 'var(--space-4)',
                  borderBlockEnd: '1px solid var(--border)',
                }}
              >
                <div className="cluster-between">
                  <Badge tone="accent">Örnek {idx + 1}</Badge>
                  <Button
                    variant="secondary"
                    size="sm"
                    aria-expanded={isShown}
                    rightIcon={
                      isShown ? (
                        <IconChevronDown size={14} />
                      ) : (
                        <IconChevronRight size={14} />
                      )
                    }
                    onClick={() =>
                      setOpenSolutions((prev) => ({
                        ...prev,
                        [idx]: !prev[idx],
                      }))
                    }
                  >
                    {isShown ? 'Çözümü Gizle' : 'Çözümü Göster'}
                  </Button>
                </div>
                <p className="reading-surface" style={{ fontWeight: 500 }}>
                  {ex.soru}
                </p>
                {isShown ? (
                  <div className="ds-callout ds-callout--success">
                    <div className="stack-xs">
                      <strong className="text-sm">Çözüm Adımları</strong>
                      <p className="reading-surface" style={{ color: 'var(--text)' }}>
                        {ex.cozum}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <article className="stack-lg ds-panel-enter">
      {/* Breadcrumb */}
      <nav aria-label="Konum yolu" className="cluster-sm text-sm text-muted">
        <Link to="/">Ana Sayfa</Link>
        <IconChevronRight size={14} />
        <Link to={`/sinif/${grade}`}>{grade}. Sınıf</Link>
        <IconChevronRight size={14} />
        <Link to={`/ders/${grade}/${slug}`}>{loaded?.subject.name ?? subjectLabel}</Link>
        <IconChevronRight size={14} />
        <span aria-current="page">{loaded?.topic.title ?? topicId}</span>
      </nav>

      {loading ? (
        <div className="ds-panel">
          <div className="cluster-sm" role="status" aria-live="polite">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">Konu içeriği yükleniyor...</span>
          </div>
        </div>
      ) : !loaded ? (
        <div className="stack">
          <h1 className="sr-only">{meta.h1}</h1>
          <EmptyState
            title="Konu bulunamadı"
            description="İstediğiniz konu kaydı bu derste yer almıyor veya bağlantısı değişmiş olabilir."
            action={
              <Link to={`/ders/${grade}/${slug}`} className="ds-btn ds-btn--primary">
                Ders Sayfasına Dön
              </Link>
            }
          />
        </div>
      ) : (
        <>
          {/* Elevated Topic Header & Reading Studio Toolbar */}
          <header className="ds-panel stack">
            <div className="stack-xs min-w-0">
              <div className="cluster-sm">
                <span className="ds-course-code">
                  {String(grade).padStart(2, '0')}·Ü{loaded.unit.order}
                </span>
                <Badge tone="neutral">{loaded.unit.title}</Badge>
                {isUnderstood ? (
                  <Badge tone="success" icon={<IconCheck size={12} />}>
                    Anlaşıldı
                  </Badge>
                ) : null}
                {isBookmarked ? (
                  <Badge tone="warn" icon={<IconBookmark size={12} />}>
                    Yer İmli
                  </Badge>
                ) : null}
              </div>
              <h1>{loaded.topic.title}</h1>
            </div>

            {/* Reading Toolbar */}
            <div
              className="cluster-between no-print"
              role="toolbar"
              aria-label="Konu çalışma araç çubuğu"
              style={{
                paddingBlockStart: 'var(--space-3)',
                borderBlockStart: '1px solid var(--border)',
              }}
            >
              <div className="cluster-sm">
                {/* Reading scale A- / A / A+ segmented */}
                <div className="ds-segmented" role="group" aria-label="Yazı boyutu">
                  {scaleOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className="ds-segmented-btn"
                      aria-pressed={preferences.readingScale === opt.value}
                      aria-label={opt.aria}
                      onClick={() => setReadingScale(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Flow vs Step-by-Step segmented */}
                <div className="ds-segmented" role="group" aria-label="Okuma modu">
                  <button
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={readingMode === 'flow'}
                    onClick={() => setReadingMode('flow')}
                  >
                    <IconBookOpen size={14} />
                    <span>Akış</span>
                  </button>
                  <button
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={readingMode === 'step'}
                    onClick={() => {
                      setReadingMode('step');
                      setStepIndex(0);
                    }}
                  >
                    <IconLayers size={14} />
                    <span>Adım Adım</span>
                  </button>
                </div>
              </div>

              <div className="cluster-sm">
                <Button
                  variant={isUnderstood ? 'primary' : 'secondary'}
                  size="sm"
                  leftIcon={<IconCheck size={15} />}
                  aria-pressed={isUnderstood}
                  onClick={() => toggleTopicUnderstood(loaded.topic.id)}
                >
                  {isUnderstood ? 'Anladım' : 'Anladım İşaretle'}
                </Button>
                <Button
                  variant={isBookmarked ? 'soft' : 'secondary'}
                  size="sm"
                  leftIcon={<IconBookmark size={15} />}
                  aria-pressed={isBookmarked}
                  onClick={() => toggleTopicBookmark(loaded.topic.id)}
                >
                  {isBookmarked ? 'Yer İmli' : 'Yer İmi'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<IconDownload size={15} />}
                  onClick={handleExportMarkdown}
                >
                  Notu .md İndir
                </Button>
              </div>
            </div>
          </header>

          {/* Main Editorial Reading Split Layout */}
          <div className="split-layout">
            <div className="stack-lg min-w-0">
              {readingMode === 'flow' ? (
                <div className="ds-panel stack-lg">
                  {renderSummaryBlock(loaded.topic)}

                  {/* Full Narrative */}
                  <section
                    className="stack-sm"
                    aria-labelledby="topic-narrative-heading"
                    style={{
                      paddingBlockStart: 'var(--space-5)',
                      borderBlockStart: '1px solid var(--border)',
                    }}
                  >
                    <h2 id="topic-narrative-heading" style={{ fontSize: 'var(--text-xl)' }}>
                      Konu Anlatımı
                    </h2>
                    <div className="prose">
                      {paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </section>

                  {/* Inline SVG Diagram */}
                  {svgMarkup ? (
                    <SvgStage
                      svg={svgMarkup}
                      title="Konu Şeması"
                      description={`${loaded.topic.title} için görsel model`}
                    />
                  ) : null}

                  {/* Key Concepts */}
                  {loaded.topic.anahtarKavramlar.length > 0
                    ? renderConceptsBlock(loaded.topic)
                    : null}

                  {/* Worked Examples */}
                  {renderExamplesBlock(loaded.topic)}
                </div>
              ) : (
                /* Step-by-step Mode */
                <div className="ds-panel stack">
                  <div className="cluster-between">
                    <div className="cluster-sm">
                      <Badge tone="accent" size="md">
                        <span className="tabular-nums">
                          Adım {safeStepIndex + 1} / {steps.length}
                        </span>
                      </Badge>
                      <span className="ds-label">{steps[safeStepIndex]?.label}</span>
                    </div>
                    <span className="cluster-sm text-xs text-muted">
                      <span>Klavye</span>
                      <kbd className="ds-kbd">←</kbd>
                      <kbd className="ds-kbd">→</kbd>
                    </span>
                  </div>

                  {/* Step Indicator Bar */}
                  <div className="ds-segment-bar" aria-hidden="true">
                    {steps.map((s, idx) => (
                      <span
                        key={s.id}
                        className={
                          idx < safeStepIndex
                            ? 'ds-segment-item is-done'
                            : idx === safeStepIndex
                              ? 'ds-segment-item is-progress'
                              : 'ds-segment-item'
                        }
                      />
                    ))}
                  </div>

                  {/* Active Step Body */}
                  <div style={{ minHeight: '13rem', paddingBlock: 'var(--space-2)' }}>
                    {(() => {
                      const activeStep = steps[safeStepIndex];
                      if (!activeStep) return null;
                      if (activeStep.kind === 'summary') {
                        return renderSummaryBlock(loaded.topic);
                      }
                      if (activeStep.kind === 'paragraph') {
                        const text = paragraphs[activeStep.paragraphIndex ?? 0] ?? '';
                        return (
                          <div className="prose">
                            <p>{text}</p>
                          </div>
                        );
                      }
                      if (activeStep.kind === 'diagram' && svgMarkup) {
                        return (
                          <SvgStage
                            svg={svgMarkup}
                            title="Konu Şeması"
                            description={`${loaded.topic.title} için görsel model`}
                          />
                        );
                      }
                      if (activeStep.kind === 'concepts') {
                        return renderConceptsBlock(loaded.topic);
                      }
                      if (activeStep.kind === 'examples') {
                        return renderExamplesBlock(loaded.topic);
                      }
                      return null;
                    })()}
                  </div>

                  {/* Step Controls */}
                  <div
                    className="cluster-between"
                    style={{
                      paddingBlockStart: 'var(--space-3)',
                      borderBlockStart: '1px solid var(--border)',
                    }}
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<IconArrowLeft size={14} />}
                      disabled={safeStepIndex <= 0}
                      onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    >
                      Önceki
                    </Button>
                    <div className="ds-unit-pills">
                      {steps.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          className={
                            idx === safeStepIndex ? 'ds-unit-pill is-active' : 'ds-unit-pill'
                          }
                          aria-label={`Adım ${idx + 1}: ${s.label}`}
                          onClick={() => setStepIndex(idx)}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      rightIcon={<IconArrowRight size={14} />}
                      disabled={safeStepIndex >= steps.length - 1}
                      onClick={() =>
                        setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))
                      }
                    >
                      Sonraki
                    </Button>
                  </div>
                </div>
              )}

              {/* Previous / Next Topic Navigation */}
              <div className="cluster-between no-print">
                {adjacentTopics.prev ? (
                  <Link
                    to={`/konu/${grade}/${slug}/${adjacentTopics.prev.id}`}
                    className="ds-btn ds-btn--secondary"
                  >
                    <IconArrowLeft size={15} />
                    <span>{adjacentTopics.prev.title}</span>
                  </Link>
                ) : (
                  <Link to={`/ders/${grade}/${slug}`} className="ds-btn ds-btn--ghost">
                    <IconArrowLeft size={15} />
                    <span>Ders Ünitelerine Dön</span>
                  </Link>
                )}

                {adjacentTopics.next ? (
                  <Link
                    to={`/konu/${grade}/${slug}/${adjacentTopics.next.id}`}
                    className="ds-btn ds-btn--primary"
                  >
                    <span>{adjacentTopics.next.title}</span>
                    <IconArrowRight size={15} />
                  </Link>
                ) : null}
              </div>
            </div>

            {/* Right Sidebar: Practice CTAs, Linked Simulations & Personal Notes */}
            <aside className="stack min-w-0">
              {/* Practice CTAs */}
              <Card
                variant="elevated"
                padding="md"
                title="Pekiştir ve Sına"
                subtitle="Bu konuyu soru ve kartlarla hemen kalıcılaştır."
                className="no-print"
              >
                <div className="stack-xs">
                  <Link
                    to={`/soru-bankasi?grade=${grade}&subject=${subjectId}&topic=${loaded.topic.id}`}
                    className="ds-btn ds-btn--primary ds-btn--full"
                  >
                    <IconFileText size={15} />
                    <span>
                      Konu Sorularını Çöz
                      {topicStats.questionCount > 0 ? ` (${topicStats.questionCount})` : ''}
                    </span>
                  </Link>
                  <Link
                    to={`/flashkartlar?grade=${grade}&subject=${subjectId}&topic=${loaded.topic.id}`}
                    className="ds-btn ds-btn--secondary ds-btn--full"
                  >
                    <IconLayers size={15} />
                    <span>
                      Bilgi Kartlarını Tekrar Et
                      {topicStats.flashcardCount > 0 ? ` (${topicStats.flashcardCount})` : ''}
                    </span>
                  </Link>
                  <Link
                    to={`/yazili?grade=${grade}&subject=${subjectId}`}
                    className="ds-btn ds-btn--soft ds-btn--full"
                  >
                    <IconPenTool size={15} />
                    <span>
                      Açık Uçlu Yazılı Pratiği
                      {topicStats.openEndedCount > 0 ? ` (${topicStats.openEndedCount})` : ''}
                    </span>
                  </Link>
                </div>
              </Card>

              {/* Linked Simulations */}
              {linkedSimulations.length > 0 ? (
                <Card
                  variant="elevated"
                  padding="md"
                  title="İlgili Simülasyonlar"
                  subtitle="Parametreleri değiştirerek kavramı canlı dene."
                  className="no-print"
                >
                  <div className="ds-ledger">
                    {linkedSimulations.map((sim) => (
                      <Link
                        key={sim.id}
                        to={`/simulasyonlar?sim=${encodeURIComponent(sim.id)}`}
                        className="ds-ledger-row"
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        <div className="stack-xs min-w-0">
                          <span className="cluster-sm">
                            <IconFlask size={14} />
                            <strong className="text-sm">{sim.title}</strong>
                          </span>
                          <span className="text-xs text-muted">{sim.description}</span>
                        </div>
                        <IconArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </Card>
              ) : null}

              {/* Personal Topic Notes */}
              <Card
                variant="elevated"
                padding="md"
                title="Konu Notlarım"
                subtitle="Notların yalnızca bu cihazda saklanır."
              >
                <div className="ds-field">
                  <label htmlFor="topic-personal-note" className="sr-only">
                    Konu notların
                  </label>
                  <textarea
                    id="topic-personal-note"
                    className="ds-textarea"
                    rows={6}
                    placeholder="Formüller, kritik uyarılar veya sınavda dikkat edeceğin noktaları buraya yaz..."
                    value={noteDraft}
                    onChange={(e) => handleNoteChange(e.target.value)}
                  />
                  <div className="cluster-between text-xs text-muted tabular-nums">
                    <span>{noteDraft.length} karakter</span>
                    <span>
                      {noteSavedHint ? 'Cihaza kaydedildi' : 'Otomatik yerel kayıt'}
                    </span>
                  </div>
                </div>
              </Card>
            </aside>
          </div>
        </>
      )}
    </article>
  );
}

export default TopicPage;
