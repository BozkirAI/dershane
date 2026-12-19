import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  IconArchive,
  IconArrowRight,
  IconArrowUpRight,
  IconClipboardCheck,
  IconClock,
  IconFlask,
  IconPalette,
  IconRotateCw,
  IconUpload,
  IconUser,
  Tabs,
  ThemeSwitcher,
  type TabItem,
} from '../components/ui';
import { DARK_THEMES, LIGHT_THEMES, THEMES } from '../data/themes';
import { useStorage } from '../hooks/useStorage';
import { usePageSeo } from '../seo';
import { importBackup } from '../storage/backup';
import type { Grade, OptionKey, Track } from '../types';

const TRACK_OPTIONS: ReadonlyArray<{ value: Track; label: string }> = [
  { value: 'sayisal', label: 'Sayısal' },
  { value: 'esit_agirlik', label: 'Eşit Ağırlık' },
  { value: 'sozel', label: 'Sözel' },
  { value: 'ortak', label: 'Ortak' },
];

const MINI_QUESTION = {
  stem: 'x < 0 olmak üzere √(x²) + ∛(x³) ifadesinin en sade biçimi aşağıdakilerden hangisidir?',
  options: [
    { key: 'A' as OptionKey, text: '-2x' },
    { key: 'B' as OptionKey, text: '-x' },
    { key: 'C' as OptionKey, text: '0' },
    { key: 'D' as OptionKey, text: 'x' },
    { key: 'E' as OptionKey, text: '2x' },
  ],
  correctKey: 'C' as OptionKey,
  solution:
    'Çift dereceli kökten ifade mutlak değerle çıkar: √(x²) = |x|. Tek dereceli kökten işaret korunur: ∛(x³) = x. x < 0 olduğundan |x| = -x; toplam -x + x = 0 bulunur.',
};

const WINDOW_ROUTES: Record<string, string> = {
  ozet: '9. Sınıf / Matematik / Ünite 1',
  kart: '11. Sınıf / Trigonometri / Bilgi Kartı',
  soru: '9. Sınıf / Matematik / Mini Soru',
  sim: '11. Sınıf / SVG Lab / Birim Çember',
};

const CURRICULUM_SCOPE = [
  {
    grade: 9 as Grade,
    code: '09',
    model: 'Maarif Modeli',
    summary:
      'Matematik, Fizik, Kimya, Biyoloji, Edebiyat, Tarih, Coğrafya, İngilizce ve Din Kültürü (9 ders).',
  },
  {
    grade: 10 as Grade,
    code: '10',
    model: 'Maarif Modeli',
    summary:
      'Felsefe dahil 10 temel ders; açık uçlu yazılı rubrikleri, A–Z kavram sözlüğü ve etkileşimli SVG laboratuvarları.',
  },
  {
    grade: 11 as Grade,
    code: '11',
    model: 'AYT Müfredatı',
    summary:
      'Sayısal, Eşit Ağırlık ve Sözel alan ayrımına uygun 10 ders, AYT derinliğinde soru bankası ve sarmal denemeler.',
  },
];

const CAPABILITY_ITEMS = [
  {
    icon: IconClipboardCheck,
    title: 'Sarmal Deneme & PDF',
    desc: 'YKS net hesaplamalı süreli denemeler ve iki sütunlu cevap anahtarlı yazdırılabilir sınav kitapçığı.',
  },
  {
    icon: IconArchive,
    title: 'FSRS Hata Kutusu',
    desc: 'Yanlış ve boş bıraktığın sorular otomatik toplanır, aralıklı tekrar planı ve ikiz sorularla kalıcı kapanır.',
  },
  {
    icon: IconFlask,
    title: '10 Etkileşimli SVG Simülasyon',
    desc: 'Birim çember, parabol, eğik atış, Ohm devresi, Bohr atomu ve pH titrasyonu doğrudan tarayıcıda çalışır.',
  },
  {
    icon: IconClock,
    title: 'Gerçek WAV Pomodoro',
    desc: 'Çevrimdışı yağmur, şömine ve kahverengi gürültü ortam sesleriyle dikkat dağınıklığı olmadan odaklan.',
  },
];

