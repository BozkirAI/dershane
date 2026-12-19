import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArrowUpRight,
  IconCheck,
  IconFlask,
  IconRotateCw,
  IconSearch,
  IconShield,
  SvgStage,
  Tabs,
} from '../components/ui';
import { SUBJECT_LABELS } from '../seo/meta';
import { usePageSeo } from '../seo';
import { externalSimulations, simulations } from '../simulations';
import type {
  Grade,
  SimulationDefinition,
  SimulationParameter,
  SubjectId,
} from '../types';

type GradeFilter = 'all' | Grade;
type SubjectFilter = 'all' | SubjectId;
type ProviderFilter = 'all' | 'phet' | 'geogebra';

const SIM_SUBJECTS: readonly SubjectId[] = [
  'matematik',
  'fizik',
  'kimya',
  'biyoloji',
];

function formatGrades(grade: Grade | Grade[]): string {
  if (Array.isArray(grade)) {
    return `${grade.join(', ')}. Sınıf`;
  }
  return `${grade}. Sınıf`;
}

function matchesGrade(grade: Grade | Grade[], filter: GradeFilter): boolean {
  if (filter === 'all') return true;
  return Array.isArray(grade) ? grade.includes(filter) : grade === filter;
}

function isBinaryToggleParam(param: SimulationParameter): boolean {
  return param.min === 0 && param.max === 1 && param.step === 1;
}

function getBinaryOptionLabels(param: SimulationParameter): [string, string] {
  if (param.key === 'parallel') {
    return ['Seri Bağlantı', 'Paralel Bağlantı'];
  }
  return ['Kapalı', 'Açık'];
}

function formatParamValue(param: SimulationParameter, value: number): string {
  if (isBinaryToggleParam(param)) {
    const [offLabel, onLabel] = getBinaryOptionLabels(param);
    return value >= 0.5 ? onLabel : offLabel;
  }
  const formatted = Number.isInteger(param.step)
    ? String(Math.round(value))
    : value.toFixed(param.step < 0.1 ? 2 : 1);
  return param.unit ? `${formatted} ${param.unit}` : formatted;
}

