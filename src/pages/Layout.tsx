import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  DailySplashOverlay,
  LogoFillLoader,
} from '../components/DailySplashOverlay';
import {
  Badge,
  Button,
  IconArchive,
  IconBarChart,
  IconBook,
  IconBookA,
  IconCalendar,
  IconClipboardCheck,
  IconClock,
  IconCompass,
  IconDownload,
  IconFileText,
  IconFlask,
  IconGitBranch,
  IconGraduationCap,
  IconHome,
  IconLayers,
  IconMenu,
  IconPanelLeftClose,
  IconPanelLeftOpen,
  IconPenTool,
  IconSearch,
  IconSettings,
  IconShield,
  IconSwords,
  IconUser,
  IconUsers,
  IconWifiOff,
  IconX,
  IconZap,
  Modal,
  ThemeSwitcher,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { getThemeById } from '../data/themes';
import { useStorage } from '../hooks/useStorage';
import {
  GRADE_SUBJECT_IDS,
  SUBJECT_LABELS,
  subjectIdToSlug,
} from '../seo/meta';
import type { Grade, SubjectCurriculum } from '../types';

interface NavEntry {
  to: string;
  label: string;
  icon: ReactNode;
  keywords: string;
}

interface NavGroup {
  title: string;
  items: NavEntry[];
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  to: string;
  keywords: string;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PomodoroLiveDetail {
  phase: 'idle' | 'work' | 'short_break' | 'long_break';
  remainingSeconds: number;
  running: boolean;
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Ana Kampüs',
    items: [
      {
        to: '/',
        label: 'Ana Sayfa',
        keywords: 'kampus ozet ana sayfa bento',
        icon: <IconHome size={18} />,
      },
      {
        to: '/tanitim',
        label: 'Tanıtım',
        keywords: 'tanitim karsilama baslangic konuk giris',
        icon: <IconCompass size={18} />,
      },
      {
        to: '/sinif/9',
        label: '9. Sınıf',
        keywords: 'dokuzuncu sinif maarif dersler',
        icon: <IconBook size={18} />,
      },
      {
        to: '/sinif/10',
        label: '10. Sınıf',
        keywords: 'onuncu sinif maarif dersler',
        icon: <IconBook size={18} />,
      },
      {
        to: '/sinif/11',
        label: '11. Sınıf',
        keywords: 'on birinci sinif ayt sayisal esit agirlik sozel',
        icon: <IconGraduationCap size={18} />,
      },
    ],
  },
  {
    title: 'Sınav & Tekrar',
    items: [
      {
        to: '/deneme',
        label: 'Deneme Sınavı',
        keywords: 'sarmal deneme yks tyt ayt pdf kitapcik',
        icon: <IconClipboardCheck size={18} />,
      },
      {
        to: '/soru-bankasi',
        label: 'Soru Bankası',
        keywords: 'test soru kazanim standart yeni nesil derece',
        icon: <IconFileText size={18} />,
      },
      {
        to: '/hata-kutusu',
        label: 'Hata Kutusu',
        keywords: 'yanlis bos tekrar fsrs defter',
        icon: <IconArchive size={18} />,
      },
      {
        to: '/flashkartlar',
        label: 'Flashkartlar',
        keywords: 'bilgi karti aralikli tekrar fsrs leitner',
        icon: <IconLayers size={18} />,
      },
      {
        to: '/yazili',
        label: 'Açık Uçlu Yazılı',
        keywords: 'okul yazilisi rubrik klasik sinav',
        icon: <IconPenTool size={18} />,
      },
      {
        to: '/sprint',
        label: '60 sn Sprint',
        keywords: 'hiz sprint kombo hizli tekrar',
        icon: <IconZap size={18} />,
      },
    ],
  },
  {
    title: 'Araçlar & Lab',
    items: [
      {
        to: '/simulasyonlar',
        label: 'Simülasyonlar',
        keywords: 'svg laboratuvar fizik kimya matematik biyoloji',
        icon: <IconFlask size={18} />,
      },
      {
        to: '/pomodoro',
        label: 'Pomodoro',
        keywords: 'odak zamanlayici ortam sesi yagmur',
        icon: <IconClock size={18} />,
      },
      {
        to: '/takvim',
        label: 'Yazılı Takvimi',
        keywords: 'sinav tarihi plan geri sayim',
        icon: <IconCalendar size={18} />,
      },
      {
        to: '/sozluk',
        label: 'Kavram Sözlüğü',
        keywords: 'terim sozluk a-z tanimlar',
        icon: <IconBookA size={18} />,
      },
      {
        to: '/yetenek-agaci',
        label: 'Yetenek Ağacı',
        keywords: 'kazanim agaci ustalik ilerleme',
        icon: <IconGitBranch size={18} />,
      },
      {
        to: '/analiz',
        label: 'Analiz',
        keywords: 'kazanim rontgeni elo performans grafik',
        icon: <IconBarChart size={18} />,
      },
    ],
  },
  {
    title: 'Sistem',
    items: [
      {
        to: '/duello',
        label: 'Düello',
        keywords: '1v1 yaris haftalik sinav kod',
        icon: <IconSwords size={18} />,
      },
      {
        to: '/topluluk',
        label: 'Topluluk',
        keywords: 'soru atolyesi yerel soru cevap github',
        icon: <IconUsers size={18} />,
      },
      {
        to: '/ayarlar',
        label: 'Ayarlar',
        keywords: 'tema yedek json profil erisilebilirlik',
        icon: <IconSettings size={18} />,
      },
      {
        to: '/yasal',
        label: 'Yasal & KVKK',
        keywords: 'yasal uyari meb osym mebi eba kvkk gizlilik lisans mit telif',
        icon: <IconShield size={18} />,
      },
    ],
  },
];

function formatCompactSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeTurkish(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

function BrandMark({
  logoSrc,
  height = 24,
  collapsed = false,
  showSubtitle = false,
}: {
  logoSrc: string;
  height?: number;
  collapsed?: boolean;
  showSubtitle?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  return (
    <Link to="/" className="ds-brand" aria-label="BozkırEdu Ana Sayfa">
      {collapsed ? (
        <span className="ds-brand-mark" aria-hidden="true">
          BE
        </span>
      ) : (
        <span
          className="stack-xs"
          style={{ gap: 2, minWidth: 0, overflow: 'hidden' }}
        >
          {imgFailed ? (
            <span
              className="ds-brand-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: `${Math.round(height * 0.92)}px`,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: 'var(--text)',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontWeight: 400 }}>Bozkır</span>
              <em style={{ fontWeight: 700, fontStyle: 'italic' }}>Edu</em>
            </span>
          ) : (
            <img
              src={logoSrc}
              alt="BozkırEdu"
              width={Math.round(height * 6.25)}
              height={height}
              decoding="async"
              onError={() => setImgFailed(true)}
              style={{
                height: `${height}px`,
                width: 'auto',
                maxWidth: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          )}
          {showSubtitle ? (
            <span className="ds-brand-sub ds-desktop-only">
              9·10·11 Anadolu &amp; Fen
            </span>
          ) : null}
        </span>
      )}
    </Link>
  );
}

function SiteFooter({
  logoSrc,
}: {
  logoSrc: string;
}) {
  return (
    <footer className="ds-footer no-print" aria-label="Alt bilgi ve yasal bağlantılar">
      <div className="container">
        <div className="ds-footer-grid">
          <div className="ds-footer-col stack-xs">
            <BrandMark logoSrc={logoSrc} height={20} />
            <p className="text-xs text-muted" style={{ maxWidth: '34ch' }}>
              9, 10 ve 11. sınıf Anadolu ve Fen Lisesi öğrencileri için %100 ücretsiz,
              açık kaynaklı ve çevrimdışı yerel çalışma alanı.
            </p>
            <p className="text-xs text-muted" style={{ maxWidth: '54ch' }}>
              <strong style={{ color: 'var(--text)', fontWeight: 600 }}>
                Resmî kurum bağlantısı yoktur:
              </strong>{' '}
              BozkırEdu Dershane, T.C. Millî Eğitim Bakanlığı (MEB) veya
              herhangi bir resmi kurum ile bağlantılı değildir; 5580 sayılı
              Kanun kapsamında ticari/özel öğretim kurumu (kurs/dershane)
              hizmeti sunmaz. Tamamen ücretsiz, açık kaynak ve bağımsız bir
              bireysel çalışma aracıdır.
            </p>
            <p className="text-xs text-muted" style={{ maxWidth: '54ch' }}>
              Varsayılan yerel modda 0 KB dış veri çıkışı vardır; veriler
              yalnızca cihazınızda (IndexedDB) saklanır. İsteğe bağlı harici
              bağlantılar (PhET/GeoGebra) açıldığında ilgili üçüncü taraf
              sitenin gizlilik politikası geçerlidir. İsteğe bağlı BYOK AI
              (OpenRouter / Gemini / OpenAI) etkinleştirilirse — 18 yaş altı
              öğrencilerde veli bilgisi dahilinde — yalnızca yazılan metin
              seçilen API sağlayıcısına iletilir.
            </p>
          </div>

          <nav className="ds-footer-col stack-xs" aria-label="Müfredat bağlantıları">
            <h2 className="ds-footer-heading">Müfredat</h2>
            <ul className="ds-footer-links">
              <li>
                <Link to="/sinif/9">9. Sınıf (Maarif)</Link>
              </li>
              <li>
                <Link to="/sinif/10">10. Sınıf (Maarif)</Link>
              </li>
              <li>
                <Link to="/sinif/11">11. Sınıf (AYT)</Link>
              </li>
              <li>
                <Link to="/simulasyonlar">SVG Simülasyonlar</Link>
              </li>
              <li>
                <Link to="/sozluk">Kavram Sözlüğü</Link>
              </li>
            </ul>
          </nav>

          <nav className="ds-footer-col stack-xs" aria-label="Yasal ve proje bağlantıları">
            <h2 className="ds-footer-heading">Yasal &amp; Proje</h2>
            <ul className="ds-footer-links">
              <li>
                <Link to="/yasal">Yasal Uyarı, KVKK &amp; Lisans</Link>
              </li>
              <li>
                <Link to="/ayarlar">Ayarlar &amp; JSON Yedek</Link>
              </li>
              <li>
                <Link to="/tanitim">Proje Tanıtımı</Link>
              </li>
              <li>
                <a
                  href="https://github.com/BozkirAI/dershane"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub · BozkırAI/dershane
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="ds-footer-bottom text-xs text-muted">
          <span>
            Kod lisansı: MIT · Özgün ders içeriği lisansı: CC BY-SA 4.0
            (yalnızca BozkırEdu ekibi tarafından üretilen özgün içerikler için
            geçerlidir; MEB, ÖSYM veya yayınevlerine ait telifli
            soru/metin/görsel barındırmaz).
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    preferences,
    setTheme,
    setSidebarCollapsed,
    updatePreferences,
  } = useStorage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdActiveIndex, setCmdActiveIndex] = useState(0);
  const [gradeTopics, setGradeTopics] = useState<SubjectCurriculum[] | null>(
    null,
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [pomodoroLive, setPomodoroLive] = useState<PomodoroLiveDetail | null>(
    null,
  );

  const cmdDialogRef = useRef<HTMLDialogElement | null>(null);
  const cmdInputRef = useRef<HTMLInputElement | null>(null);

  const sidebarCollapsed = preferences.sidebarCollapsed;
  const activeTheme = getThemeById(preferences.themeId);
  const baseUrl = import.meta.env.BASE_URL || '/';
  const logoSrc =
    activeTheme.group === 'koyu'
      ? `${baseUrl}brand/bozkiredu-white.png`
      : `${baseUrl}brand/bozkiredu-black.png`;
  const isLandingChrome =
    location.pathname === '/tanitim' ||
    (!preferences.profile.onboarded && location.pathname !== '/ayarlar');

  useEffect(() => {
    setMobileMenuOpen(false);
    const path = location.pathname;
    if (
      path !== '/' &&
      path !== '/tanitim' &&
      path !== '/ayarlar' &&
      path !== '/yasal' &&
      preferences.lastVisitedPath !== path
    ) {
      updatePreferences({ lastVisitedPath: path });
    }
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handlePomodoroTick = (event: Event) => {
      const detail = (event as CustomEvent<PomodoroLiveDetail>).detail;
      if (detail) {
        setPomodoroLive(detail);
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    window.addEventListener('dershane:pomodoro-tick', handlePomodoroTick);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
      window.removeEventListener('dershane:pomodoro-tick', handlePomodoroTick);
    };
  }, []);

  const openCommandPalette = useCallback(() => {
    setCmdOpen(true);
    setCmdQuery('');
    setCmdActiveIndex(0);

    const dialog = cmdDialogRef.current;
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    window.setTimeout(() => {
      cmdInputRef.current?.focus();
    }, 0);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCmdOpen(false);
    const dialog = cmdDialogRef.current;
    if (dialog && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || isLandingChrome) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (cmdOpen) {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cmdOpen, isLandingChrome, closeCommandPalette, openCommandPalette]);

  useEffect(() => {
    if (!cmdOpen) return;
    let cancelled = false;
    void loadGradeCurriculum(preferences.selectedGrade)
      .then((subjects) => {
        if (!cancelled) {
          setGradeTopics(subjects);
        }
      })
      .catch(() => {
        // Ignore if grade load fails
      });
    return () => {
      cancelled = true;
    };
  }, [cmdOpen, preferences.selectedGrade]);

  const commandItems = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [];

    for (const group of NAV_GROUPS) {
      for (const nav of group.items) {
        items.push({
          id: `nav:${nav.to}`,
          label: nav.label,
          category: group.title,
          to: nav.to,
          keywords: `${nav.label} ${nav.keywords}`,
        });
      }
    }

    const grades: Grade[] = [9, 10, 11];
    for (const grade of grades) {
      for (const subjectId of GRADE_SUBJECT_IDS[grade]) {
        const label = SUBJECT_LABELS[subjectId];
        items.push({
          id: `subject:${grade}:${subjectId}`,
          label: `${grade}. Sınıf ${label}`,
          category: 'Dersler',
          to: `/ders/${grade}/${subjectIdToSlug(subjectId)}`,
          keywords: `${grade} sinif ${label} ${subjectId}`,
        });
      }
    }

    if (gradeTopics) {
      for (const subject of gradeTopics) {
        const slug = subjectIdToSlug(subject.id);
        for (const unit of subject.units) {
          for (const topic of unit.topics) {
            items.push({
              id: `topic:${subject.grade}:${subject.id}:${topic.id}`,
              label: `${topic.title} (${subject.grade}. Sınıf ${subject.name})`,
              category: 'Konular',
              to: `/konu/${subject.grade}/${slug}/${topic.id}`,
              keywords: `${topic.title} ${unit.title} ${subject.name} ${topic.kazanimlar.join(' ')}`,
            });
          }
        }
      }
    }

    return items;
  }, [gradeTopics]);

  const filteredCommands = useMemo(() => {
    const q = normalizeTurkish(cmdQuery.trim());
    if (!q) {
      return commandItems.slice(0, 14);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return commandItems
      .filter((item) => {
        const hay = normalizeTurkish(
          `${item.label} ${item.category} ${item.keywords}`,
        );
        return tokens.every((token) => hay.includes(token));
      })
      .slice(0, 20);
  }, [commandItems, cmdQuery]);

  const selectCommand = useCallback(
    (item: CommandItem) => {
      closeCommandPalette();
      navigate(item.to);
    },
    [closeCommandPalette, navigate],
  );

  const handleCmdKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setCmdActiveIndex((prev) =>
        filteredCommands.length === 0 ? 0 : (prev + 1) % filteredCommands.length,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setCmdActiveIndex((prev) =>
        filteredCommands.length === 0
          ? 0
          : (prev - 1 + filteredCommands.length) % filteredCommands.length,
      );
    } else if (event.key === 'Enter' && filteredCommands[cmdActiveIndex]) {
      event.preventDefault();
      selectCommand(filteredCommands[cmdActiveIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeCommandPalette();
    }
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
    } finally {
      setInstallPrompt(null);
    }
  };

  const profileLabel =
    preferences.profile.mode === 'named' && preferences.profile.firstName
      ? `${preferences.profile.firstName} · ${preferences.selectedGrade}. Sınıf`
      : `Konuk · ${preferences.selectedGrade}. Sınıf`;

  const pomodoroLabel =
    pomodoroLive && pomodoroLive.phase !== 'idle'
      ? `${pomodoroLive.phase === 'work' ? 'Odak' : 'Mola'} ${formatCompactSeconds(pomodoroLive.remainingSeconds)}`
      : `${preferences.pomodoro.workMinutes} dk`;

  const renderNavLinks = (isCollapsed: boolean) => (
    <div className="ds-sidebar-nav">
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className="stack-xs">
          <div className="ds-nav-section-label">{group.title}</div>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                isActive ? 'ds-nav-item is-active' : 'ds-nav-item'
              }
            >
              <span className="ds-nav-icon">{item.icon}</span>
              <span className="ds-nav-label">{item.label}</span>
            </NavLink>
          ))}
        </div>
      ))}
    </div>
  );

  // Full-bleed BozkırEdu Landing chrome: minimal glass header, zero sidebar clutter
  if (isLandingChrome) {
    return (
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Ana içeriğe atla
        </a>

        <header className="ds-topbar ds-topbar--landing glass-header no-print">
          <div className="container ds-topbar-landing-inner">
            <div className="ds-topbar-left">
              <BrandMark logoSrc={logoSrc} height={24} showSubtitle />
            </div>

            <div className="ds-topbar-right">
              {preferences.profile.onboarded ? (
                <Link to="/" className="ds-btn ds-btn--primary ds-btn--sm">
                  <span className="ds-btn-icon" aria-hidden="true">
                    <IconHome size={16} />
                  </span>
                  <span className="ds-desktop-only">Kampüse geç</span>
                </Link>
              ) : null}

              <Link
                to="/ayarlar"
                className="ds-btn ds-btn--ghost ds-btn--sm"
                aria-label="Ayarlar"
              >
                <span className="ds-btn-icon" aria-hidden="true">
                  <IconSettings size={16} />
                </span>
                <span className="ds-desktop-only">Ayarlar</span>
              </Link>

              <ThemeSwitcher
                variant="popover"
                compact
                value={preferences.themeId}
                onChange={(nextTheme) => setTheme(nextTheme)}
              />
            </div>
          </div>
        </header>

        <main id="main-content" className="app-main">
          <div className="container">
            <Suspense
              fallback={
                <div className="ds-panel" style={{ paddingBlock: 'var(--space-10)' }}>
                  <LogoFillLoader logoSrc={logoSrc} label="Sayfa yükleniyor..." />
                </div>
              }
            >
              <div key={location.pathname} className="ds-route-enter">
                <Outlet />
              </div>
            </Suspense>
          </div>
        </main>

        <SiteFooter logoSrc={logoSrc} />
      </div>
    );
  }

  return (
    <div className="ds-shell">
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      {/* Desktop Collapsible Left Sidebar (76px <-> 240px) */}
      <aside
        className={
          sidebarCollapsed
            ? 'ds-sidebar is-collapsed no-print'
            : 'ds-sidebar no-print'
        }
        aria-label="Ana gezinme menüsü"
      >
        <div className="ds-sidebar-header">
          <BrandMark
            logoSrc={logoSrc}
            height={20}
            collapsed={sidebarCollapsed}
          />
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            style={{ flexShrink: 0 }}
            aria-label={
              sidebarCollapsed ? 'Yan menüyü genişlet' : 'Yan menüyü daralt'
            }
            aria-expanded={!sidebarCollapsed}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? (
              <IconPanelLeftOpen size={18} />
            ) : (
              <IconPanelLeftClose size={18} />
            )}
          </Button>
        </div>

        <nav aria-label="Yan menü bağlantıları">
          {renderNavLinks(sidebarCollapsed)}
        </nav>
      </aside>

      {/* Main Column: Topbar + Main + Footer */}
      <div className="ds-shell-body">
        <header className="ds-topbar no-print">
          <div className="ds-topbar-left">
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              className="ds-mobile-only"
              aria-label="Menüyü aç"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <IconMenu size={18} />
            </Button>

            <div className="ds-mobile-only" style={{ minWidth: 0, flexShrink: 0 }}>
              <BrandMark logoSrc={logoSrc} height={22} />
            </div>

            <button
              type="button"
              className="ds-search-trigger ds-desktop-only"
              aria-label="Hızlı arama aç (Ctrl K)"
              onClick={openCommandPalette}
            >
              <span className="cluster-sm">
                <IconSearch size={16} />
                <span className="ds-search-label">Ders, konu veya araç ara...</span>
              </span>
              <kbd className="ds-kbd">Ctrl K</kbd>
            </button>
          </div>

          <div className="ds-topbar-right">
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              className="ds-mobile-only"
              aria-label="Hızlı arama aç"
              onClick={openCommandPalette}
            >
              <IconSearch size={18} />
            </Button>

            <Link
              to="/pomodoro"
              className="ds-desktop-only"
              style={{ textDecoration: 'none' }}
              aria-label={`Pomodoro durumu: ${pomodoroLabel}`}
            >
              <Badge
                tone={
                  pomodoroLive?.running
                    ? pomodoroLive.phase === 'work'
                      ? 'accent'
                      : 'success'
                    : 'neutral'
                }
                dot={Boolean(pomodoroLive?.running)}
                icon={<IconClock size={14} />}
              >
                <span className="tabular-nums">{pomodoroLabel}</span>
              </Badge>
            </Link>

            {installPrompt ? (
              <Button
                variant="soft"
                size="sm"
                className="ds-desktop-only"
                leftIcon={<IconDownload size={15} />}
                onClick={() => void handleInstallPwa()}
              >
                Uygulamayı Kur
              </Button>
            ) : !isOnline ? (
              <span className="ds-desktop-only">
                <Badge tone="warn" icon={<IconWifiOff size={14} />}>
                  Çevrimdışı
                </Badge>
              </span>
            ) : null}

            <ThemeSwitcher
              variant="popover"
              compact
              value={preferences.themeId}
              onChange={(nextTheme) => setTheme(nextTheme)}
            />

            <Link
              to={preferences.profile.onboarded ? '/ayarlar' : '/tanitim'}
              className="ds-desktop-only"
              style={{ textDecoration: 'none' }}
              aria-label={`Öğrenci profili: ${profileLabel}`}
              title={profileLabel}
            >
              <Badge
                tone={preferences.profile.mode === 'named' ? 'accent' : 'neutral'}
                icon={<IconUser size={14} />}
              >
                <span className="ds-profile-label">{profileLabel}</span>
              </Badge>
            </Link>
          </div>
        </header>

        <main id="main-content" className="app-main">
          <div className="container">
            <Suspense
              fallback={
                <div className="ds-panel" style={{ paddingBlock: 'var(--space-10)' }}>
                  <LogoFillLoader logoSrc={logoSrc} label="Sayfa yükleniyor..." />
                </div>
              }
            >
              <div key={location.pathname} className="ds-route-enter">
                <Outlet />
              </div>
            </Suspense>
          </div>
        </main>

        <SiteFooter logoSrc={logoSrc} />
      </div>

      {/* Mobile Navigation Drawer */}
      <Modal
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="BozkırEdu"
        description="9, 10 ve 11. Sınıf Anadolu ve Fen Lisesi"
        variant="drawer"
        size="sm"
      >
        <div className="stack-sm">
          <div style={{ paddingBlockEnd: 'var(--space-2)' }}>
            <BrandMark logoSrc={logoSrc} height={22} />
          </div>
          <div className="cluster-sm">
            <Link
              to={preferences.profile.onboarded ? '/ayarlar' : '/tanitim'}
              style={{ textDecoration: 'none' }}
            >
              <Badge
                tone={preferences.profile.mode === 'named' ? 'accent' : 'neutral'}
                icon={<IconUser size={14} />}
              >
                {profileLabel}
              </Badge>
            </Link>
            <Link to="/pomodoro" style={{ textDecoration: 'none' }}>
              <Badge
                tone={pomodoroLive?.running ? 'accent' : 'neutral'}
                icon={<IconClock size={14} />}
              >
                <span className="tabular-nums">{pomodoroLabel}</span>
              </Badge>
            </Link>
            <Badge
              tone={isOnline ? 'success' : 'warn'}
              dot={isOnline}
              icon={!isOnline ? <IconWifiOff size={14} /> : undefined}
            >
              {isOnline ? 'Çevrimdışı Hazır' : 'Çevrimdışı'}
            </Badge>
            {installPrompt ? (
              <Button
                variant="soft"
                size="sm"
                leftIcon={<IconDownload size={15} />}
                onClick={() => void handleInstallPwa()}
              >
                Uygulamayı Kur
              </Button>
            ) : null}
          </div>
          <nav aria-label="Mobil gezinme menüsü">{renderNavLinks(false)}</nav>
        </div>
      </Modal>

      {/* Native <dialog> Ctrl+K Command Palette */}
      <dialog
        ref={cmdDialogRef}
        className="ds-cmd-dialog"
        aria-label="Hızlı komut ve konu arama"
        onCancel={(event) => {
          event.preventDefault();
          closeCommandPalette();
        }}
        onClick={(event) => {
          if (event.target === cmdDialogRef.current) {
            closeCommandPalette();
          }
        }}
      >
        <div className="ds-cmd-header">
          <span className="ds-nav-icon" aria-hidden="true">
            <IconSearch size={18} />
          </span>
          <input
            ref={cmdInputRef}
            type="search"
            className="ds-cmd-input"
            placeholder={`Ders, ${preferences.selectedGrade}. sınıf konusu veya araç ara...`}
            value={cmdQuery}
            onChange={(event) => {
              setCmdQuery(event.target.value);
              setCmdActiveIndex(0);
            }}
            onKeyDown={handleCmdKeyDown}
            aria-label="Ders, konu veya araç ara"
          />
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            onClick={closeCommandPalette}
            aria-label="Aramayı kapat"
          >
            <IconX size={16} />
          </Button>
        </div>

        <ul className="ds-cmd-list" role="listbox" aria-label="Arama sonuçları">
          {filteredCommands.length === 0 ? (
            <li
              className="text-sm text-muted"
              style={{ padding: 'var(--space-4)' }}
            >
              Eşleşen ders, konu veya araç bulunamadı.
            </li>
          ) : (
            filteredCommands.map((item, idx) => (
              <li
                key={item.id}
                role="option"
                aria-selected={idx === cmdActiveIndex}
              >
                <button
                  type="button"
                  className={
                    idx === cmdActiveIndex
                      ? 'ds-cmd-item is-active'
                      : 'ds-cmd-item'
                  }
                  aria-selected={idx === cmdActiveIndex}
                  onMouseEnter={() => setCmdActiveIndex(idx)}
                  onClick={() => selectCommand(item)}
                >
                  <span>{item.label}</span>
                  <Badge tone="neutral">{item.category}</Badge>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="ds-cmd-footer">
          <span className="cluster-sm">
            <kbd className="ds-kbd">↑</kbd>
            <kbd className="ds-kbd">↓</kbd>
            <span>Gezin</span>
            <kbd className="ds-kbd">Enter</kbd>
            <span>Aç</span>
            <kbd className="ds-kbd">Esc</kbd>
            <span>Kapat</span>
          </span>
          <span>{preferences.selectedGrade}. sınıf konuları aramaya dahil</span>
        </div>
      </dialog>
      <DailySplashOverlay logoSrc={logoSrc} />
    </div>
  );
}
