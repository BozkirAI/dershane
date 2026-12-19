import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  IconAlertTriangle,
  IconArrowUpRight,
  IconCheck,
  IconDownload,
  IconPalette,
  IconPlay,
  IconRefresh,
  IconSettings,
  IconShield,
  IconTrash,
  IconUpload,
  IconUser,
  IconVolume,
  IconVolumeOff,
  IconZap,
  Modal,
  ThemeSwitcher,
} from '../components/ui';
import {
  ALARM_TRACKS,
  AMBIENT_TRACKS,
  AUDIO_CATALOG,
} from '../data/audioCatalog';
import {
  clearCurriculumMemoryCache,
  getLoadedGradesInCache,
} from '../data/curriculum/loader';
import {
  ByokRateLimitError,
  callByokCompletion,
  fetchOpenRouterFreeModels,
  getCachedOpenRouterFreeModels,
  OPENROUTER_AUTO_FREE_MODEL,
  OPENROUTER_CHAT_URL,
  pickNextFreeFallbackModel,
} from '../engines/byokAi';
import { useStorage } from '../hooks';
import { usePageSeo } from '../seo';
import { getLocalStorageUsageBytes, type BackupRestoreMode } from '../storage';
import type {
  AnimationMode,
  ByokAiConfig,
  Grade,
  OpenRouterFreeModel,
  ReadingScale,
  Track,
} from '../types';

const TRACK_LABELS: Record<Track, string> = {
  ortak: 'Ortak',
  sayisal: 'Sayısal (MF)',
  esit_agirlik: 'Eşit Ağırlık',
  sozel: 'Sözel (TS)',
};

const PROVIDER_DEFAULTS: Record<
  ByokAiConfig['provider'],
  { endpoint: string; model: string; hint: string }
> = {
  none: {
    endpoint: '',
    model: '',
    hint: 'Yapay zekâ entegrasyonu kapalı. Tüm çalışma araçları tamamen çevrimdışı çalışır.',
  },
  openrouter: {
    endpoint: OPENROUTER_CHAT_URL,
    model: OPENROUTER_AUTO_FREE_MODEL.id,
    hint: 'OpenRouter ücretsiz (:free) modellerini otomatik filtreler. Kredi kartı gerekmez; anahtarın yalnızca tarayıcında kalır.',
  },
  gemini: {
    endpoint: 'https://generativelanguage.googleapis.com/v1beta',
    model: 'gemini-2.5-flash',
    hint: 'Google AI Studio API anahtarınız yalnızca bu tarayıcıda saklanır.',
  },
  openai_compatible: {
    endpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-4o-mini',
    hint: 'OpenAI veya uyumlu uç nokta (OpenRouter, Groq, vLLM vb.) desteklenir.',
  },
  ollama: {
    endpoint: 'http://localhost:11434/api/chat',
    model: 'llama3.2',
    hint: 'Kendi bilgisayarınızda çalışan yerel Ollama sunucusu; API anahtarı gerekmez.',
  },
};

const MAX_LOCAL_STORAGE_KB = 5120;