export function SimulationsPage() {
  const meta = usePageSeo('/simulasyonlar');
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<'builtin' | 'external'>('builtin');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');

  const initialSimId = useMemo(() => {
    const requested = searchParams.get('sim');
    if (requested && simulations.some((s) => s.id === requested)) {
      return requested;
    }
    return simulations[0]?.id ?? '';
  }, [searchParams]);

  const [selectedSimId, setSelectedSimId] = useState<string>(initialSimId);
  const [paramsBySim, setParamsBySim] = useState<
    Record<string, Record<string, number>>
  >(() => {
    const map: Record<string, Record<string, number>> = {};
    for (const sim of simulations) {
      map[sim.id] = { ...sim.defaultParams };
    }
    return map;
  });

  // External catalog filters
  const [extGrade, setExtGrade] = useState<GradeFilter>('all');
  const [extSubject, setExtSubject] = useState<SubjectFilter>('all');
  const [extProvider, setExtProvider] = useState<ProviderFilter>('all');
  const [extQuery, setExtQuery] = useState('');

  const filteredBuiltIn = useMemo(
    () =>
      simulations.filter((sim) => {
        if (!matchesGrade(sim.grade, gradeFilter)) return false;
        if (subjectFilter !== 'all' && sim.subjectId !== subjectFilter) {
          return false;
        }
        return true;
      }),
    [gradeFilter, subjectFilter],
  );

  useEffect(() => {
    if (
      filteredBuiltIn.length > 0 &&
      !filteredBuiltIn.some((s) => s.id === selectedSimId)
    ) {
      setSelectedSimId(filteredBuiltIn[0].id);
    }
  }, [filteredBuiltIn, selectedSimId]);

  const activeSim: SimulationDefinition | undefined = useMemo(
    () =>
      filteredBuiltIn.find((s) => s.id === selectedSimId) ??
      simulations.find((s) => s.id === selectedSimId) ??
      filteredBuiltIn[0],
    [filteredBuiltIn, selectedSimId],
  );

  const activeParams = useMemo(() => {
    if (!activeSim) return {};
    return paramsBySim[activeSim.id] ?? activeSim.defaultParams;
  }, [activeSim, paramsBySim]);

  const computedResult = useMemo(() => {
    if (!activeSim) return null;
    return activeSim.compute(activeParams);
  }, [activeSim, activeParams]);

  const renderedSvg = useMemo(() => {
    if (!activeSim) return '';
    return activeSim.renderSvg(activeParams);
  }, [activeSim, activeParams]);

  const readoutMetrics = useMemo(() => {
    if (!computedResult) return [];
    if (computedResult.metrics && computedResult.metrics.length > 0) {
      return computedResult.metrics;
    }
    return Object.entries(computedResult.outputs).map(([key, value]) => ({
      key,
      label: key,
      value,
      unit: undefined,
    }));
  }, [computedResult]);

  const handleSelectSimulation = (simId: string) => {
    setSelectedSimId(simId);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('sim', simId);
        return next;
      },
      { replace: true },
    );
  };

  const handleParamChange = (simId: string, key: string, value: number) => {
    setParamsBySim((prev) => ({
      ...prev,
      [simId]: {
        ...(prev[simId] ?? {}),
        [key]: value,
      },
    }));
  };

  const handleResetDefaults = (sim: SimulationDefinition) => {
    setParamsBySim((prev) => ({
      ...prev,
      [sim.id]: { ...sim.defaultParams },
    }));
  };

  const filteredExternal = useMemo(() => {
    const q = extQuery.trim().toLocaleLowerCase('tr-TR');
    return externalSimulations.filter((item) => {
      if (extGrade !== 'all' && !item.grades.includes(extGrade)) return false;
      if (extSubject !== 'all' && item.subjectId !== extSubject) return false;
      if (extProvider !== 'all' && item.provider !== extProvider) return false;
      if (q) {
        const hay =
          `${item.title} ${item.description} ${SUBJECT_LABELS[item.subjectId]}`.toLocaleLowerCase(
            'tr-TR',
          );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [extGrade, extSubject, extProvider, extQuery]);

  const builtInPanel = (
    <div className="stack-lg ds-panel-enter">
      {/* Segmented Filter Bar */}
      <div className="ds-panel stack-sm">
        <div className="cluster-between">
          <div className="cluster-sm">
            <span className="ds-label">Sınıf</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Sınıf filtresi"
            >
              {(['all', 9, 10, 11] as const).map((g) => (
                <button
                  key={String(g)}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={gradeFilter === g}
                  onClick={() => setGradeFilter(g)}
                >
                  {g === 'all' ? 'Tümü' : `${g}. Sınıf`}
                </button>
              ))}
            </div>
          </div>

          <div className="cluster-sm">
            <span className="ds-label">Ders</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Ders filtresi"
            >
              <button
                type="button"
                className="ds-segmented-btn"
                aria-pressed={subjectFilter === 'all'}
                onClick={() => setSubjectFilter('all')}
              >
                Tümü
              </button>
              {SIM_SUBJECTS.map((subId) => (
                <button
                  key={subId}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={subjectFilter === subId}
                  onClick={() => setSubjectFilter(subId)}
                >
                  {SUBJECT_LABELS[subId]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredBuiltIn.length === 0 ? (
        <EmptyState
          title="Bu filtrede yerleşik simülasyon bulunamadı"
          description="Seçtiğiniz sınıf ve ders birleşimi için henüz yerleşik SVG laboratuvarı yok. Filtreleri sıfırlayabilir veya PhET & GeoGebra kataloğuna geçebilirsiniz."
          icon={<IconFlask size={22} />}
          action={
            <Button
              variant="primary"
              onClick={() => {
                setGradeFilter('all');
                setSubjectFilter('all');
              }}
            >
              Filtreleri Sıfırla
            </Button>
          }
          secondaryAction={
            <Button
              variant="outline"
              onClick={() => setActiveTab('external')}
            >
              PhET & GeoGebra Kataloğu
            </Button>
          }
        />
      ) : (
        <div className="stack-lg">
          {/* Interactive 2-Column Lab Workbench */}
          {activeSim && computedResult ? (
            <section
              aria-labelledby="aktif-simulasyon-baslik"
              className="split-layout"
            >
              {/* Main Stage + Live Numeric Readouts */}
              <div className="ds-panel stack">
                <div className="cluster-between">
                  <div className="stack-xs">
                    <div className="cluster-sm">
                      <Badge tone="accent" icon={<IconFlask size={13} />}>
                        {SUBJECT_LABELS[activeSim.subjectId]}
                      </Badge>
                      <span className="ds-course-code">
                        {formatGrades(activeSim.grade)}
                      </span>
                    </div>
                    <h2
                      id="aktif-simulasyon-baslik"
                      style={{ fontSize: 'var(--text-xl)' }}
                    >
                      {activeSim.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-muted">{activeSim.description}</p>

                <SvgStage
                  svg={renderedSvg}
                  title="Canlı Vektör Deney Sahnesi"
                  description={computedResult.summary}
                  maxHeight={420}
                />

                <div className="stack-xs">
                  <span className="ds-label">Anlık Ölçüm Değerleri</span>
                  <div className="ds-stat-strip" aria-live="polite">
                    {readoutMetrics.map((metric) => (
                      <div key={metric.key} className="ds-stat-item">
                        <span className="ds-stat-label">{metric.label}</span>
                        <span className="ds-stat-value tabular-nums">
                          {metric.value}
                          {metric.unit ? ` ${metric.unit}` : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Recessed Parameter Controls Workbench */}
              <aside
                aria-label="Simülasyon parametreleri"
                className="ds-panel stack"
              >
                <div className="cluster-between">
                  <div className="stack-xs">
                    <h3 className="ds-card-title">Parametre Tezgâhı</h3>
                    <p className="ds-card-subtitle">
                      Değerleri değiştirip deney sonucunu anında ölçün.
                    </p>
                  </div>
                </div>

                <div className="stack">
                  {activeSim.parameters.map((param) => {
                    const currentVal =
                      activeParams[param.key] ?? param.defaultValue;
                    const inputId = `sim-param-${activeSim.id}-${param.key}`;

                    if (isBinaryToggleParam(param)) {
                      const [offLabel, onLabel] = getBinaryOptionLabels(param);
                      return (
                        <div key={param.key} className="ds-field">
                          <label htmlFor={inputId} className="ds-label">
                            {param.label}
                          </label>
                          <div
                            className="ds-segmented ds-segmented--full"
                            role="group"
                            aria-label={param.label}
                          >
                            <button
                              type="button"
                              className="ds-segmented-btn"
                              aria-pressed={currentVal < 0.5}
                              onClick={() =>
                                handleParamChange(activeSim.id, param.key, 0)
                              }
                            >
                              {offLabel}
                            </button>
                            <button
                              type="button"
                              className="ds-segmented-btn"
                              aria-pressed={currentVal >= 0.5}
                              onClick={() =>
                                handleParamChange(activeSim.id, param.key, 1)
                              }
                            >
                              {onLabel}
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={param.key} className="ds-field">
                        <div className="cluster-between">
                          <label htmlFor={inputId} className="ds-label">
                            {param.label}
                          </label>
                          <span className="ds-course-code tabular-nums">
                            {formatParamValue(param, currentVal)}
                          </span>
                        </div>
                        <input
                          id={inputId}
                          type="range"
                          className="ds-slider"
                          min={param.min}
                          max={param.max}
                          step={param.step}
                          value={currentVal}
                          onChange={(e) =>
                            handleParamChange(
                              activeSim.id,
                              param.key,
                              Number(e.target.value),
                            )
                          }
                        />
                        <div className="cluster-between text-xs text-muted tabular-nums">
                          <span>
                            {param.min}
                            {param.unit ? ` ${param.unit}` : ''}
                          </span>
                          <span>
                            {param.max}
                            {param.unit ? ` ${param.unit}` : ''}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    paddingTop: 'var(--space-3)',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    leftIcon={<IconRotateCw size={15} />}
                    onClick={() => handleResetDefaults(activeSim)}
                  >
                    Varsayılanlara Sıfırla
                  </Button>
                </div>
              </aside>
            </section>
          ) : null}

          {/* Editorial Ledger Simulation Selector */}
          <section
            aria-labelledby="sim-secici-baslik"
            className="ds-panel stack-sm"
          >
            <div className="cluster-between">
              <div className="stack-xs">
                <h2
                  id="sim-secici-baslik"
                  style={{ fontSize: 'var(--text-lg)' }}
                >
                  Yerleşik Laboratuvar Listesi
                </h2>
                <p className="text-xs text-muted">
                  İncelemek istediğiniz deney sahnesini seçin.
                </p>
              </div>
              <span className="ds-course-code tabular-nums">
                {filteredBuiltIn.length} / {simulations.length}
              </span>
            </div>

            <div className="ds-ledger">
              {filteredBuiltIn.map((sim) => {
                const isSelected = activeSim?.id === sim.id;
                return (
                  <button
                    key={sim.id}
                    type="button"
                    aria-pressed={isSelected}
                    className="ds-ledger-row-btn"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--accent-soft)'
                        : undefined,
                    }}
                    onClick={() => handleSelectSimulation(sim.id)}
                  >
                    <div className="stack-xs min-w-0">
                      <div className="cluster-sm">
                        <strong
                          style={{
                            color: isSelected ? 'var(--accent)' : 'var(--text)',
                          }}
                        >
                          {sim.title}
                        </strong>
                        {isSelected ? (
                          <Badge tone="accent" icon={<IconCheck size={12} />}>
                            Aktif
                          </Badge>
                        ) : null}
                      </div>
                      <span className="text-xs text-muted">
                        {sim.description}
                      </span>
                    </div>
                    <div className="cluster-sm" style={{ flexShrink: 0 }}>
                      <Badge tone={isSelected ? 'accent' : 'neutral'}>
                        {SUBJECT_LABELS[sim.subjectId]}
                      </Badge>
                      <span className="ds-course-code">
                        {formatGrades(sim.grade)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );

  const externalPanel = (
    <div className="stack-lg ds-panel-enter">
      <div className="ds-panel stack-sm">
        <div className="grid-3">
          <div className="ds-field">
            <label htmlFor="ext-sim-search" className="ds-label">
              Simülasyon Ara
            </label>
            <input
              id="ext-sim-search"
              type="search"
              className="ds-input"
              placeholder="Örn: parabol, devre, pH, vektör..."
              value={extQuery}
              onChange={(e) => setExtQuery(e.target.value)}
            />
          </div>

          <div className="ds-field">
            <label htmlFor="ext-sim-grade" className="ds-label">
              Sınıf
            </label>
            <select
              id="ext-sim-grade"
              className="ds-select"
              value={String(extGrade)}
              onChange={(e) =>
                setExtGrade(
                  e.target.value === 'all'
                    ? 'all'
                    : (Number(e.target.value) as Grade),
                )
              }
            >
              <option value="all">Tüm Sınıflar (9–11)</option>
              <option value="9">9. Sınıf</option>
              <option value="10">10. Sınıf</option>
              <option value="11">11. Sınıf</option>
            </select>
          </div>

          <div className="ds-field">
            <label htmlFor="ext-sim-subject" className="ds-label">
              Ders
            </label>
            <select
              id="ext-sim-subject"
              className="ds-select"
              value={extSubject}
              onChange={(e) => setExtSubject(e.target.value as SubjectFilter)}
            >
              <option value="all">Tüm Dersler</option>
              {SIM_SUBJECTS.map((subId) => (
                <option key={subId} value={subId}>
                  {SUBJECT_LABELS[subId]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="cluster-between">
          <div
            className="ds-segmented"
            role="group"
            aria-label="Sağlayıcı filtresi"
          >
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={extProvider === 'all'}
              onClick={() => setExtProvider('all')}
            >
              Tümü ({externalSimulations.length})
            </button>
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={extProvider === 'phet'}
              onClick={() => setExtProvider('phet')}
            >
              PhET Colorado (Türkçe)
            </button>
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={extProvider === 'geogebra'}
              onClick={() => setExtProvider('geogebra')}
            >
              GeoGebra
            </button>
          </div>
          <span className="ds-course-code tabular-nums">
            {filteredExternal.length} kaynak
          </span>
        </div>
      </div>

      {filteredExternal.length === 0 ? (
        <EmptyState
          title="Eşleşen harici simülasyon bulunamadı"
          description="Arama metnini veya sınıf/ders filtrelerini genişleterek yeniden deneyin."
          icon={<IconSearch size={22} />}
          action={
            <Button
              variant="primary"
              onClick={() => {
                setExtGrade('all');
                setExtSubject('all');
                setExtProvider('all');
                setExtQuery('');
              }}
            >
              Filtreleri Temizle
            </Button>
          }
        />
      ) : (
        <div className="stack-sm">
          <div className="ds-callout" role="note">
            <IconShield size={16} />
            <span className="text-xs">
              <strong>Harici Bağlantı Gizlilik Notu:</strong> Harici bağlantılar
              (PhET / GeoGebra) açıldığında ilgili üçüncü taraf sitenin gizlilik
              politikası geçerlidir.
            </span>
          </div>
          <Card variant="elevated" padding="md">
          <div className="ds-ledger">
            {filteredExternal.map((item) => (
              <div
                key={item.id}
                className="ds-ledger-row cv-auto"
                style={{ flexWrap: 'wrap' }}
              >
                <div className="stack-xs min-w-0" style={{ flex: '1 1 20rem' }}>
                  <div className="cluster-sm">
                    <strong>{item.title}</strong>
                    <Badge
                      tone={item.provider === 'phet' ? 'accent' : 'success'}
                    >
                      {item.provider === 'phet' ? 'PhET Colorado' : 'GeoGebra'}
                    </Badge>
                    <Badge tone="neutral">{item.license}</Badge>
                  </div>
                  <p className="text-xs text-muted">{item.description}</p>
                </div>

                <div className="cluster-sm" style={{ flexShrink: 0 }}>
                  <Badge tone="neutral">{SUBJECT_LABELS[item.subjectId]}</Badge>
                  <span className="ds-course-code">
                    {formatGrades(item.grades)}
                  </span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn ds-btn--outline ds-btn--sm ds-btn--has-right-icon"
                  >
                    <span>Yeni Sekmede Aç</span>
                    <span className="ds-btn-icon" aria-hidden="true">
                      <IconArrowUpRight size={15} />
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Card>
        </div>
      )}
    </div>
  );

  return (
    <article className="stack-lg">
      <header className="stack-xs">
        <div className="cluster-between">
          <div className="cluster-sm">
            <h1>{meta.h1}</h1>
          </div>
          <Badge tone="success" dot icon={<IconFlask size={13} />}>
            %100 Çevrimdışı SVG Laboratuvar
          </Badge>
        </div>
        <p className="text-muted prose">
          Anadolu ve Fen Lisesi 9, 10 ve 11. sınıf fen ve matematik
          kazanımlarını tarayıcıda anlık hesaplanan hafif vektör
          simülasyonlarıyla deneyin; isterseniz açık lisanslı Türkçe PhET ve
          GeoGebra araçlarına tek tıkla geçin.
        </p>
      </header>

      <Tabs
        ariaLabel="Simülasyon kaynağı sekmeleri"
        value={activeTab}
        onChange={(id) => setActiveTab(id as 'builtin' | 'external')}
        items={[
          {
            id: 'builtin',
            label: 'Yerleşik SVG Simülasyonlar',
            badge: simulations.length,
            icon: <IconFlask size={15} />,
            content: builtInPanel,
          },
          {
            id: 'external',
            label: 'PhET & GeoGebra Kataloğu',
            badge: externalSimulations.length,
            icon: <IconArrowUpRight size={15} />,
            content: externalPanel,
          },
        ]}
      />
    </article>
  );
}

export default SimulationsPage;
