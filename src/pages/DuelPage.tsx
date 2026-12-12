import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Badge,
  Button,
  EmptyState,
  IconAlertTriangle,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlame,
  IconPlay,
  IconRefresh,
  IconSwords,
  IconTrophy,
  IconZap,
  SvgStage,
  Tabs,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  completeLocalDuelMatch,
  createLocalDuelMatch,
  decodeDuelChallengeCode,
  generateDuelChallengeCode,
} from '../engines/communityLocal';
import { useStorage } from '../hooks';
import { usePageSeo } from '../seo';
import { GRADE_SUBJECT_IDS, SUBJECT_LABELS } from '../seo/meta';
import { getAllItems } from '../storage';
import type {
  Grade,
  LocalDuelMatch,
  OptionKey,
  Question,
  SubjectId,
} from '../types';

type BotPresetId = 'caylak' | 'dengeli' | 'derece';
type LobbyMode = 'bot' | 'create' | 'join';

const BOT_PRESETS: Record<
  BotPresetId,
  {
    label: string;
    name: string;
    targetAccuracy: number;
    avgTimePerQuestionMs: number;
    description: string;
  }
> = {
  caylak: {
    label: 'Çaylak Bot (%55)',
    name: 'Çaylak Hayalet Bot',
    targetAccuracy: 0.55,
    avgTimePerQuestionMs: 28_000,
    description: 'Sakin tempo, ortalama 28 sn/soru ve %55 doğruluk hedefi.',
  },
  dengeli: {
    label: 'Dengeli Bot (%75)',
    name: 'Dengeli Hayalet Bot',
    targetAccuracy: 0.75,
    avgTimePerQuestionMs: 20_000,
    description: 'Sınav temposu, ortalama 20 sn/soru ve %75 doğruluk hedefi.',
  },
  derece: {
    label: 'Derece Botu (%92)',
    name: 'Derece Hayalet Botu',
    targetAccuracy: 0.92,
    avgTimePerQuestionMs: 13_000,
    description: 'Yüksek hız, ortalama 13 sn/soru ve %92 doğruluk hedefi.',
  },
};