export function SettingsPage() {
  const meta = usePageSeo('/ayarlar');
  const {
    preferences,
    updatePreferences,
    setTheme,
    setAnimationMode,
    setReadingScale,
    setUserProfile,
    upgradeGuestToNamed,
    storageUsageBytes,
    resetProgressOnly,
    resetAllLocalData,
    importJsonBackup,
    downloadBackup,
    isBusy,
    lastImportResult,
  } = useStorage();

  // Guest upgrade form
  const [upgradeFirstName, setUpgradeFirstName] = useState('');
  const [upgradeLastName, setUpgradeLastName] = useState('');
  const [upgradeSchool, setUpgradeSchool] = useState('');
  const [upgradeError, setUpgradeError] = useState<string | null>(null);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);

  // Profile edit form
  const [firstName, setFirstName] = useState(preferences.profile.firstName);
  const [lastName, setLastName] = useState(preferences.profile.lastName ?? '');
  const [school, setSchool] = useState(preferences.profile.school ?? '');
  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [track, setTrack] = useState<Track>(preferences.selectedTrack);

  // Memory cache state
  const [cachedGrades, setCachedGrades] = useState<Grade[]>(() =>
    getLoadedGradesInCache(),
  );
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);
  const [liveStorageBytes, setLiveStorageBytes] = useState<number>(
    storageUsageBytes,
  );

  // BYOK AI state
  const [aiProvider, setAiProvider] = useState<ByokAiConfig['provider']>(
    preferences.byokAi.provider,
  );
  const [aiEndpoint, setAiEndpoint] = useState(
    preferences.byokAi.endpoint ?? '',
  );
  const [aiModel, setAiModel] = useState(preferences.byokAi.model ?? '');
  const [aiKey, setAiKey] = useState(preferences.byokAi.apiKey ?? '');
  const [showApiKey, setShowApiKey] = useState(false);
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [freeModels, setFreeModels] = useState<OpenRouterFreeModel[]>(() =>
    getCachedOpenRouterFreeModels(),
  );
  const [loadingFreeModels, setLoadingFreeModels] = useState(false);
  const [freeModelsError, setFreeModelsError] = useState<string | null>(null);
  const [testPrompt, setTestPrompt] = useState(
    '9. sınıf üslü sayılar kuralını tek cümleyle özetle.',
  );
  const [testBusy, setTestBusy] = useState(false);
  const [testResult, setTestResult] = useState<{
    model: string;
    reply: string;
    latencyMs: number;
  } | null>(null);
  const [testError, setTestError] = useState<string | null>(null);
  const [testRateLimitedModel, setTestRateLimitedModel] = useState<
    string | null
  >(null);

  // Backup & Reset state
  const [restoreMode, setRestoreMode] = useState<BackupRestoreMode>('merge');
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const [confirmResetModal, setConfirmResetModal] = useState<
    null | 'progress' | 'all'
  >(null);

  const importFileInputRef = useRef<HTMLInputElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setFirstName(preferences.profile.firstName);
    setLastName(preferences.profile.lastName ?? '');
    setSchool(preferences.profile.school ?? '');
    setGrade(preferences.selectedGrade);
    setTrack(preferences.selectedTrack);
    setAiProvider(preferences.byokAi.provider);
    setAiEndpoint(preferences.byokAi.endpoint ?? '');
    setAiModel(preferences.byokAi.model ?? '');
    setAiKey(preferences.byokAi.apiKey ?? '');
    setLiveStorageBytes(getLocalStorageUsageBytes());
  }, [preferences]);

  useEffect(() => {
    return () => {
      if (previewAudioRef.current) {
        try {
          previewAudioRef.current.pause();
          previewAudioRef.current.currentTime = 0;
        } catch {
          // ignore
        }
        previewAudioRef.current = null;
      }
    };
  }, []);

  const playPreviewTrack = (trackId: string, volume: number) => {
    if (preferences.audioMuted || typeof Audio === 'undefined') return;
    if (previewAudioRef.current) {
      try {
        previewAudioRef.current.pause();
        previewAudioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
    }
    const found = AUDIO_CATALOG.find((t) => t.id === trackId);
    if (!found) return;
    try {
      const audio = new Audio(found.src);
      audio.volume = Math.max(0, Math.min(1, volume));
      audio.loop = false;
      previewAudioRef.current = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // ignore autoplay error
        });
      }
    } catch {
      // ignore
    }
  };

  const handleUpgradeGuest = (event: FormEvent) => {
    event.preventDefault();
    setUpgradeError(null);
    setProfileNotice(null);
    const trimmed = upgradeFirstName.trim();
    if (!trimmed) {
      setUpgradeError('İsimli profile yükseltmek için ad alanı zorunludur.');
      return;
    }
    try {
      upgradeGuestToNamed(
        trimmed,
        upgradeLastName.trim() || undefined,
        upgradeSchool.trim() || undefined,
      );
      setUpgradeFirstName('');
      setUpgradeLastName('');
      setUpgradeSchool('');
      setProfileNotice(
        'Konuk profiliniz isimli profile yükseltildi. Tüm ilerleme ve kayıtlarınız korundu.',
      );
    } catch (err) {
      setUpgradeError(
        err instanceof Error ? err.message : 'Profil yükseltilemedi.',
      );
    }
  };

  const handleSaveProfile = (event: FormEvent) => {
    event.preventDefault();
    setProfileNotice(null);
    if (preferences.profile.mode === 'named' && !firstName.trim()) {
      setProfileNotice('Ad alanı boş bırakılamaz.');
      return;
    }
    setUserProfile({
      firstName:
        preferences.profile.mode === 'named'
          ? firstName.trim()
          : preferences.profile.firstName,
      lastName: lastName.trim() || undefined,
      school: school.trim() || undefined,
    });
    updatePreferences({
      selectedGrade: grade,
      selectedTrack: grade === 11 ? track : 'ortak',
    });
    setProfileNotice('Profil ve sınıf tercihleri kaydedildi.');
  };

  const handleClearCurriculumCache = () => {
    clearCurriculumMemoryCache();
    setCachedGrades(getLoadedGradesInCache());
    setCacheNotice(
      'Bellekte tutulan müfredat önbelleği temizlendi. Bir sonraki ders ziyaretinde yalnızca ilgili sınıf yeniden yüklenir.',
    );
  };

  const handleProviderChange = (nextProvider: ByokAiConfig['provider']) => {
    setAiProvider(nextProvider);
    const defaults = PROVIDER_DEFAULTS[nextProvider];
    setAiEndpoint(defaults.endpoint);
    setAiModel(defaults.model);
    setFreeModelsError(null);
  };

  const handleFetchOpenRouterFreeModels = async () => {
    setLoadingFreeModels(true);
    setFreeModelsError(null);
    setAiNotice(null);
    try {
      const models = await fetchOpenRouterFreeModels();
      setFreeModels(models);
      if (!aiModel || !models.some((m) => m.id === aiModel)) {
        setAiModel(OPENROUTER_AUTO_FREE_MODEL.id);
      }
      setAiNotice(
        `${models.length} ücretsiz (:free) OpenRouter modeli getirildi ve yerel önbelleğe alındı.`,
      );
    } catch (err) {
      setFreeModelsError(
        err instanceof Error
          ? err.message
          : 'OpenRouter ücretsiz model listesi alınamadı.',
      );
    } finally {
      setLoadingFreeModels(false);
    }
  };

  const handleSaveAiConfig = (event: FormEvent) => {
    event.preventDefault();
    updatePreferences({
      byokAi: {
        provider: aiProvider,
        endpoint: aiEndpoint.trim(),
        model: aiModel.trim(),
        apiKey: aiKey.trim(),
      },
    });
    setAiNotice(
      'Yapay zekâ ayarları yalnızca bu cihazın localStorage alanına kaydedildi.',
    );
  };

  const handleTestByok = async (overrideModel?: string) => {
    setTestError(null);
    setTestResult(null);
    setTestRateLimitedModel(null);

    if (aiProvider === 'none') {
      setTestError('Test etmek için önce yukarıdan bir sağlayıcı seçmelisin.');
      return;
    }

    const cleanPrompt = testPrompt.trim();
    if (!cleanPrompt) {
      setTestError('Test için kısa bir mesaj yazmalısın.');
      return;
    }

    setTestBusy(true);
    const startedAt = performance.now();
    try {
      const res = await callByokCompletion(
        {
          provider: aiProvider,
          endpoint: aiEndpoint.trim(),
          model: aiModel.trim(),
          apiKey: aiKey.trim(),
        },
        'Kısa ve net Türkçe yanıt veren bir lise ders yardımcısısın.',
        cleanPrompt,
        undefined,
        overrideModel,
      );
      setTestResult({
        model: res.model,
        reply: res.text.trim() || '(Boş yanıt döndü)',
        latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
      });
    } catch (err) {
      if (err instanceof ByokRateLimitError) {
        setTestRateLimitedModel(
          err.model ?? (aiModel.trim() || OPENROUTER_AUTO_FREE_MODEL.id),
        );
      }
      setTestError(
        err instanceof Error ? err.message : 'Bağlantı testi başarısız oldu.',
      );
    } finally {
      setTestBusy(false);
    }
  };

  const handleExportBackup = async () => {
    setBackupNotice(null);
    const payload = await downloadBackup();
    setBackupNotice(
      `Yedek indirildi (${payload.stats.totalRecords} kayıt + tüm tercihler).`,
    );
  };

  const handleImportFileChange = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBackupNotice(null);
    try {
      const text = await file.text();
      const result = await importJsonBackup(text, restoreMode);
      if (result.success) {
        setBackupNotice(
          `Yedek ${result.mode === 'merge' ? 'birleştirilerek' : 'üzerine yazılarak'} geri yüklendi (${result.importedRecords} kayıt işlendi).`,
        );
      } else {
        setBackupNotice(`Geri yükleme başarısız: ${result.errors.join(' ')}`);
      }
    } finally {
      event.target.value = '';
    }
  };

  const handleConfirmReset = async () => {
    if (!confirmResetModal) return;
    const mode = confirmResetModal;
    setConfirmResetModal(null);
    if (mode === 'progress') {
      await resetProgressOnly();
      setBackupNotice(
        'Yalnızca çalışma ilerlemesi ve IndexedDB kayıtları sıfırlandı. Tema ve profil ayarlarınız korundu.',
      );
    } else {
      await resetAllLocalData();
      setBackupNotice(
        'Tüm yerel veriler ve tercihler fabrika ayarlarına sıfırlandı.',
      );
    }
    setLiveStorageBytes(getLocalStorageUsageBytes());
  };

  const usedKb = Math.round((liveStorageBytes / 1024) * 10) / 10;
  const storagePercent = Math.min(
    100,
    Math.max(1, Math.round((usedKb / MAX_LOCAL_STORAGE_KB) * 100)),
  );

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="stack-xs">
        <div className="cluster-between">
          <h1>{meta.h1}</h1>
          <Badge tone="success" dot icon={<IconSettings size={13} />}>
            %100 Yerel Depolama
          </Badge>
        </div>
        <p className="text-muted prose">
          Göz yormayan temanızı seçin, profilinizi yönetin, düşük RAM ve
          erişilebilirlik ayarlarını düzenleyin; tüm verilerinizi tek tıkla JSON
          olarak yedekleyin.
        </p>
      </header>

      {/* 1. 15 Eye-Friendly Themes */}
      <section aria-labelledby="tema-ayar-baslik" className="ds-panel stack">
        <div className="cluster-between">
          <div className="stack-xs">
            <div className="cluster-sm">
              <IconPalette size={18} />
              <h2 id="tema-ayar-baslik" style={{ fontSize: 'var(--text-lg)' }}>
                17 Çalışma Teması
              </h2>
            </div>
            <p className="text-xs text-muted">
              Saf Beyaz ve Saf Siyah (OLED) dahil 8 açık ve 9 koyu tema arasından anlık
              önizlemeyle seçin.
            </p>
          </div>
          <span className="ds-course-code">17 Tema</span>
        </div>

        <ThemeSwitcher
          variant="inline"
          value={preferences.themeId}
          onChange={(nextTheme) => setTheme(nextTheme)}
        />
      </section>

      {/* 2. Profile & Guest Upgrade */}
      <section aria-labelledby="profil-ayar-baslik" className="stack">
        {preferences.profile.mode === 'guest' ? (
          <div className="ds-urgent-banner stack">
            <div className="stack-xs" style={{ width: '100%' }}>
              <div className="cluster-sm">
                <IconUser size={18} style={{ color: 'var(--accent)' }} />
                <h2 style={{ fontSize: 'var(--text-lg)' }}>
                  İsimli Profile Yükselt (İlerleme Korunur)
                </h2>
              </div>
              <p className="text-sm text-muted">
                Şu anda Konuk modundasınız. Adınızı ekleyerek çalışma karnenizi
                ve yedeklerinizi kişiselleştirin; çözdüğünüz tüm sorular ve hata
                kutunuz aynen kalır.
              </p>
            </div>

            <form
              className="stack-sm"
              style={{ width: '100%' }}
              onSubmit={handleUpgradeGuest}
            >
              <div className="grid-3">
                <div className="ds-field">
                  <label htmlFor="upgrade-first-name" className="ds-label">
                    Ad (Zorunlu)
                  </label>
                  <input
                    id="upgrade-first-name"
                    type="text"
                    className="ds-input"
                    required
                    maxLength={60}
                    aria-invalid={upgradeError ? 'true' : undefined}
                    aria-describedby={upgradeError ? 'upgrade-first-name-error' : undefined}
                    placeholder="Örn: Deniz"
                    value={upgradeFirstName}
                    onChange={(e) => setUpgradeFirstName(e.target.value)}
                  />
                </div>
                <div className="ds-field">
                  <label htmlFor="upgrade-last-name" className="ds-label">
                    Soyad (İsteğe bağlı)
                  </label>
                  <input
                    id="upgrade-last-name"
                    type="text"
                    className="ds-input"
                    maxLength={60}
                    placeholder="İsteğe bağlı"
                    value={upgradeLastName}
                    onChange={(e) => setUpgradeLastName(e.target.value)}
                  />
                </div>
                <div className="ds-field">
                  <label htmlFor="upgrade-school" className="ds-label">
                    Okul (İsteğe bağlı)
                  </label>
                  <input
                    id="upgrade-school"
                    type="text"
                    className="ds-input"
                    maxLength={100}
                    placeholder="Örn: Atatürk Fen Lisesi"
                    value={upgradeSchool}
                    onChange={(e) => setUpgradeSchool(e.target.value)}
                  />
                </div>
              </div>

              {upgradeError ? (
                <p id="upgrade-first-name-error" className="ds-error" role="alert">
                  {upgradeError}
                </p>
              ) : null}

              <div>
                <Button
                  type="submit"
                  variant="primary"
                  leftIcon={<IconUser size={15} />}
                >
                  İsimli Profile Yükselt
                </Button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="ds-panel stack">
          <div className="cluster-between">
            <div className="stack-xs">
              <div className="cluster-sm">
                <IconUser size={18} />
                <h2
                  id="profil-ayar-baslik"
                  style={{ fontSize: 'var(--text-lg)' }}
                >
                  Profil ve Sınıf Bilgileri
                </h2>
              </div>
              <p className="text-xs text-muted">
                Anadolu ve Fen Lisesi sınıf düzeyinizi ve 11. sınıf alan
                tercihinizi belirleyin.
              </p>
            </div>
            <Badge
              tone={preferences.profile.mode === 'named' ? 'accent' : 'neutral'}
            >
              {preferences.profile.mode === 'named'
                ? 'İsimli Profil'
                : 'Konuk Modu'}
            </Badge>
          </div>

          <form className="stack-sm" onSubmit={handleSaveProfile}>
            <div className="grid-3">
              <div className="ds-field">
                <label htmlFor="profile-first-name" className="ds-label">
                  Ad
                </label>
                <input
                  id="profile-first-name"
                  type="text"
                  className="ds-input"
                  maxLength={60}
                  disabled={preferences.profile.mode === 'guest'}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="ds-field">
                <label htmlFor="profile-last-name" className="ds-label">
                  Soyad (İsteğe bağlı)
                </label>
                <input
                  id="profile-last-name"
                  type="text"
                  className="ds-input"
                  maxLength={60}
                  disabled={preferences.profile.mode === 'guest'}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="ds-field">
                <label htmlFor="profile-school" className="ds-label">
                  Okul (İsteğe bağlı)
                </label>
                <input
                  id="profile-school"
                  type="text"
                  className="ds-input"
                  maxLength={100}
                  disabled={preferences.profile.mode === 'guest'}
                  placeholder="Anadolu / Fen Lisesi"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="ds-field">
                <span className="ds-label">Sınıf Düzeyi</span>
                <div
                  className="ds-segmented ds-segmented--full"
                  role="group"
                  aria-label="Sınıf düzeyi"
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
                <span className="ds-hint">
                  {grade === 11
                    ? '11. Sınıf AYT Temelli Alan Müfredatı'
                    : `${grade}. Sınıf Türkiye Yüzyılı Maarif Modeli`}
                </span>
              </div>

              <div className="ds-field">
                <span className="ds-label">Alan Tercihi (11. Sınıf)</span>
                <div
                  className="ds-segmented ds-segmented--full"
                  role="group"
                  aria-label="11. sınıf alan tercihi"
                >
                  {(Object.keys(TRACK_LABELS) as Track[]).map((tr) => (
                    <button
                      key={tr}
                      type="button"
                      className="ds-segmented-btn"
                      disabled={grade !== 11}
                      aria-pressed={(grade === 11 ? track : 'ortak') === tr}
                      onClick={() => setTrack(tr)}
                    >
                      {TRACK_LABELS[tr]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {profileNotice ? (
              <div className="ds-callout ds-callout--success" role="status">
                <IconCheck size={17} />
                <span>{profileNotice}</span>
              </div>
            ) : null}

            <div>
              <Button
                type="submit"
                variant="primary"
                leftIcon={<IconCheck size={15} />}
              >
                Profil Tercihlerini Kaydet
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Low-RAM & Accessibility */}
      <section aria-labelledby="ram-ayar-baslik" className="ds-panel stack">
        <div className="stack-xs">
          <div className="cluster-sm">
            <IconZap size={18} />
            <h2 id="ram-ayar-baslik" style={{ fontSize: 'var(--text-lg)' }}>
              Düşük RAM ve Erişilebilirlik
            </h2>
          </div>
          <p className="text-xs text-muted">
            Eski bilgisayarlarda ve düşük bellekli telefonlarda en yüksek
            akıcılık için hareket, yazı ölçeği ve önbellek denetimleri.
          </p>
        </div>

        <div className="grid-2">
          <div className="ds-field">
            <span className="ds-label">Hareket ve Animasyon Modu</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Animasyon modu"
            >
              {(
                [
                  { id: 'animated', label: 'Animasyonlu' },
                  { id: 'none', label: 'Animasyonsuz (Ultra Düşük RAM)' },
                ] as Array<{ id: AnimationMode; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={preferences.animationMode === opt.id}
                  onClick={() => setAnimationMode(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="ds-hint">
              Animasyonsuz mod tüm geçiş ve SVG hareketlerini anında kapatır.
            </span>
          </div>

          <div className="ds-field">
            <span className="ds-label">Okuma Yazı Ölçeği</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Okuma ölçeği"
            >
              {(
                [
                  { id: 'sm', label: 'A-' },
                  { id: 'md', label: 'A' },
                  { id: 'lg', label: 'A+' },
                ] as Array<{ id: ReadingScale; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={preferences.readingScale === opt.id}
                  onClick={() => setReadingScale(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="ds-hint">
              Konu anlatımı ve soru metinlerinin satır ve punto rahatlığını
              ayarlar.
            </span>
          </div>
        </div>

        <div className="ds-ledger">
          <div className="ds-ledger-row" style={{ flexWrap: 'wrap' }}>
            <div className="stack-xs">
              <strong>Müfredat Bellek Önbelleği</strong>
              <span className="text-xs text-muted">
                En fazla 2 sınıf RAM&apos;de tutulur. Yüklü:{' '}
                {cachedGrades.length > 0
                  ? `${cachedGrades.join(', ')}. Sınıf`
                  : 'Önbellek Boş'}
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              leftIcon={<IconRefresh size={14} />}
              onClick={handleClearCurriculumCache}
            >
              Müfredat Bellek Önbelleğini Temizle
            </Button>
          </div>

          <div className="ds-ledger-row" style={{ flexWrap: 'wrap' }}>
            <div className="stack-xs" style={{ flex: '1 1 16rem' }}>
              <div className="cluster-between">
                <strong>localStorage Kullanımı</strong>
                <span className="ds-course-code tabular-nums">
                  {usedKb} KB / {MAX_LOCAL_STORAGE_KB} KB (%{storagePercent})
                </span>
              </div>
              <div
                className={[
                  'ds-progress ds-progress--lg',
                  storagePercent > 80 ? 'ds-progress--warn' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="ds-progress-track">
                  <div
                    className="ds-progress-fill"
                    style={{ width: `${storagePercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {cacheNotice ? (
          <div className="ds-callout ds-callout--success" role="status">
            <IconCheck size={17} />
            <span>{cacheNotice}</span>
          </div>
        ) : null}
      </section>

      {/* 4. Audio & Pomodoro Defaults */}
      <section aria-labelledby="ses-ayar-baslik" className="ds-panel stack">
        <div className="cluster-between">
          <div className="stack-xs">
            <div className="cluster-sm">
              <IconVolume size={18} />
              <h2 id="ses-ayar-baslik" style={{ fontSize: 'var(--text-lg)' }}>
                Ses ve Pomodoro Bildirimleri
              </h2>
            </div>
            <p className="text-xs text-muted">
              Varsayılan Pomodoro süreleri, bildirim çanları, ortam sesi ve ses
              düzeyi.
            </p>
          </div>

          <Button
            size="sm"
            variant={preferences.audioMuted ? 'danger' : 'outline'}
            aria-pressed={preferences.audioMuted}
            leftIcon={
              preferences.audioMuted ? (
                <IconVolumeOff size={15} />
              ) : (
                <IconVolume size={15} />
              )
            }
            onClick={() =>
              updatePreferences({ audioMuted: !preferences.audioMuted })
            }
          >
            {preferences.audioMuted
              ? 'Tüm Sesler Kapalı'
              : 'SFX ve Bildirimler Açık'}
          </Button>
        </div>

        <div className="grid-3">
          <div className="ds-field">
            <label htmlFor="set-pom-work" className="ds-label">
              Varsayılan Odak (dk)
            </label>
            <input
              id="set-pom-work"
              type="number"
              className="ds-input tabular-nums"
              min={5}
              max={180}
              value={preferences.pomodoro.workMinutes}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: {
                    workMinutes: Math.max(1, Number(e.target.value) || 25),
                  },
                })
              }
            />
          </div>
          <div className="ds-field">
            <label htmlFor="set-pom-short" className="ds-label">
              Kısa Mola (dk)
            </label>
            <input
              id="set-pom-short"
              type="number"
              className="ds-input tabular-nums"
              min={1}
              max={60}
              value={preferences.pomodoro.shortBreakMinutes}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: {
                    shortBreakMinutes: Math.max(1, Number(e.target.value) || 5),
                  },
                })
              }
            />
          </div>
          <div className="ds-field">
            <label htmlFor="set-pom-long" className="ds-label">
              Uzun Mola (dk)
            </label>
            <input
              id="set-pom-long"
              type="number"
              className="ds-input tabular-nums"
              min={5}
              max={90}
              value={preferences.pomodoro.longBreakMinutes}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: {
                    longBreakMinutes: Math.max(1, Number(e.target.value) || 15),
                  },
                })
              }
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="ds-field">
            <label htmlFor="set-alarm-track" className="ds-label">
              Varsayılan Bitiş Zili
            </label>
            <div className="cluster-sm">
              <select
                id="set-alarm-track"
                className="ds-select"
                style={{ flex: '1 1 auto' }}
                value={preferences.pomodoro.alarmTrackId}
                onChange={(e) =>
                  updatePreferences({
                    pomodoro: { alarmTrackId: e.target.value },
                  })
                }
              >
                {ALARM_TRACKS.map((trackItem) => (
                  <option key={trackItem.id} value={trackItem.id}>
                    {trackItem.name}
                  </option>
                ))}
              </select>
              <Button
                size="sm"
                variant="soft"
                leftIcon={<IconPlay size={13} />}
                onClick={() =>
                  playPreviewTrack(
                    preferences.pomodoro.alarmTrackId,
                    preferences.pomodoro.alarmVolume,
                  )
                }
              >
                Önizle
              </Button>
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="set-ambient-track" className="ds-label">
              Varsayılan Ortam Sesi
            </label>
            <select
              id="set-ambient-track"
              className="ds-select"
              value={preferences.pomodoro.ambientTrackId ?? ''}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: {
                    ambientTrackId: e.target.value || null,
                  },
                })
              }
            >
              <option value="">Kapalı</option>
              {AMBIENT_TRACKS.map((trackItem) => (
                <option key={trackItem.id} value={trackItem.id}>
                  {trackItem.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid-2">
          <div className="ds-field">
            <div className="cluster-between">
              <label htmlFor="set-master-vol" className="ds-label">
                Bildirim / SFX Ses Düzeyi
              </label>
              <span className="ds-course-code tabular-nums">
                %{Math.round(preferences.pomodoro.alarmVolume * 100)}
              </span>
            </div>
            <input
              id="set-master-vol"
              type="range"
              className="ds-slider"
              min={0}
              max={100}
              step={5}
              value={Math.round(preferences.pomodoro.alarmVolume * 100)}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: { alarmVolume: Number(e.target.value) / 100 },
                })
              }
            />
          </div>

          <div className="ds-field">
            <div className="cluster-between">
              <label htmlFor="set-ambient-vol" className="ds-label">
                Ortam Sesi Düzeyi
              </label>
              <span className="ds-course-code tabular-nums">
                %{Math.round(preferences.pomodoro.ambientVolume * 100)}
              </span>
            </div>
            <input
              id="set-ambient-vol"
              type="range"
              className="ds-slider"
              min={0}
              max={100}
              step={5}
              value={Math.round(preferences.pomodoro.ambientVolume * 100)}
              onChange={(e) =>
                updatePreferences({
                  pomodoro: { ambientVolume: Number(e.target.value) / 100 },
                })
              }
            />
          </div>
        </div>
      </section>

      {/* 5. BYOK AI (Optional, 100% Local) */}
      <section aria-labelledby="byok-ai-baslik" className="ds-panel stack">
        <div className="stack-xs">
          <div className="cluster-sm">
            <IconShield size={18} />
            <h2 id="byok-ai-baslik" style={{ fontSize: 'var(--text-lg)' }}>
              BYOK Yapay Zekâ (İsteğe Bağlı, %100 Yerel)
            </h2>
          </div>
          <p className="text-xs text-muted">
            Açık uçlu yazılı rubrik değerlendirmesi, Hata Kutusu çeldirici
            analizi ve Kazanım Röntgeni koç yorumu için kendi ücretsiz OpenRouter
            (:free) veya diğer BYOK anahtarınızı bağlayabilirsiniz.
          </p>
        </div>

        <form className="stack-sm" onSubmit={handleSaveAiConfig}>
          <div className="ds-callout">
            <IconShield size={18} />
            <div>
              <strong>Gizlilik ve BYOK Uyarısı:</strong> Varsayılan yerel modda 0 KB
              dış veri çıkışı vardır; veriler yalnızca cihazınızda (IndexedDB) saklanır.
              Kullanıcı isteğe bağlı olarak kendi API anahtarıyla harici AI
              (OpenRouter/Gemini/OpenAI) özelliğini etkinleştirirse yazılan soru/metin
              doğrudan seçilen üçüncü taraf API sağlayıcısına iletilir (18 yaş altı
              kullanıcıların veli/öğretmen bilgisi dahilinde kullanması önerilir). API
              anahtarınız yalnızca tarayıcınızın <code>localStorage</code> alanında
              tutulur. <Link to="/yasal">Yasal Uyarı &amp; KVKK detayları</Link>.
            </div>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <label htmlFor="ai-provider" className="ds-label">
                Sağlayıcı
              </label>
              <select
                id="ai-provider"
                className="ds-select"
                value={aiProvider}
                onChange={(e) =>
                  handleProviderChange(
                    e.target.value as ByokAiConfig['provider'],
                  )
                }
              >
                <option value="none">Kapalı (Yalnızca Yerel Rubrik)</option>
                <option value="openrouter">
                  OpenRouter — Ücretsiz (:free) Modeller (Önerilen)
                </option>
                <option value="gemini">Google Gemini</option>
                <option value="openai_compatible">
                  OpenAI Uyumlu (OpenAI / Groq / vLLM)
                </option>
                <option value="ollama">Ollama (Yerel Sunucu)</option>
              </select>
              <span className="ds-hint">
                {PROVIDER_DEFAULTS[aiProvider].hint}
              </span>
            </div>

            <div className="ds-field">
              <div className="cluster-between">
                <label htmlFor="ai-model" className="ds-label">
                  {aiProvider === 'openrouter'
                    ? 'Ücretsiz (:free) Model Seçimi'
                    : 'Model Adı'}
                </label>
                {aiProvider === 'openrouter' ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="soft"
                    isLoading={loadingFreeModels}
                    leftIcon={<IconRefresh size={13} />}
                    onClick={() => void handleFetchOpenRouterFreeModels()}
                  >
                    :free Modelleri Getir
                  </Button>
                ) : null}
              </div>
              {aiProvider === 'openrouter' ? (
                <>
                  <select
                    id="ai-model"
                    className="ds-select"
                    value={aiModel || OPENROUTER_AUTO_FREE_MODEL.id}
                    onChange={(e) => setAiModel(e.target.value)}
                  >
                    {freeModels.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                        {m.contextLength
                          ? ` (${Math.round(m.contextLength / 1000)}k)`
                          : ''}
                      </option>
                    ))}
                  </select>
                  <span className="ds-hint">
                    Yalnızca 0₺ <code>:free</code> modeller listelenir. Yoğunlukta{' '}
                    <code>openrouter/free</code> otomatik boş modele yönlendirir.
                  </span>
                </>
              ) : (
                <input
                  id="ai-model"
                  type="text"
                  className="ds-input"
                  disabled={aiProvider === 'none'}
                  placeholder={PROVIDER_DEFAULTS[aiProvider].model || 'Model adı'}
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                />
              )}
            </div>
          </div>

          {aiProvider === 'openrouter' ? (
            <div className="ds-callout stack-xs">
              <div className="cluster-between" style={{ width: '100%' }}>
                <strong className="text-xs">
                  OpenRouter Ücretsiz Anahtar (2 Adımda)
                </strong>
                <a
                  href="https://openrouter.ai/settings/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-btn ds-btn--ghost ds-btn--sm"
                >
                  <span>Ücretsiz Anahtar Al</span>
                  <IconArrowUpRight size={13} />
                </a>
              </div>
              <p className="text-xs text-muted">
                1) OpenRouter hesabı açıp <strong>Create Key</strong> deyin,
                2) anahtarı aşağıya yapıştırın. Ücretsiz modeller harici
                sağlayıcıya gider; yazılı cevabına ad-soyad veya okul gibi
                kişisel bilgi yazma.
              </p>
            </div>
          ) : null}

          {freeModelsError ? (
            <div className="ds-callout ds-callout--danger" role="alert">
              <IconAlertTriangle size={16} />
              <span>{freeModelsError}</span>
            </div>
          ) : null}

          {aiProvider !== 'none' ? (
            <div className="grid-2">
              <div className="ds-field">
                <label htmlFor="ai-endpoint" className="ds-label">
                  Uç Nokta (Endpoint URL)
                </label>
                <input
                  id="ai-endpoint"
                  type="url"
                  className="ds-input"
                  placeholder={PROVIDER_DEFAULTS[aiProvider].endpoint}
                  value={aiEndpoint}
                  onChange={(e) => setAiEndpoint(e.target.value)}
                />
              </div>

              <div className="ds-field">
                <label htmlFor="ai-apikey" className="ds-label">
                  API Anahtarı {aiProvider === 'ollama' ? '(İsteğe bağlı)' : ''}
                </label>
                <div className="cluster-sm">
                  <input
                    id="ai-apikey"
                    type={showApiKey ? 'text' : 'password'}
                    className="ds-input"
                    style={{ flex: '1 1 auto' }}
                    autoComplete="off"
                    placeholder="Anahtarınızı yapıştırın..."
                    value={aiKey}
                    onChange={(e) => setAiKey(e.target.value)}
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowApiKey((prev) => !prev)}
                  >
                    {showApiKey ? 'Gizle' : 'Göster'}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          {aiNotice ? (
            <div className="ds-callout ds-callout--success" role="status">
              <IconCheck size={17} />
              <span>{aiNotice}</span>
            </div>
          ) : null}

          <div>
            <Button
              type="submit"
              variant="primary"
              leftIcon={<IconCheck size={15} />}
            >
              BYOK Ayarlarını Kaydet
            </Button>
          </div>
        </form>

        {/* Where BYOK AI is used */}
        <div
          className="stack-xs"
          style={{
            paddingBlockStart: 'var(--space-4)',
            borderBlockStart: '1px solid var(--border)',
          }}
        >
          <span className="ds-label">AI Bu Uygulamada Nerelerde Kullanılır?</span>
          <div className="cluster-sm">
            <Link to="/yazili" className="ds-btn ds-btn--outline ds-btn--sm">
              Açık Uçlu Yazılı (Rubrik Puanlama)
            </Link>
            <Link to="/hata-kutusu" className="ds-btn ds-btn--outline ds-btn--sm">
              Hata Kutusu (Çeldirici Analizi)
            </Link>
            <Link to="/analiz" className="ds-btn ds-btn--outline ds-btn--sm">
              Kazanım Röntgeni (3 Günlük Koç Planı)
            </Link>
          </div>
        </div>

        {/* Live Custom Input Connection Test Area */}
        <div
          className="stack-sm"
          style={{
            paddingBlockStart: 'var(--space-4)',
            borderBlockStart: '1px solid var(--border)',
          }}
        >
          <div className="cluster-between">
            <div className="stack-xs">
              <strong className="text-sm">
                Bağlantı ve Özel Mesaj Test Alanı
              </strong>
              <p className="text-xs text-muted">
                Anahtarının ve seçili modelin çalışıp çalışmadığını hemen dene
                (kaydetmeden önce de test edebilirsin).
              </p>
            </div>
            <Badge tone={aiProvider === 'none' ? 'neutral' : 'accent'}>
              {aiProvider === 'none'
                ? 'Sağlayıcı Seçilmedi'
                : aiModel || PROVIDER_DEFAULTS[aiProvider].model}
            </Badge>
          </div>

          <div className="ds-field">
            <label htmlFor="byok-test-input" className="ds-label">
              Test Mesajı (Özel Girdi)
            </label>
            <div className="cluster-sm" style={{ alignItems: 'stretch' }}>
              <input
                id="byok-test-input"
                type="text"
                className="ds-input"
                style={{ flex: '1 1 18rem' }}
                maxLength={300}
                disabled={aiProvider === 'none'}
                placeholder="Örn: 9. sınıf üslü sayılar kuralını tek cümleyle özetle."
                value={testPrompt}
                onChange={(e) => setTestPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && aiProvider !== 'none' && !testBusy) {
                    e.preventDefault();
                    void handleTestByok();
                  }
                }}
              />
              <Button
                type="button"
                variant="secondary"
                disabled={aiProvider === 'none'}
                isLoading={testBusy}
                leftIcon={<IconPlay size={14} />}
                onClick={() => void handleTestByok()}
              >
                Bağlantıyı Test Et
              </Button>
            </div>
          </div>

          {testError ? (
            <div
              className="ds-callout ds-callout--danger stack-xs"
              role="alert"
            >
              <div className="cluster-sm">
                <IconAlertTriangle size={16} />
                <span className="text-xs">{testError}</span>
              </div>
              {testRateLimitedModel && aiProvider === 'openrouter' ? (
                <div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const fallback = pickNextFreeFallbackModel(
                        testRateLimitedModel,
                        freeModels,
                      );
                      if (fallback) {
                        void handleTestByok(fallback);
                      }
                    }}
                  >
                    Başka :free Modelle Test Et
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}

          {testResult ? (
            <div
              className="ds-callout ds-callout--success stack-xs"
              role="status"
            >
              <div className="cluster-between" style={{ width: '100%' }}>
                <span className="cluster-sm text-xs">
                  <IconCheck size={15} />
                  <strong>Bağlantı başarılı</strong>
                </span>
                <span className="ds-course-code tabular-nums">
                  {testResult.model} · {testResult.latencyMs} ms
                </span>
              </div>
              <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>
                {testResult.reply}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* 6. Backup & Danger Zone */}
      <section aria-labelledby="yedek-ayar-baslik" className="ds-panel stack">
        <div className="stack-xs">
          <div className="cluster-sm">
            <IconDownload size={18} />
            <h2 id="yedek-ayar-baslik" style={{ fontSize: 'var(--text-lg)' }}>
              Veri Yedekleme ve Sıfırlama
            </h2>
          </div>
          <p className="text-xs text-muted">
            Tüm hata kutusu, flashkart, deneme, Pomodoro ve tercih verilerinizi
            JSON olarak yedekleyin veya başka bir cihaza aktarın.
          </p>
        </div>

        <div className="ds-ledger">
          <div className="ds-ledger-row" style={{ flexWrap: 'wrap' }}>
            <div className="stack-xs">
              <strong>Tam JSON Yedek İndir</strong>
              <span className="text-xs text-muted">
                Tüm IndexedDB depolarını ve localStorage tercihlerini tek bir
                .json dosyasında dışa aktarır.
              </span>
            </div>
            <Button
              variant="primary"
              size="sm"
              isLoading={isBusy}
              leftIcon={<IconDownload size={15} />}
              onClick={() => void handleExportBackup()}
            >
              JSON Yedeği İndir
            </Button>
          </div>

          <div className="ds-ledger-row" style={{ flexWrap: 'wrap' }}>
            <div className="stack-xs">
              <strong>JSON Yedekten Geri Yükle</strong>
              <div
                className="ds-segmented"
                role="group"
                aria-label="Geri yükleme yöntemi"
              >
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={restoreMode === 'merge'}
                  onClick={() => setRestoreMode('merge')}
                >
                  Birleştir (Merge)
                </button>
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={restoreMode === 'replace'}
                  onClick={() => setRestoreMode('replace')}
                >
                  Üzerine Yaz (Replace)
                </button>
              </div>
            </div>
            <div>
              <Button
                variant="outline"
                size="sm"
                isLoading={isBusy}
                leftIcon={<IconUpload size={15} />}
                onClick={() => importFileInputRef.current?.click()}
              >
                .json Dosyası Seç ve Yükle
              </Button>
              <input
                ref={importFileInputRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Yedek JSON dosyası seç"
                onChange={(e) => void handleImportFileChange(e)}
              />
            </div>
          </div>
        </div>

        {backupNotice ? (
          <div
            className={
              lastImportResult && !lastImportResult.success
                ? 'ds-callout ds-callout--danger'
                : 'ds-callout ds-callout--success'
            }
            role="status"
          >
            {lastImportResult && !lastImportResult.success ? (
              <IconAlertTriangle size={17} />
            ) : (
              <IconCheck size={17} />
            )}
            <span>{backupNotice}</span>
          </div>
        ) : null}

        {/* Danger Zone */}
        <div className="ds-callout ds-callout--danger">
          <IconAlertTriangle size={19} />
          <div className="stack-sm" style={{ width: '100%' }}>
            <div>
              <strong>Tehlikeli İşlemler (Geri Alınamaz)</strong>
              <p className="text-xs">
                Sıfırlama yapmadan önce yukarıdan JSON yedeği indirmeniz
                önerilir.
              </p>
            </div>
            <div className="cluster-sm">
              <Button
                variant="danger"
                size="sm"
                leftIcon={<IconTrash size={14} />}
                onClick={() => setConfirmResetModal('progress')}
              >
                Yalnızca İlerlemeyi Sıfırla
              </Button>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<IconTrash size={14} />}
                onClick={() => setConfirmResetModal('all')}
              >
                Tüm Verileri Sıfırla
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Reset Confirmation Modal */}
      <Modal
        open={confirmResetModal !== null}
        onClose={() => setConfirmResetModal(null)}
        title={
          confirmResetModal === 'progress'
            ? 'Yalnızca İlerlemeyi Sıfırla'
            : 'Tüm Yerel Verileri Sıfırla'
        }
        description="Bu işlem geri alınamaz. Devam etmek istediğinizden emin misiniz?"
        size="sm"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setConfirmResetModal(null)}
            >
              Vazgeç
            </Button>
            <Button
              variant="danger"
              isLoading={isBusy}
              leftIcon={<IconTrash size={14} />}
              onClick={() => void handleConfirmReset()}
            >
              Evet, Sıfırla
            </Button>
          </>
        }
      >
        <p className="text-sm">
          {confirmResetModal === 'progress'
            ? 'Deneme geçmişi, hata kutusu, flashkart tekrarları, Pomodoro oturumları, kazanım analizi ve günlük aktivite verileri silinecek. Profil, tema, ses ve erişilebilirlik ayarlarınız korunacak.'
            : 'Hem tüm çalışma ilerlemeniz hem de profil, tema, Pomodoro ve BYOK yapay zekâ tercihleriniz tamamen silinerek uygulama başlangıç durumuna döndürülecek.'}
        </p>
      </Modal>
    </article>
  );
}

export default SettingsPage;