export function LandingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const seoPath = location.pathname === '/' ? '/' : '/tanitim';
  usePageSeo(seoPath);

  const { preferences, setTheme, enterAsGuest, enterWithProfile } = useStorage();

  const existingNamed =
    preferences.profile.onboarded && preferences.profile.mode === 'named';

  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [track, setTrack] = useState<Track>(
    preferences.selectedGrade === 11 ? preferences.selectedTrack : 'sayisal',
  );
  const [firstName, setFirstName] = useState(
    preferences.profile.mode === 'named' ? preferences.profile.firstName : '',
  );
  const [lastName, setLastName] = useState(preferences.profile.lastName ?? '');
  const [school, setSchool] = useState(preferences.profile.school ?? '');
  const [formError, setFormError] = useState<string | null>(null);

  const [previewTab, setPreviewTab] = useState('ozet');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [unitAngleDeg, setUnitAngleDeg] = useState(45);

  const [importBusy, setImportBusy] = useState(false);
  const [importMessage, setImportMessage] = useState<{
    tone: 'success' | 'danger';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const resolvedTrack: Track = grade === 11 ? track : 'ortak';

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = firstName.trim();
    if (!trimmed) {
      setFormError('Başlamak için en azından adını yazmalısın.');
      return;
    }
    setFormError(null);
    enterWithProfile({
      firstName: trimmed,
      lastName: lastName.trim() || undefined,
      school: school.trim() || undefined,
      grade,
      track: resolvedTrack,
    });
    navigate('/');
  };

  const handleGuestContinue = () => {
    setFormError(null);
    enterAsGuest(grade, resolvedTrack);
    navigate('/');
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setImportBusy(true);
    setImportMessage(null);
    try {
      const text = await file.text();
      const result = await importBackup(text, 'merge');
      if (!result.success) {
        setImportMessage({
          tone: 'danger',
          text:
            result.errors[0] ??
            'Yedek dosyası okunamadı. Geçerli bir .json yedek dosyası seçin.',
        });
      } else {
        setImportMessage({
          tone: 'success',
          text: `Yedek içe aktarıldı (${result.importedRecords} kayıt). Kampüse yönlendiriliyorsun.`,
        });
        navigate('/');
      }
    } catch {
      setImportMessage({
        tone: 'danger',
        text: 'Dosya okunurken beklenmeyen bir hata oluştu.',
      });
    } finally {
      setImportBusy(false);
    }
  };

  const previewTabs: TabItem[] = [
    {
      id: 'ozet',
      label: 'Konu Özeti',
      content: (
        <div className="stack-sm" style={{ minHeight: '19.5rem' }}>
          <div className="stack-xs">
            <span className="ds-course-code" style={{ alignSelf: 'flex-start' }}>
              Konu 01 / 04 · 09·MAT
            </span>
            <h3 style={{ fontSize: 'var(--text-lg)' }}>
              Gerçek Sayıların Üslü ve Köklü Gösterimleri
            </h3>
          </div>
          <p className="text-sm text-muted">
            Pozitif bir gerçek sayının rasyonel üssü köklü ifadeye karşılık gelir. Çift dereceli
            köklerde kök dışına çıkan ifade{' '}
            <strong style={{ color: 'var(--text)' }}>mutlak değerle</strong> yazılır; tek
            dereceli köklerde işaret korunur.
          </p>
          <pre>
            <code>
              {`a > 0, n ≥ 2 için  a^(m/n) = ⁿ√(a^m)\n√(x²) = |x|   ·   ∛(x³) = x\n√50 - √18 + √8 = 5√2 - 3√2 + 2√2 = 4√2`}
            </code>
          </pre>
          <div
            className="ds-callout"
            style={{ borderInlineStart: '3px solid var(--border-strong)' }}
          >
            <p className="text-xs text-muted">
              <strong style={{ color: 'var(--text)' }}>Sınavda nasıl çıkar?</strong> İşaret
              koşulu (<code>x &lt; 0</code>) verilerek çift ve tek dereceli köklerin farkı
              yoklanır.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'kart',
      label: '3D Bilgi Kartı',
      content: (
        <div
          className="stack-sm"
          style={{ minHeight: '19.5rem', justifyContent: 'center' }}
        >
          <div
            className={cardFlipped ? 'ds-flashcard is-flipped' : 'ds-flashcard'}
            role="button"
            tabIndex={0}
            aria-pressed={cardFlipped}
            aria-label={
              cardFlipped
                ? 'Bilgi kartı arka yüzü. Ön yüze dönmek için basın.'
                : 'Bilgi kartı ön yüzü. Cevabı görmek için basın.'
            }
            onClick={() => setCardFlipped((prev) => !prev)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setCardFlipped((prev) => !prev);
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="ds-flashcard-inner">
              <div
                className="ds-flashcard-face ds-flashcard-front"
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--surface-2)',
                }}
              >
                <span className="ds-course-code" style={{ alignSelf: 'flex-start' }}>
                  Ön Yüz · 11·MAT
                </span>
                <p
                  style={{
                    fontSize: 'var(--text-lg)',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  Birim çember üzerindeki P(x, y) noktasının koordinatları α açısına göre neyi
                  verir?
                </p>
                <span
                  className="cluster-sm text-xs text-muted"
                  style={{ justifyContent: 'center' }}
                >
                  <IconRotateCw size={13} />
                  <span>Çevirmek için tıkla</span>
                </span>
              </div>
              <div
                className="ds-flashcard-face ds-flashcard-back"
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--inv-bg, var(--accent))',
                  color: 'var(--inv-ink, var(--accent-fg))',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <span className="text-xs" style={{ opacity: 0.78, fontFamily: 'var(--font-mono)' }}>
                  Arka Yüz · Cevap
                </span>
                <p className="text-sm" style={{ lineHeight: 1.6 }}>
                  Apsis <strong>x = cos(α)</strong>, ordinat <strong>y = sin(α)</strong> değerini
                  verir. Her gerçek açı için <strong>sin²(α) + cos²(α) = 1</strong> özdeşliği
                  geçerlidir.
                </p>
                <span className="text-xs" style={{ opacity: 0.78 }}>
                  Ön yüze dönmek için tıkla
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'soru',
      label: 'Mini Soru',
      content: (
        <div className="stack-sm" style={{ minHeight: '19.5rem' }}>
          <p className="text-sm" style={{ fontWeight: 600 }}>
            {MINI_QUESTION.stem}
          </p>

          <div className="stack-xs" role="group" aria-label="Mini soru şıkları">
            {MINI_QUESTION.options.map((opt) => {
              const isPicked = selectedOption === opt.key;
              const isCorrect = opt.key === MINI_QUESTION.correctKey;
              let stateAttr: 'selected' | 'correct' | 'wrong' | undefined;
              if (selectedOption !== null) {
                if (isCorrect) stateAttr = 'correct';
                else if (isPicked) stateAttr = 'wrong';
              } else if (isPicked) {
                stateAttr = 'selected';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  className="ds-option-btn"
                  data-state={stateAttr}
                  aria-pressed={isPicked}
                  style={{ padding: '0.5rem 0.75rem', fontSize: 'var(--text-sm)' }}
                  onClick={() => setSelectedOption(opt.key)}
                >
                  <span className="ds-option-key">{opt.key}</span>
                  <span className="tabular-nums">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null ? (
            <div
              className="ds-callout"
              role="status"
              style={{ borderInlineStart: '3px solid var(--border-strong)' }}
            >
              <p className="text-xs text-muted">
                <strong style={{ color: 'var(--text)' }}>
                  {selectedOption === MINI_QUESTION.correctKey
                    ? 'Doğru cevap (C).'
                    : `Doğru şık C (${selectedOption} işaretlendi).`}
                </strong>{' '}
                {MINI_QUESTION.solution}
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted">
              Bir şık seçerek adım adım çözümü anında görebilirsin.
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'sim',
      label: 'Birim Çember',
      content: (() => {
        const rad = (unitAngleDeg * Math.PI) / 180;
        const cosVal = Math.cos(rad);
        const sinVal = Math.sin(rad);
        const cx = 100;
        const cy = 86;
        const r = 64;
        const px = cx + cosVal * r;
        const py = cy - sinVal * r;

        return (
          <div className="stack-sm" style={{ minHeight: '19.5rem' }}>
            <div className="cluster-between">
              <span className="ds-course-code">11·MAT · SVG Lab</span>
              <span className="text-xs text-muted tabular-nums">
                θ = {unitAngleDeg}° · cos = {cosVal.toFixed(2)} · sin = {sinVal.toFixed(2)}
              </span>
            </div>

            <svg
              viewBox="0 0 200 172"
              role="img"
              aria-label={`Birim çember önizlemesi: ${unitAngleDeg} derece için cos ${cosVal.toFixed(2)}, sin ${sinVal.toFixed(2)}`}
              style={{
                width: '100%',
                maxHeight: '10.75rem',
                display: 'block',
                borderRadius: 'var(--radius-control)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-2)',
              }}
            >
              <line x1="22" y1={cy} x2="178" y2={cy} stroke="var(--border-strong)" strokeWidth="1" />
              <line x1={cx} y1="12" x2={cx} y2="160" stroke="var(--border-strong)" strokeWidth="1" />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
              <line
                x1={px}
                y1={cy}
                x2={px}
                y2={py}
                stroke="var(--success)"
                strokeWidth="2"
              />
              <line
                x1={cx}
                y1={cy}
                x2={px}
                y2={cy}
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <line
                x1={cx}
                y1={cy}
                x2={px}
                y2={py}
                stroke="var(--text)"
                strokeWidth="1.75"
              />
              <circle cx={px} cy={py} r="4.5" fill="var(--text)" />
              <text
                x="170"
                y={cy - 5}
                fontSize="9"
                fill="var(--text-muted)"
                fontFamily="var(--font-mono)"
              >
                x
              </text>
              <text
                x={cx + 5}
                y="21"
                fontSize="9"
                fill="var(--text-muted)"
                fontFamily="var(--font-mono)"
              >
                y
              </text>
            </svg>

            <div className="ds-field">
              <div className="cluster-between">
                <label htmlFor="landing-unit-angle" className="ds-label">
                  Açıyı sürükle (θ)
                </label>
                <span className="ds-course-code tabular-nums">{unitAngleDeg}°</span>
              </div>
              <input
                id="landing-unit-angle"
                type="range"
                min={0}
                max={360}
                step={5}
                value={unitAngleDeg}
                onChange={(e) => setUnitAngleDeg(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
            </div>

            <div className="cluster-between text-xs text-muted tabular-nums">
              <span>sin²(θ) + cos²(θ) = {(sinVal * sinVal + cosVal * cosVal).toFixed(2)}</span>
              <span>Tam 10 simülasyon içeride hazır</span>
            </div>
          </div>
        );
      })(),
    },
  ];

  return (
    <article className="stack-xl ds-panel-enter">
      {/* SCREEN 1: HERO + ABOVE-THE-FOLD ONBOARDING + LIVE PRODUCT PREVIEW */}
      <section
        className="ds-landing-grid"
        style={{
          minHeight: 'calc(100svh - 5rem)',
          alignItems: 'center',
          alignContent: 'center',
          paddingBlock: 'var(--space-2) var(--space-6)',
        }}
        aria-labelledby="landing-hero-title"
      >
        {/* LEFT COLUMN: Minimal Monochrome Status + H1 + Intro + Onboarding Form ABOVE THE FOLD */}
        <div className="stack-sm min-w-0 ds-hero-stagger">
          <div className="cluster-sm">
            <Badge tone="neutral" dot>
              Açık kaynak · MIT / CC BY-SA 4.0 · %100 ücretsiz · Çevrimdışı PWA · 9–11. Sınıf
            </Badge>
          </div>

          <h1 id="landing-hero-title" className="ds-hero-title">
            <span className="ds-brand-light">BozkırEdu Dershane — 9, 10 ve 11. sınıf ücretsiz, çevrimdışı </span>
            <span className="ds-brand-emphasis">açık kaynak çalışma platformu.</span>
          </h1>

          <p className="ds-hero-lead" style={{ fontSize: 'var(--text-sm)' }}>
            Anadolu ve Fen Lisesi için{' '}
            <span className="tabular-nums">29</span> ders,{' '}
            <span className="tabular-nums">141</span> ünite,{' '}
            <span className="tabular-nums">201</span> soru + sonsuz ikiz soru,{' '}
            <span className="tabular-nums">10</span> SVG simülasyon ve{' '}
            <span className="tabular-nums">232</span> flashkart tek yerde.{' '}
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>
              Varsayılan yerel modda verin cihazından ayrılmaz.
            </strong>
          </p>

          {/* Onboarding Form Panel — RIGHT INSIDE SCREEN 1 */}
          <form
            onSubmit={handleProfileSubmit}
            className="ds-panel stack-sm"
            noValidate
            aria-label="Hemen başla profil ve sınıf formu"
          >
            <div className="cluster-between">
              <h2 style={{ fontSize: 'var(--text-base)' }}>
                {existingNamed
                  ? `Profilin hazır · ${preferences.profile.firstName}`
                  : 'Hemen başla'}
              </h2>
              <span className="ds-course-code">IndexedDB · sunucusuz</span>
            </div>

            <div className="grid-2" style={{ gap: 'var(--space-3)' }}>
              <div className="ds-field">
                <label htmlFor="landing-firstname" className="ds-label">
                  Adın *
                </label>
                <input
                  id="landing-firstname"
                  name="given-name"
                  type="text"
                  className="ds-input"
                  placeholder="Örn. Deniz"
                  maxLength={60}
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  aria-invalid={formError ? 'true' : undefined}
                  aria-describedby={formError ? 'landing-firstname-error' : undefined}
                  autoComplete="given-name"
                />
              </div>

              <div className="ds-field">
                <label htmlFor="landing-lastname" className="ds-label">
                  Soyadın (isteğe bağlı)
                </label>
                <input
                  id="landing-lastname"
                  name="family-name"
                  type="text"
                  className="ds-input"
                  placeholder="Örn. Yılmaz"
                  maxLength={60}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="family-name"
                />
              </div>
            </div>

            {/* Grade Selector: 3 crisp ink/subtle buttons */}
            <div className="ds-field">
              <div className="cluster-between">
                <span className="ds-label">Sınıfın</span>
                <span className="text-xs text-muted">
                  {grade === 11 ? 'AYT Müfredatı' : 'Türkiye Yüzyılı Maarif Modeli'}
                </span>
              </div>
              <div
                className="grid-3"
                style={{
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 'var(--space-2)',
                }}
                role="group"
                aria-label="Sınıf seçimi"
              >
                {([9, 10, 11] as const).map((g) => (
                  <Button
                    key={g}
                    variant={grade === g ? 'primary' : 'secondary'}
                    size="sm"
                    fullWidth
                    aria-pressed={grade === g}
                    onClick={() => setGrade(g)}
                  >
                    <span className="tabular-nums">{g}. Sınıf</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Grade 11 Optional Track Selector */}
            {grade === 11 ? (
              <div className="ds-field">
                <span className="ds-label">11. Sınıf Alanı (isteğe bağlı)</span>
                <div
                  className="ds-segmented ds-segmented--full"
                  role="group"
                  aria-label="11. sınıf alanı"
                >
                  {TRACK_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className="ds-segmented-btn"
                      aria-pressed={track === opt.value}
                      onClick={() => setTrack(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="ds-field">
              <label htmlFor="landing-school" className="ds-label">
                Okul (isteğe bağlı)
              </label>
              <input
                id="landing-school"
                type="text"
                className="ds-input"
                placeholder="Örn. Atatürk Anadolu Lisesi"
                maxLength={100}
                value={school}
                onChange={(e) => setSchool(e.target.value)}
              />
            </div>

            {formError ? (
              <p id="landing-firstname-error" className="ds-error" role="alert">
                {formError}
              </p>
            ) : null}

            <div className="cluster-sm" style={{ paddingBlockStart: 'var(--space-1)' }}>
              <Button
                type="submit"
                variant="primary"
                rightIcon={<IconArrowRight size={16} />}
                style={{ flex: '1 1 11rem' }}
              >
                {existingNamed ? 'Kaydet ve Kampüse Gir' : 'Kampüse başla'}
              </Button>
              <Button
                type="button"
                variant="outline"
                leftIcon={<IconUser size={15} />}
                onClick={handleGuestContinue}
              >
                Konuk olarak devam et
              </Button>
            </div>

            <div
              className="cluster-between text-xs text-muted"
              style={{
                paddingBlockStart: 'var(--space-3)',
                borderBlockStart: '1px solid var(--border)',
              }}
            >
              <span>Başka cihazda yedeğin var mı?</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Yedek (.json) dosyası seç"
                onChange={(e) => void handleImportFile(e)}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                leftIcon={<IconUpload size={14} />}
                isLoading={importBusy}
                onClick={() => fileInputRef.current?.click()}
              >
                Yedek (.json) içe aktar
              </Button>
            </div>

            {importMessage ? (
              <div
                className={
                  importMessage.tone === 'success'
                    ? 'ds-callout ds-callout--success'
                    : 'ds-callout ds-callout--danger'
                }
                role="status"
              >
                {importMessage.text}
              </div>
            ) : null}
          </form>
        </div>

        {/* RIGHT COLUMN: Live Product Preview Window + Compact 15-Theme Pill Switcher */}
        <div className="stack min-w-0">
          <div className="ds-window-frame" aria-label="Canlı ürün önizlemesi">
            <div className="ds-window-chrome">
              <div className="cluster-sm min-w-0">
                <span className="ds-window-dots" aria-hidden="true">
                  <span className="ds-window-dot" />
                  <span className="ds-window-dot" />
                  <span
                    className="ds-window-dot"
                    style={{ backgroundColor: 'var(--text)', borderColor: 'var(--text)' }}
                  />
                </span>
                <span className="ds-window-route">
                  {WINDOW_ROUTES[previewTab] ?? WINDOW_ROUTES.ozet}
                </span>
              </div>
              <Badge tone="neutral">Canlı Önizleme</Badge>
            </div>

            <div className="ds-window-body">
              <Tabs
                items={previewTabs}
                value={previewTab}
                onChange={setPreviewTab}
                ariaLabel="Canlı önizleme sekmeleri"
              />
            </div>

            {/* 4-column Architectural Metric Strip inside the Preview Frame */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                borderBlockStart: '1px solid var(--border)',
                backgroundColor: 'var(--surface-2)',
                textAlign: 'center',
              }}
            >
              {[
                { n: '3', l: 'Sınıf' },
                { n: '29', l: 'Ders' },
                { n: '141', l: 'Ünite' },
                { n: '201+', l: 'Soru' },
              ].map((m, idx) => (
                <div
                  key={m.l}
                  style={{
                    paddingBlock: 'var(--space-3)',
                    borderInlineEnd: idx < 3 ? '1px solid var(--border)' : 0,
                  }}
                >
                  <div
                    className="tabular-nums"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 700,
                      lineHeight: 1.15,
                    }}
                  >
                    {m.n}
                  </div>
                  <div className="text-xs text-muted">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 17 Eye-Friendly & Pure Monochrome Themes Showcase Strip */}
      <section className="ds-panel stack-sm" aria-label="17 çalışma teması seçici">
        <div className="cluster-between">
          <span className="cluster-sm ds-label">
            <IconPalette size={14} />
            <span>Saf siyah, saf beyaz dahil {THEMES.length} çalışma temasını hemen dene</span>
          </span>
          <span className="text-xs text-muted tabular-nums">
            {LIGHT_THEMES.length} açık · {DARK_THEMES.length} koyu
          </span>
        </div>
        <ThemeSwitcher
          variant="pills"
          value={preferences.themeId}
          onChange={(nextTheme) => setTheme(nextTheme)}
        />
      </section>

      {/* BELOW SCREEN 1: Concise 4-Item Capability Strip + Curriculum Ledger */}
      <section className="stack" aria-labelledby="capabilities-heading">
        <div className="stack-xs">
          <h2 id="capabilities-heading">
            <span className="ds-brand-light">Tek araçta </span>
            <span className="ds-brand-emphasis">eksiksiz çalışma düzeni</span>
          </h2>
          <p className="text-sm text-muted">
            Abonelik, takip ve ağır görseller yok; okul bilgisayarında bile hızlı açılan yerel
            çalışma araçları.
          </p>
        </div>

        <div className="grid-auto">
          {CAPABILITY_ITEMS.map((item) => {
            const IconComp = item.icon;
            return (
              <Card key={item.title} padding="md" className="stack-sm">
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '2.25rem',
                    height: '2.25rem',
                    borderRadius: 'var(--radius-control)',
                    backgroundColor: 'var(--inv-bg, var(--accent))',
                    color: 'var(--inv-ink, var(--accent-fg))',
                  }}
                >
                  <IconComp size={18} />
                </span>
                <h3 style={{ fontSize: 'var(--text-base)' }}>{item.title}</h3>
                <p className="text-xs text-muted">{item.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="ds-panel stack" aria-labelledby="curriculum-scope-title">
        <div className="cluster-between">
          <div className="stack-xs">
            <h2 id="curriculum-scope-title" style={{ fontSize: 'var(--text-xl)' }}>
              Anadolu ve Fen Lisesi Müfredat Kapsamı
            </h2>
            <p className="text-xs text-muted">
              Yalnızca seçtiğin aktif sınıf belleğe yüklenir; diğer sınıflar RAM kullanmaz.
            </p>
          </div>
          {preferences.profile.onboarded ? (
            <Link to={`/sinif/${grade}`} className="ds-btn ds-btn--secondary ds-btn--sm">
              <span>{grade}. Sınıfı Aç</span>
              <IconArrowRight size={14} />
            </Link>
          ) : null}
        </div>

        <div className="ds-ledger">
          {CURRICULUM_SCOPE.map((row, idx) => (
            <div
              key={row.grade}
              className="ds-ledger-row"
              style={{
                flexWrap: 'wrap',
                borderBlockEnd:
                  idx === CURRICULUM_SCOPE.length - 1 ? 0 : '1px solid var(--border)',
              }}
            >
              <div className="cluster min-w-0" style={{ flex: '1 1 20rem' }}>
                <span className="ds-course-code">{row.code}. SINIF</span>
                <div className="stack-xs min-w-0">
                  <div className="cluster-sm">
                    <strong>{row.grade}. Sınıf Dersleri</strong>
                    <Badge tone="neutral">{row.model}</Badge>
                  </div>
                  <p className="text-xs text-muted">{row.summary}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                rightIcon={<IconArrowUpRight size={14} />}
                onClick={() => {
                  setGrade(row.grade);
                  if (preferences.profile.onboarded) {
                    navigate(`/sinif/${row.grade}`);
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                {preferences.profile.onboarded ? 'Göz at' : 'Sınıfı seç'}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

export default LandingPage;
