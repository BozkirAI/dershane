import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  EmptyState,
  IconAlertTriangle,
  IconArrowRight,
  IconBookOpen,
  IconCheck,
  IconCompass,
  IconFlame,
  IconGitBranch,
  IconZap,
  RadialProgressRing,
  type BadgeTone,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  getNextRecommendedSkillNode,
  syncSubjectSkillTree,
} from '../engines/skillTree';
import { useStorage } from '../hooks';
import { usePageSeo } from '../seo';
import { SUBJECT_LABELS, subjectIdToSlug } from '../seo/meta';
import type {
  Grade,
  SkillMasteryLevel,
  SkillTreeNode,
  SubjectCurriculum,
  SubjectId,
} from '../types';

const MASTERY_META: Record<
  SkillMasteryLevel,
  { label: string; tone: BadgeTone; hint: string }
> = {
  locked: {
    label: 'Kilitli',
    tone: 'neutral',
    hint: 'Önceki konuyu tamamlayarak açılır.',
  },
  unlocked: {
    label: 'Açık',
    tone: 'accent',
    hint: 'Çalışmaya başlanabilir.',
  },
  practicing: {
    label: 'Çalışılıyor',
    tone: 'warn',
    hint: 'Ustalık için %80 doğruluk ve 0 aktif hata gerekir.',
  },
  mastered: {
    label: 'Ustalaşıldı',
    tone: 'success',
    hint: 'Kazanım eşiği başarıyla tamamlandı.',
  },
};