function formatDurationMs(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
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

export function DuelPage() {
  const meta = usePageSeo('/duello');
  const { preferences, recordDailyActivity } = useStorage();

  const [lobbyMode, setLobbyMode] = useState<LobbyMode>('bot');
  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>('all');
  const [botPreset, setBotPreset] = useState<BotPresetId>('dengeli');
  const [generatedCode, setGeneratedCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const [activeMatch, setActiveMatch] = useState<LocalDuelMatch | null>(null);
  const [raceQuestions, setRaceQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey | null>>({});
  const [elapsedMs, setElapsedMs] = useState(0);
  const [completedMatch, setCompletedMatch] = useState<LocalDuelMatch | null>(
    null,
  );
  const [history, setHistory] = useState<LocalDuelMatch[]>([]);

  const raceStartRef = useRef<number>(0);

  const playerName =
    preferences.profile.mode === 'named' && preferences.profile.firstName
      ? preferences.profile.firstName
      : 'Konuk Öğrenci';

  const loadHistory = async () => {
    const matches = await getAllItems('duelMatches');
    setHistory(
      [...matches].sort((a, b) =>
        (b.completedAt ?? b.createdAt).localeCompare(
          a.completedAt ?? a.createdAt,
        ),
      ),
    );
  };

  useEffect(() => {
    void loadHistory();
  }, []);

  useEffect(() => {
    if (
      subjectId !== 'all' &&
      !GRADE_SUBJECT_IDS[grade].includes(subjectId)
    ) {
      setSubjectId('all');
    }
  }, [grade, subjectId]);

  useEffect(() => {
    if (!activeMatch || completedMatch) return;
    const handle = window.setInterval(() => {
      setElapsedMs(Date.now() - raceStartRef.current);
    }, 250);
    return () => {
      window.clearInterval(handle);
    };
  }, [activeMatch, completedMatch]);

  const decodedJoinPreview = useMemo(() => {
    const trimmed = joinCode.trim();
    if (!trimmed) return null;
    return decodeDuelChallengeCode(trimmed);
  }, [joinCode]);

  const handleGenerateInviteCode = () => {
    const seed = Math.floor(
      (Date.now() + Math.random() * 100_000) % 2147483647,
    );
    const code = generateDuelChallengeCode({
      seed,
      grade,
      subjectId: subjectId === 'all' ? undefined : subjectId,
      questionCount: 10,
      creatorName: playerName,
    });
    setGeneratedCode(code);
    setCopiedCode(false);
    setErrorMsg(null);
  };

  const handleCopyCode = async (code: string) => {
    const ok = await copyText(code);
    setCopiedCode(ok);
  };

  const launchMatch = async (options: {
    useGhostBot: boolean;
    shareCode?: string;
    targetGrade: Grade;
    targetSubject?: SubjectId;
  }) => {
    setErrorMsg(null);
    setIsLaunching(true);
    try {
      const subjects = await loadGradeCurriculum(options.targetGrade);
      const pool = subjects.flatMap((s) => s.questions);
      const preset = BOT_PRESETS[botPreset];

      const { match, questions } = await createLocalDuelMatch(pool, {
        grade: options.targetGrade,
        subjectId: options.targetSubject,
        questionCount: 10,
        shareCode: options.shareCode,
        playerName,
        ghostBot: options.useGhostBot
          ? {
              name: preset.name,
              targetAccuracy: preset.targetAccuracy,
              avgTimePerQuestionMs: preset.avgTimePerQuestionMs,
            }
          : undefined,
      });

      if (questions.length === 0) {
        setErrorMsg(
          'Seçili sınıf ve ders için yeterli soru bulunamadı. Lütfen başka bir ders veya "Tüm Dersler" seçeneğini deneyin.',
        );
        return;
      }

      setActiveMatch(match);
      setRaceQuestions(questions);
      setCurrentIndex(0);
      setAnswers({});
      setCompletedMatch(null);
      raceStartRef.current = Date.now();
      setElapsedMs(0);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Düello başlatılamadı.',
      );
    } finally {
      setIsLaunching(false);
    }
  };

  const handleSelectOption = (questionId: string, key: OptionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === key ? null : key,
    }));
  };

  const handleFinishDuel = async () => {
    if (!activeMatch) return;
    const finalTimeMs = Math.max(1000, Date.now() - raceStartRef.current);
    const saved = await completeLocalDuelMatch(
      activeMatch.id,
      answers,
      finalTimeMs,
      raceQuestions,
    );
    if (saved) {
      setCompletedMatch(saved);
      recordDailyActivity(1);
      await loadHistory();
    }
  };

  const handleResetToLobby = () => {
    setActiveMatch(null);
    setCompletedMatch(null);
    setRaceQuestions([]);
    setAnswers({});
    setCurrentIndex(0);
    setElapsedMs(0);
    setCopiedCode(false);
  };

  const answeredCount = useMemo(
    () =>
      Object.values(answers).filter((v) => v !== null && v !== undefined)
        .length,
    [answers],
  );

  // -------------------------------------------------------------------------
  // Completed Head-to-Head Scoreboard
  // -------------------------------------------------------------------------
  if (completedMatch) {
    const isBotMatch = completedMatch.opponent.isBot;
    const winnerBanner = !isBotMatch
      ? {
          tone: 'ds-callout',
          title: 'Düello Turun Tamamlandı!',
          text: 'Aşağıdaki davet kodunu arkadaşına göndererek aynı 10 soruda süreni ve netini karşılaştırabilirsin.',
        }
      : completedMatch.winner === 'player'
        ? {
            tone: 'ds-callout ds-callout--success',
            title: 'Tebrikler, Düelloyu Kazandın!',
            text: `${completedMatch.opponent.name} karşısında daha yüksek performans gösterdin.`,
          }
        : completedMatch.winner === 'opponent'
          ? {
              tone: 'ds-callout ds-callout--warn',
              title: `${completedMatch.opponent.name} Önde Bitirdi`,
              text: 'Yanlış yaptığın soruları aşağıda inceleyip yeni bir hız turuyla rövanş alabilirsin.',
            }
          : {
              tone: 'ds-callout',
              title: 'Berabere!',
              text: 'Net ve süre dengesinde rakibinle eşit bitirdin.',
            };

    return (
      <article className="stack-lg ds-panel-enter">
        <header className="cluster-between">
          <div className="stack-xs">
            <h1>{meta.h1}</h1>
            <div className="cluster-sm">
              <span className="ds-course-code">
                {completedMatch.grade}. Sınıf
              </span>
              <Badge tone="neutral">
                {completedMatch.subjectId
                  ? SUBJECT_LABELS[completedMatch.subjectId]
                  : 'Karma Dersler'}
              </Badge>
              <span className="text-xs text-muted tabular-nums">
                {raceQuestions.length} Soru
              </span>
            </div>
          </div>
          <Button
            variant="primary"
            leftIcon={<IconRefresh size={15} />}
            onClick={handleResetToLobby}
          >
            Yeni Düello Başlat
          </Button>
        </header>

        <div className={winnerBanner.tone} role="status">
          <IconTrophy size={20} />
          <div>
            <strong>{winnerBanner.title}</strong>
            <p className="text-sm">{winnerBanner.text}</p>
          </div>
        </div>

        <section className="grid-2" aria-label="Karşılaştırmalı skor tablosu">
          <div className="ds-panel stack">
            <div className="cluster-between">
              <div className="stack-xs">
                <h2 className="ds-card-title">{completedMatch.player.name}</h2>
                <span className="ds-card-subtitle">Senin performansın</span>
              </div>
              {isBotMatch && completedMatch.winner === 'player' ? (
                <Badge tone="success" icon={<IconTrophy size={12} />}>
                  Kazanan
                </Badge>
              ) : (
                <Badge tone="accent">Oyuncu</Badge>
              )}
            </div>

            <div className="ds-stat-strip">
              <div className="ds-stat-item">
                <span className="ds-stat-label">Doğru</span>
                <span className="ds-stat-value tabular-nums">
                  {completedMatch.player.score} / {raceQuestions.length}
                </span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">YKS Net</span>
                <span className="ds-stat-value tabular-nums">
                  {completedMatch.player.net}
                </span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">Süre</span>
                <span className="ds-stat-value tabular-nums">
                  {formatDurationMs(completedMatch.player.totalTimeMs)}
                </span>
              </div>
            </div>
          </div>

          <div className="ds-panel stack">
            <div className="cluster-between">
              <div className="stack-xs">
                <h2 className="ds-card-title">
                  {completedMatch.opponent.name}
                </h2>
                <span className="ds-card-subtitle">
                  {isBotMatch
                    ? 'Kalibre edilmiş hayalet bot'
                    : 'Davet kodu ile yarışan arkadaş'}
                </span>
              </div>
              {isBotMatch && completedMatch.winner === 'opponent' ? (
                <Badge tone="warn" icon={<IconTrophy size={12} />}>
                  Kazanan
                </Badge>
              ) : (
                <Badge tone="neutral">
                  {isBotMatch ? 'Hayalet Bot' : 'Davet Bekliyor'}
                </Badge>
              )}
            </div>

            {isBotMatch ? (
              <div className="ds-stat-strip">
                <div className="ds-stat-item">
                  <span className="ds-stat-label">Doğru</span>
                  <span className="ds-stat-value tabular-nums">
                    {completedMatch.opponent.score} / {raceQuestions.length}
                  </span>
                </div>
                <div className="ds-stat-item">
                  <span className="ds-stat-label">YKS Net</span>
                  <span className="ds-stat-value tabular-nums">
                    {completedMatch.opponent.net}
                  </span>
                </div>
                <div className="ds-stat-item">
                  <span className="ds-stat-label">Süre</span>
                  <span className="ds-stat-value tabular-nums">
                    {formatDurationMs(completedMatch.opponent.totalTimeMs)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="stack-sm">
                <p className="text-sm text-muted">
                  Aynı 10 soruyu çözmesi için davet kodunu arkadaşına gönder:
                </p>
                <code style={{ wordBreak: 'break-all' }}>
                  {completedMatch.shareCode}
                </code>
                <div>
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={copiedCode ? <IconCheck size={14} /> : undefined}
                    onClick={() => void handleCopyCode(completedMatch.shareCode)}
                  >
                    {copiedCode ? 'Kod Kopyalandı' : 'Davet Kodunu Kopyala'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Answer Review Ledger */}
        <section
          aria-labelledby="duello-cevap-baslik"
          className="ds-panel stack-sm"
        >
          <h2 id="duello-cevap-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Soru Bazlı Karşılaştırma
          </h2>
          <div className="ds-ledger">
            {raceQuestions.map((q, idx) => {
              const pAns = completedMatch.player.answers[q.id] ?? null;
              const bAns = completedMatch.opponent.answers[q.id] ?? null;
              const pOk = pAns === q.correctKey;
              return (
                <div
                  key={q.id}
                  className="ds-ledger-row"
                  style={{ flexWrap: 'wrap' }}
                >
                  <div
                    className="stack-xs min-w-0"
                    style={{ flex: '1 1 20rem' }}
                  >
                    <div className="cluster-sm">
                      <span className="ds-course-code tabular-nums">
                        #{idx + 1}
                      </span>
                      <span className="text-xs text-muted">
                        {SUBJECT_LABELS[q.subjectId]} · {q.kazanimCode}
                      </span>
                    </div>
                    <span>{q.stem}</span>
                  </div>
                  <div className="cluster-sm" style={{ flexShrink: 0 }}>
                    <Badge
                      tone={
                        pAns === null
                          ? 'neutral'
                          : pOk
                            ? 'success'
                            : 'danger'
                      }
                    >
                      Sen: {pAns ?? 'Boş'}
                    </Badge>
                    <Badge tone="accent">Doğru: {q.correctKey}</Badge>
                    {isBotMatch ? (
                      <Badge
                        tone={
                          bAns === null
                            ? 'neutral'
                            : bAns === q.correctKey
                              ? 'success'
                              : 'danger'
                        }
                      >
                        Bot: {bAns ?? 'Boş'}
                      </Badge>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // Active 10-Question Timed Race (with .ds-option-btn & .ds-option-key)
  // -------------------------------------------------------------------------
  if (activeMatch && raceQuestions.length > 0) {
    const currentQ = raceQuestions[currentIndex];
    const selectedKey = answers[currentQ.id] ?? null;
    const progressPct = Math.round(
      ((currentIndex + 1) / raceQuestions.length) * 100,
    );

    return (
      <article className="stack-lg ds-panel-enter">
        <header className="cluster-between">
          <div className="stack-xs">
            <h1>{meta.h1}</h1>
            <div className="cluster-sm">
              <span className="ds-course-code">{activeMatch.grade}. Sınıf</span>
              <Badge tone="neutral">
                {activeMatch.subjectId
                  ? SUBJECT_LABELS[activeMatch.subjectId]
                  : 'Karma Dersler'}
              </Badge>
              <Badge tone="accent" icon={<IconSwords size={12} />}>
                {activeMatch.opponent.name}
              </Badge>
            </div>
          </div>

          <div className="cluster-sm">
            <Badge
              tone="accent"
              size="md"
              icon={<IconClock size={14} />}
              className="tabular-nums"
            >
              {formatDurationMs(elapsedMs)}
            </Badge>
            <Button variant="ghost" size="sm" onClick={handleResetToLobby}>
              Vazgeç
            </Button>
          </div>
        </header>

        {/* Progress & Quick Jump Pills */}
        <div className="ds-panel stack-sm">
          <div className="cluster-between text-sm tabular-nums">
            <strong>
              Soru {currentIndex + 1} / {raceQuestions.length}
            </strong>
            <span className="text-muted">
              İşaretlenen: {answeredCount} / {raceQuestions.length}
            </span>
          </div>
          <div className="ds-progress">
            <div className="ds-progress-track">
              <div
                className="ds-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
          <div
            className="ds-unit-pills"
            role="navigation"
            aria-label="Soru geçişleri"
          >
            {raceQuestions.map((q, idx) => {
              const isAnswered = Boolean(answers[q.id]);
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  className={[
                    'ds-unit-pill',
                    isCurrent ? 'is-active' : isAnswered ? 'is-done' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Stage Panel */}
        <section className="ds-panel stack">
          <div className="cluster-between">
            <div className="cluster-sm">
              <span className="ds-course-code tabular-nums">
                Soru {currentIndex + 1}
              </span>
              <Badge tone="neutral">{SUBJECT_LABELS[currentQ.subjectId]}</Badge>
            </div>
            <span className="ds-course-code">{currentQ.kazanimCode}</span>
          </div>

          <p className="reading-surface">{currentQ.stem}</p>

          {currentQ.svgDiagram ? (
            <SvgStage svg={currentQ.svgDiagram} maxHeight={260} />
          ) : null}

          <div className="stack-xs" role="group" aria-label="Seçenekler">
            {currentQ.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isSelected}
                  data-state={isSelected ? 'selected' : undefined}
                  className="ds-option-btn"
                  onClick={() => handleSelectOption(currentQ.id, opt.key)}
                >
                  <span className="ds-option-key" aria-hidden="true">
                    {opt.key}
                  </span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div
            className="cluster-between"
            style={{
              paddingTop: 'var(--space-3)',
              borderTop: '1px solid var(--border)',
            }}
          >
            <Button
              variant="outline"
              disabled={currentIndex === 0}
              leftIcon={<IconArrowLeft size={15} />}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              Önceki Soru
            </Button>

            <div className="cluster-sm">
              {currentIndex < raceQuestions.length - 1 ? (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => void handleFinishDuel()}
                  >
                    Şimdi Bitir ({answeredCount}/{raceQuestions.length})
                  </Button>
                  <Button
                    variant="primary"
                    rightIcon={<IconArrowRight size={15} />}
                    onClick={() =>
                      setCurrentIndex((i) =>
                        Math.min(raceQuestions.length - 1, i + 1),
                      )
                    }
                  >
                    Sonraki Soru
                  </Button>
                </>
              ) : (
                <Button
                  variant="primary"
                  leftIcon={<IconCheck size={16} />}
                  onClick={() => void handleFinishDuel()}
                >
                  Düelloyu Bitir ve Sonucu Gör
                </Button>
              )}
            </div>
          </div>
        </section>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // Lobby + Match History Ledger
  // -------------------------------------------------------------------------
  const gradeSubjects = GRADE_SUBJECT_IDS[grade];

  const botTabContent = (
    <div className="ds-panel stack ds-panel-enter">
      <div className="stack-xs">
        <h2 className="ds-card-title">
          Hayalet Bota Karşı 10 Soruluk Hız Düellosu
        </h2>
        <p className="ds-card-subtitle">
          Aynı 10 soruda hedef doğruluk ve hıza kalibre edilmiş yerel botla
          yarışın.
        </p>
      </div>

      <div className="grid-2">
        <div className="ds-field">
          <span className="ds-label">Sınıf</span>
          <div
            className="ds-segmented ds-segmented--full"
            role="group"
            aria-label="Bot maçı sınıf seçimi"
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
          <label htmlFor="duel-bot-subject" className="ds-label">
            Ders Kapsamı
          </label>
          <select
            id="duel-bot-subject"
            className="ds-select"
            value={subjectId}
            onChange={(e) =>
              setSubjectId(e.target.value as SubjectId | 'all')
            }
          >
            <option value="all">Tüm Dersler (Karma)</option>
            {gradeSubjects.map((subId) => (
              <option key={subId} value={subId}>
                {SUBJECT_LABELS[subId]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="stack-xs">
        <span className="ds-label">Bot Zorluğu ve Hızı</span>
        <div className="grid-3">
          {(Object.keys(BOT_PRESETS) as BotPresetId[]).map((presetKey) => {
            const preset = BOT_PRESETS[presetKey];
            const isSelected = botPreset === presetKey;
            const icon =
              presetKey === 'caylak' ? (
                <IconZap size={16} />
              ) : presetKey === 'dengeli' ? (
                <IconFlame size={16} />
              ) : (
                <IconTrophy size={16} />
              );
            return (
              <button
                key={presetKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setBotPreset(presetKey)}
                className="ds-card ds-card--pad-sm ds-card--interactive"
                style={{
                  textAlign: 'start',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent)' : undefined,
                  backgroundColor: isSelected
                    ? 'var(--accent-soft)'
                    : undefined,
                }}
              >
                <div className="stack-xs">
                  <div className="cluster-sm">
                    <span
                      style={{
                        color: isSelected
                          ? 'var(--accent)'
                          : 'var(--text-muted)',
                      }}
                    >
                      {icon}
                    </span>
                    <strong>{preset.label}</strong>
                  </div>
                  <span className="text-xs text-muted">
                    {preset.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <Button
          variant="primary"
          isLoading={isLaunching}
          leftIcon={<IconPlay size={16} />}
          onClick={() =>
            void launchMatch({
              useGhostBot: true,
              targetGrade: grade,
              targetSubject: subjectId === 'all' ? undefined : subjectId,
            })
          }
        >
          Hayalet Bot Maçını Başlat
        </Button>
      </div>
    </div>
  );

  const createTabContent = (
    <div className="ds-panel stack ds-panel-enter">
      <div className="stack-xs">
        <h2 className="ds-card-title">
          Arkadaşın İçin Deterministik Davet Kodu Oluştur
        </h2>
        <p className="ds-card-subtitle">
          Sunucu gerekmez: Aynı kodu kullanan herkes tam olarak aynı 10 soruyla
          karşılaşır.
        </p>
      </div>

      <div className="grid-2">
        <div className="ds-field">
          <span className="ds-label">Sınıf</span>
          <div
            className="ds-segmented ds-segmented--full"
            role="group"
            aria-label="Davet kodu sınıf seçimi"
          >
            {([9, 10, 11] as const).map((g) => (
              <button
                key={g}
                type="button"
                className="ds-segmented-btn"
                aria-pressed={grade === g}
                onClick={() => {
                  setGrade(g);
                  setGeneratedCode('');
                }}
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>

        <div className="ds-field">
          <label htmlFor="duel-create-subject" className="ds-label">
            Ders
          </label>
          <select
            id="duel-create-subject"
            className="ds-select"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value as SubjectId | 'all');
              setGeneratedCode('');
            }}
          >
            <option value="all">Tüm Dersler (Karma)</option>
            {gradeSubjects.map((subId) => (
              <option key={subId} value={subId}>
                {SUBJECT_LABELS[subId]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {generatedCode ? (
        <div className="ds-callout ds-callout--success">
          <IconCheck size={18} />
          <div className="stack-xs" style={{ width: '100%' }}>
            <strong>Davet Kodun Hazır:</strong>
            <code style={{ wordBreak: 'break-all' }}>{generatedCode}</code>
            <div>
              <Button
                size="sm"
                variant="outline"
                leftIcon={copiedCode ? <IconCheck size={14} /> : undefined}
                onClick={() => void handleCopyCode(generatedCode)}
              >
                {copiedCode ? 'Panoya Kopyalandı' : 'Kodu Kopyala'}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted">
          Sınıf ve ders seçtikten sonra yeni davet kodu üretip arkadaşınızla
          paylaşın; ikiniz de aynı 10 soruda yarışın.
        </p>
      )}

      <div className="cluster-sm">
        <Button
          variant="outline"
          leftIcon={<IconRefresh size={15} />}
          onClick={handleGenerateInviteCode}
        >
          Yeni Davet Kodu Üret
        </Button>
        {generatedCode ? (
          <Button
            variant="primary"
            isLoading={isLaunching}
            leftIcon={<IconPlay size={15} />}
            onClick={() =>
              void launchMatch({
                useGhostBot: false,
                shareCode: generatedCode,
                targetGrade: grade,
                targetSubject: subjectId === 'all' ? undefined : subjectId,
              })
            }
          >
            Bu Kodla Yarışı Başlat
          </Button>
        ) : null}
      </div>
    </div>
  );

  const joinTabContent = (
    <div className="ds-panel stack ds-panel-enter">
      <div className="stack-xs">
        <h2 className="ds-card-title">Arkadaşının Davet Koduyla Katıl</h2>
        <p className="ds-card-subtitle">
          <code>DUEL-v1-</code> ile başlayan kodu yapıştırarak aynı 10 soruyu
          çözün.
        </p>
      </div>

      <div className="ds-field">
        <label htmlFor="duel-join-input" className="ds-label">
          Davet Kodu
        </label>
        <input
          id="duel-join-input"
          type="text"
          className="ds-input"
          placeholder="DUEL-v1-..."
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
        />
        <span className="ds-hint">
          Kod tamamen tarayıcınızda çözülür; sunucuya gönderilmez.
        </span>
      </div>

      {joinCode.trim().length > 0 ? (
        decodedJoinPreview ? (
          <div className="ds-callout ds-callout--success">
            <IconCheck size={18} />
            <div className="stack-xs">
              <strong>Geçerli Davet Kodu Doğrulandı</strong>
              <span className="text-sm">
                {decodedJoinPreview.grade}. Sınıf ·{' '}
                {decodedJoinPreview.subjectId
                  ? SUBJECT_LABELS[decodedJoinPreview.subjectId]
                  : 'Karma Dersler'}{' '}
                · {decodedJoinPreview.questionCount} Soru
                {decodedJoinPreview.creatorName
                  ? ` · Oluşturan: ${decodedJoinPreview.creatorName}`
                  : ''}
              </span>
            </div>
          </div>
        ) : (
          <div className="ds-callout ds-callout--danger" role="alert">
            <IconAlertTriangle size={18} />
            <div>
              Geçersiz kod formatı. Kodun <code>DUEL-v1-</code> ile başladığından
              ve eksiksiz kopyalandığından emin olun.
            </div>
          </div>
        )
      ) : null}

      <div>
        <Button
          variant="primary"
          disabled={!decodedJoinPreview}
          isLoading={isLaunching}
          leftIcon={<IconSwords size={15} />}
          onClick={() => {
            if (!decodedJoinPreview) return;
            void launchMatch({
              useGhostBot: false,
              shareCode: joinCode.trim(),
              targetGrade: decodedJoinPreview.grade,
              targetSubject: decodedJoinPreview.subjectId,
            });
          }}
        >
          Düelloya Başla
        </Button>
      </div>
    </div>
  );

  return (
    <article className="stack-lg">
      <header className="stack-xs">
        <div className="cluster-between">
          <h1>{meta.h1}</h1>
          <Badge tone="accent" icon={<IconSwords size={13} />}>
            10 Soru · Çevrimdışı Eşleşme
          </Badge>
        </div>
        <p className="text-muted prose">
          Arkadaşınızla aynı 10 soruda yarışmak için paylaşılabilir kod üretin,
          gelen kodu yapıştırın ya da hızınızı ölçen hayalet botlarla anında
          karşılaşın.
        </p>
      </header>

      {errorMsg ? (
        <div className="ds-callout ds-callout--danger" role="alert">
          <IconAlertTriangle size={18} />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <Tabs
        ariaLabel="Düello modu seçimi"
        value={lobbyMode}
        onChange={(id) => setLobbyMode(id as LobbyMode)}
        items={[
          {
            id: 'bot',
            label: 'Hayalet Bot Maçı',
            icon: <IconZap size={15} />,
            content: botTabContent,
          },
          {
            id: 'create',
            label: 'Davet Kodu Oluştur',
            icon: <IconSwords size={15} />,
            content: createTabContent,
          },
          {
            id: 'join',
            label: 'Koda Katıl',
            icon: <IconTrophy size={15} />,
            content: joinTabContent,
          },
        ]}
      />

      {/* Past Duel Matches Ledger */}
      <section
        aria-labelledby="duello-gecmis-baslik"
        className="ds-panel stack-sm"
      >
        <div className="cluster-between">
          <h2 id="duello-gecmis-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Geçmiş Düello Kayıtları
          </h2>
          <span className="ds-course-code tabular-nums">
            {history.length} maç
          </span>
        </div>

        {history.length === 0 ? (
          <EmptyState
            compact
            icon={<IconSwords size={22} />}
            title="Henüz tamamlanmış düello maçı yok"
            description="İlk hız düellonuzu bitirdiğinizde net, süre ve galibiyet geçmişiniz cihazınızda saklanır."
          />
        ) : (
          <div className="ds-ledger">
            {history.slice(0, 15).map((match) => (
              <div
                key={match.id}
                className="ds-ledger-row"
                style={{ flexWrap: 'wrap' }}
              >
                <div className="stack-xs min-w-0">
                  <div className="cluster-sm">
                    <span className="ds-course-code">{match.grade}. Sınıf</span>
                    <strong>
                      {match.subjectId
                        ? SUBJECT_LABELS[match.subjectId]
                        : 'Karma'}
                    </strong>
                    <span className="text-xs text-muted">
                      vs {match.opponent.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted tabular-nums">
                    {formatDate(match.completedAt ?? match.createdAt)}
                  </span>
                </div>

                <div className="cluster-sm tabular-nums">
                  <span className="text-xs text-muted">
                    Sen: {match.player.net} net (
                    {formatDurationMs(match.player.totalTimeMs)})
                  </span>
                  {match.opponent.isBot ? (
                    <span className="text-xs text-muted">
                      Bot: {match.opponent.net} net
                    </span>
                  ) : null}
                  {match.status !== 'completed' ? (
                    <Badge tone="neutral">Yarım Kaldı</Badge>
                  ) : !match.opponent.isBot ? (
                    <Badge tone="accent">Kod Paylaşıldı</Badge>
                  ) : match.winner === 'player' ? (
                    <Badge tone="success" icon={<IconTrophy size={12} />}>
                      Galibiyet
                    </Badge>
                  ) : match.winner === 'opponent' ? (
                    <Badge tone="warn">Mağlubiyet</Badge>
                  ) : (
                    <Badge tone="neutral">Berabere</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

export default DuelPage;