export function SkillTreePage() {
  const meta = usePageSeo('/yetenek-agaci');
  const { preferences } = useStorage();

  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjects, setSubjects] = useState<SubjectCurriculum[]>([]);
  const [subjectId, setSubjectId] = useState<SubjectId>('matematik');
  const [nodes, setNodes] = useState<SkillTreeNode[]>([]);
  const [isLoadingSubjects, setIsLoadingSubjects] = useState(true);
  const [isSyncingTree, setIsSyncingTree] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoadingSubjects(true);
    void loadGradeCurriculum(grade)
      .then((loaded) => {
        if (cancelled) return;
        setSubjects(loaded);
        if (loaded.length > 0 && !loaded.some((s) => s.id === subjectId)) {
          setSubjectId(loaded[0].id);
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingSubjects(false);
      });
    return () => {
      cancelled = true;
    };
  }, [grade]);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.id === subjectId) ?? subjects[0],
    [subjects, subjectId],
  );

  useEffect(() => {
    if (!activeSubject) {
      setNodes([]);
      return;
    }
    let cancelled = false;
    setIsSyncingTree(true);
    void syncSubjectSkillTree(activeSubject)
      .then((computed) => {
        if (!cancelled) {
          setNodes(computed);
        }
      })
      .finally(() => {
        if (!cancelled) setIsSyncingTree(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeSubject]);

  const recommendedNode = useMemo(
    () => getNextRecommendedSkillNode(nodes),
    [nodes],
  );

  const summary = useMemo(() => {
    const total = nodes.length;
    let mastered = 0;
    let practicing = 0;
    let unlocked = 0;
    let totalProgress = 0;
    let totalErrors = 0;

    for (const node of nodes) {
      if (node.mastery === 'mastered') mastered += 1;
      else if (node.mastery === 'practicing') practicing += 1;
      else if (node.mastery === 'unlocked') unlocked += 1;
      totalProgress += node.progressPercent;
      totalErrors += node.unresolvedErrors;
    }

    return {
      total,
      mastered,
      practicing,
      unlocked,
      overallPercent: total > 0 ? Math.round(totalProgress / total) : 0,
      totalErrors,
    };
  }, [nodes]);

  const nodeTitleById = useMemo(() => {
    const map = new Map<string, string>();
    for (const n of nodes) {
      map.set(n.id, n.title);
    }
    return map;
  }, [nodes]);

  const unitGroups = useMemo(() => {
    if (!activeSubject) return [];
    const orderedUnits = [...activeSubject.units].sort(
      (a, b) => a.order - b.order,
    );
    const byUnit = new Map<string, SkillTreeNode[]>();
    for (const node of nodes) {
      const list = byUnit.get(node.unitId) ?? [];
      list.push(node);
      byUnit.set(node.unitId, list);
    }
    return orderedUnits.map((unit) => {
      const unitNodes = byUnit.get(unit.id) ?? [];
      const masteredCount = unitNodes.filter(
        (n) => n.mastery === 'mastered',
      ).length;
      return {
        unit,
        nodes: unitNodes,
        masteredCount,
      };
    });
  }, [activeSubject, nodes]);

  const recommendedUnitTitle = useMemo(() => {
    if (!recommendedNode || !activeSubject) return '';
    return (
      activeSubject.units.find((u) => u.id === recommendedNode.unitId)?.title ??
      ''
    );
  }, [recommendedNode, activeSubject]);

  const activeSubjectSlug = activeSubject
    ? subjectIdToSlug(activeSubject.id)
    : 'matematik';

  return (
    <article className="stack-lg">
      <header className="stack-xs">
        <div className="cluster-between">
          <h1>{meta.h1}</h1>
          <Badge tone="accent" icon={<IconGitBranch size={13} />}>
            {grade === 11
              ? '11. Sınıf AYT Temelli'
              : `${grade}. Sınıf Maarif Modeli`}
          </Badge>
        </div>
        <p className="text-muted prose">
          Her dersin ünite ve konularını ön koşul sırasıyla izleyin. Test
          doğruluğu, hata kutusu ve aralıklı tekrar kartlarınız birleştirilerek
          sıradaki en verimli konu otomatik belirlenir.
        </p>
      </header>

      {/* Grade & Subject Selector Panel */}
      <div className="ds-panel stack-sm">
        <div className="cluster-sm">
          <span className="ds-label">Sınıf</span>
          <div className="ds-segmented" role="group" aria-label="Sınıf seçimi">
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

        <div className="cluster-sm" role="group" aria-label="Ders seçimi">
          <span className="ds-label">Ders</span>
          {isLoadingSubjects ? (
            <span className="text-sm text-muted">Dersler yükleniyor...</span>
          ) : (
            <div className="ds-unit-pills">
              {subjects.map((sub) => {
                const isSelected = activeSubject?.id === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={[
                      'ds-unit-pill',
                      isSelected ? 'is-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ paddingInline: '0.75rem', minHeight: '2.125rem' }}
                    onClick={() => setSubjectId(sub.id)}
                  >
                    {SUBJECT_LABELS[sub.id] ?? sub.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bento Hero: Recommended Next Topic (7fr) + Subject Mastery Summary (5fr) */}
      {activeSubject ? (
        <section className="ds-bento-hero ds-panel-enter">
          <div className="ds-panel stack">
            {recommendedNode ? (
              <>
                <div className="cluster-between">
                  <div className="cluster-sm">
                    <Badge tone="accent" icon={<IconCompass size={13} />}>
                      Sıradaki Önerilen Konu
                    </Badge>
                    <Badge tone={MASTERY_META[recommendedNode.mastery].tone} dot>
                      {MASTERY_META[recommendedNode.mastery].label}
                    </Badge>
                  </div>
                  <span className="ds-course-code tabular-nums">
                    %{recommendedNode.progressPercent}
                  </span>
                </div>

                <div className="stack-xs">
                  <h2 style={{ fontSize: 'var(--text-xl)' }}>
                    {recommendedNode.title}
                  </h2>
                  <p className="text-sm text-muted">
                    {activeSubject.name}
                    {recommendedUnitTitle ? ` · ${recommendedUnitTitle}` : ''}
                  </p>
                </div>

                <p className="text-sm text-muted">
                  {recommendedNode.unresolvedErrors > 0
                    ? `Bu konuda ${recommendedNode.unresolvedErrors} çözülmemiş hata bulunuyor. Önce kısa özetini okuyup ardından soru bankasından pekiştirmeniz önerilir.`
                    : 'Ön koşul zincirindeki sıradaki en verimli konu. Konu anlatımını inceleyip soru çözerek bir sonraki konunun kilidini açın.'}
                </p>

                <div className="ds-progress ds-progress--lg">
                  <div className="ds-progress-track">
                    <div
                      className="ds-progress-fill"
                      style={{ width: `${recommendedNode.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div
                  className="cluster-between"
                  style={{
                    marginTop: 'auto',
                    paddingTop: 'var(--space-2)',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <div className="cluster-sm text-xs text-muted tabular-nums">
                    <span>Doğruluk: %{recommendedNode.accuracyPercent}</span>
                    {recommendedNode.unresolvedErrors > 0 ? (
                      <Badge
                        tone="danger"
                        icon={<IconAlertTriangle size={12} />}
                      >
                        {recommendedNode.unresolvedErrors} açık hata
                      </Badge>
                    ) : null}
                  </div>
                  <div className="cluster-sm">
                    <Link
                      to={`/konu/${grade}/${activeSubjectSlug}/${recommendedNode.topicId}`}
                      className="ds-btn ds-btn--primary ds-btn--sm ds-btn--has-left-icon"
                    >
                      <span className="ds-btn-icon" aria-hidden="true">
                        <IconBookOpen size={15} />
                      </span>
                      <span>Konuyu Çalış</span>
                    </Link>
                    <Link
                      to={`/soru-bankasi?grade=${grade}&subject=${activeSubject.id}&topic=${recommendedNode.topicId}`}
                      className="ds-btn ds-btn--outline ds-btn--sm ds-btn--has-left-icon"
                    >
                      <span className="ds-btn-icon" aria-hidden="true">
                        <IconZap size={15} />
                      </span>
                      <span>Soru Çöz</span>
                    </Link>
                  </div>
                </div>
              </>
            ) : nodes.length > 0 && summary.mastered === nodes.length ? (
              <div className="ds-callout ds-callout--success" role="status">
                <IconCheck size={18} />
                <div>
                  <strong>Tebrikler!</strong> Bu dersteki tüm konularda ustalık
                  eşiğine ulaştınız. Sarmal deneme çözerek kalıcılığı
                  koruyabilirsiniz.
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted">
                Konu önerisi hesaplanıyor...
              </p>
            )}
          </div>

          {/* Right Mastery Summary */}
          <div className="ds-panel stack">
            <div className="cluster-between">
              <div className="stack-xs">
                <span className="ds-label">Ders Ustalık Özeti</span>
                <span className="text-xs text-muted">{activeSubject.name}</span>
              </div>
              <RadialProgressRing
                value={summary.overallPercent}
                size={62}
                strokeWidth={5}
                tone={summary.overallPercent >= 80 ? 'success' : 'accent'}
              />
            </div>

            <div className="ds-ledger">
              <div className="ds-ledger-row">
                <span className="text-muted">Ustalaşılan konu</span>
                <strong className="tabular-nums">
                  {summary.mastered} / {summary.total}
                </strong>
              </div>
              <div className="ds-ledger-row">
                <span className="text-muted">Çalışılan konu</span>
                <strong className="tabular-nums">{summary.practicing}</strong>
              </div>
              <div className="ds-ledger-row">
                <span className="text-muted">Açık konular</span>
                <strong className="tabular-nums">
                  {summary.unlocked + summary.practicing}
                </strong>
              </div>
              <div className="ds-ledger-row">
                <span className="text-muted">Aktif hata kaydı</span>
                <Badge tone={summary.totalErrors > 0 ? 'danger' : 'success'}>
                  {summary.totalErrors}
                </Badge>
              </div>
            </div>

            <div className="cluster-sm" aria-label="Durum açıklamaları">
              {(['mastered', 'practicing', 'unlocked', 'locked'] as const).map(
                (level) => (
                  <Badge key={level} tone={MASTERY_META[level].tone} dot>
                    {MASTERY_META[level].label}
                  </Badge>
                ),
              )}
            </div>
          </div>
        </section>
      ) : null}

      {/* Unit-Grouped Visual Skill Map */}
      {isLoadingSubjects || isSyncingTree ? (
        <div className="ds-panel">
          <div className="cluster-sm" role="status" aria-live="polite">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              Yetenek ağacı hesaplanıyor...
            </span>
          </div>
        </div>
      ) : unitGroups.length === 0 ? (
        <EmptyState
          icon={<IconGitBranch size={22} />}
          title="Bu ders için ünite verisi bulunamadı"
          description="Başka bir sınıf veya ders seçerek yetenek ağacını inceleyebilirsiniz."
        />
      ) : (
        <div className="stack-lg">
          {unitGroups.map(({ unit, nodes: unitNodes, masteredCount }) => (
            <section
              key={unit.id}
              aria-labelledby={`unit-heading-${unit.id}`}
              className="ds-panel stack cv-auto"
            >
              <div className="cluster-between">
                <div className="cluster-sm">
                  <span className="ds-course-code">Ünite {unit.order}</span>
                  <h2
                    id={`unit-heading-${unit.id}`}
                    style={{ fontSize: 'var(--text-lg)' }}
                  >
                    {unit.title}
                  </h2>
                </div>
                <Badge
                  tone={
                    masteredCount === unitNodes.length && unitNodes.length > 0
                      ? 'success'
                      : 'neutral'
                  }
                  className="tabular-nums"
                >
                  {masteredCount} / {unitNodes.length} ustalaşıldı
                </Badge>
              </div>

              <div className="ds-skill-tree">
                {unitNodes.map((node) => {
                  const statusInfo = MASTERY_META[node.mastery];
                  const isRecommended = recommendedNode?.id === node.id;
                  const prereqTitles = node.prerequisiteIds
                    .map((pid) => nodeTitleById.get(pid))
                    .filter(Boolean);

                  return (
                    <article
                      key={node.id}
                      className={`ds-skill-node ds-skill-node--${node.mastery}`}
                      aria-label={`${node.title} — ${statusInfo.label}`}
                    >
                      <div className="cluster-between">
                        <Badge
                          tone={statusInfo.tone}
                          dot
                          icon={
                            node.mastery === 'mastered' ? (
                              <IconCheck size={12} />
                            ) : node.mastery === 'practicing' ? (
                              <IconFlame size={12} />
                            ) : undefined
                          }
                        >
                          {statusInfo.label}
                        </Badge>
                        {isRecommended ? (
                          <Badge tone="accent">Önerilen</Badge>
                        ) : (
                          <span className="ds-course-code tabular-nums">
                            %{node.progressPercent}
                          </span>
                        )}
                      </div>

                      <h3 style={{ fontSize: 'var(--text-base)' }}>
                        {node.title}
                      </h3>

                      <div
                        className={[
                          'ds-progress',
                          node.mastery === 'mastered'
                            ? 'ds-progress--success'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <div className="ds-progress-track">
                          <div
                            className="ds-progress-fill"
                            style={{ width: `${node.progressPercent}%` }}
                          />
                        </div>
                      </div>

                      <div className="cluster-between text-xs text-muted tabular-nums">
                        <span>Doğruluk: %{node.accuracyPercent}</span>
                        <span>
                          Kart: {node.masteredCards}/{node.totalCards}
                        </span>
                      </div>

                      {node.unresolvedErrors > 0 ? (
                        <div
                          className="cluster-sm text-xs"
                          style={{ color: 'var(--danger)' }}
                        >
                          <IconAlertTriangle size={13} />
                          <span>{node.unresolvedErrors} açık hata kaydı</span>
                        </div>
                      ) : null}

                      {node.mastery === 'locked' && prereqTitles.length > 0 ? (
                        <p className="text-xs text-muted">
                          Ön koşul: {prereqTitles.join(', ')}
                        </p>
                      ) : null}

                      <div
                        className="cluster-sm"
                        style={{
                          marginTop: 'auto',
                          paddingTop: 'var(--space-2)',
                          borderTop: '1px solid var(--border)',
                        }}
                      >
                        <Link
                          to={`/konu/${grade}/${activeSubjectSlug}/${node.topicId}`}
                          className={[
                            'ds-btn ds-btn--sm ds-btn--has-left-icon',
                            node.mastery === 'locked'
                              ? 'ds-btn--ghost'
                              : 'ds-btn--outline',
                          ].join(' ')}
                        >
                          <span className="ds-btn-icon" aria-hidden="true">
                            <IconBookOpen size={14} />
                          </span>
                          <span>Çalış</span>
                        </Link>
                        <Link
                          to={`/soru-bankasi?grade=${grade}&subject=${node.subjectId}&topic=${node.topicId}`}
                          className="ds-btn ds-btn--soft ds-btn--sm ds-btn--has-right-icon"
                        >
                          <span>Pratik</span>
                          <span className="ds-btn-icon" aria-hidden="true">
                            <IconArrowRight size={14} />
                          </span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </article>
  );
}

export default SkillTreePage;
