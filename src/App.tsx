import {
  Component,
  lazy,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Route, Routes } from 'react-router-dom';
import { useStorage } from './hooks';
import { HomePage } from './pages/HomePage';
import { LandingPage } from './pages/LandingPage';
import { Layout } from './pages/Layout';

function lazyNamed<T extends Record<string, unknown>, K extends keyof T>(
  loader: () => Promise<T>,
  exportName: K,
) {
  return lazy(() =>
    loader().then((mod) => ({
      default: (mod[exportName] ?? mod.default) as ComponentType,
    })),
  );
}

const GradePage = lazyNamed(() => import('./pages/GradePage'), 'GradePage');
const SubjectPage = lazyNamed(
  () => import('./pages/SubjectPage'),
  'SubjectPage',
);
const TopicPage = lazyNamed(() => import('./pages/TopicPage'), 'TopicPage');
const ExamPage = lazyNamed(() => import('./pages/ExamPage'), 'ExamPage');
const QuestionBankPage = lazyNamed(
  () => import('./pages/QuestionBankPage'),
  'QuestionBankPage',
);
const ErrorBoxPage = lazyNamed(
  () => import('./pages/ErrorBoxPage'),
  'ErrorBoxPage',
);
const FlashcardsPage = lazyNamed(
  () => import('./pages/FlashcardsPage'),
  'FlashcardsPage',
);
const WrittenExamPage = lazyNamed(
  () => import('./pages/WrittenExamPage'),
  'WrittenExamPage',
);
const SimulationsPage = lazyNamed(
  () => import('./pages/SimulationsPage'),
  'SimulationsPage',
);
const PomodoroPage = lazyNamed(
  () => import('./pages/PomodoroPage'),
  'PomodoroPage',
);
const SkillTreePage = lazyNamed(
  () => import('./pages/SkillTreePage'),
  'SkillTreePage',
);
const CommunityPage = lazyNamed(
  () => import('./pages/CommunityPage'),
  'CommunityPage',
);
const DuelPage = lazyNamed(() => import('./pages/DuelPage'), 'DuelPage');
const AnalyticsPage = lazyNamed(
  () => import('./pages/AnalyticsPage'),
  'AnalyticsPage',
);
const SettingsPage = lazyNamed(
  () => import('./pages/SettingsPage'),
  'SettingsPage',
);
const SprintPage = lazyNamed(() => import('./pages/SprintPage'), 'SprintPage');
const GlossaryPage = lazyNamed(
  () => import('./pages/GlossaryPage'),
  'GlossaryPage',
);
const SchedulePage = lazyNamed(
  () => import('./pages/SchedulePage'),
  'SchedulePage',
);
const LegalPage = lazyNamed(() => import('./pages/LegalPage'), 'LegalPage');
const NotFoundPage = lazyNamed(
  () => import('./pages/NotFoundPage'),
  'NotFoundPage',
);

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Beklenmeyen bir arayüz hatası oluştu.',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error captured cleanly by boundary UI instead of leaving a blank screen
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          className="container"
          style={{ paddingBlock: 'var(--space-12)', maxWidth: '38rem' }}
        >
          <div className="ds-panel stack">
            <h1 style={{ fontSize: 'var(--text-xl)' }}>Sayfa yüklenirken hata oluştu</h1>
            <p className="text-sm text-muted">{this.state.message}</p>
            <div className="cluster-sm">
              <button
                type="button"
                className="ds-btn ds-btn--primary"
                onClick={() => window.location.reload()}
              >
                Sayfayı yenile
              </button>
              <button
                type="button"
                className="ds-btn ds-btn--outline"
                onClick={() => {
                  try {
                    localStorage.clear();
                  } catch {
                    // ignore
                  }
                  window.location.href = '/';
                }}
              >
                Yerel oturumu sıfırla
              </button>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

function RequireOnboarded({ children }: { children: ReactNode }) {
  const { preferences } = useStorage();
  return preferences.profile.onboarded ? <>{children}</> : <LandingPage />;
}

export function App() {
  return (
    <AppErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <RequireOnboarded>
                <HomePage />
              </RequireOnboarded>
            }
          />
          <Route path="/tanitim" element={<LandingPage />} />
          <Route path="/ayarlar" element={<SettingsPage />} />
          <Route path="/yasal" element={<LegalPage />} />
          <Route
            path="/sinif/:grade"
            element={
              <RequireOnboarded>
                <GradePage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/ders/:grade/:subjectId"
            element={
              <RequireOnboarded>
                <SubjectPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/konu/:grade/:subjectId/:topicId"
            element={
              <RequireOnboarded>
                <TopicPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/deneme"
            element={
              <RequireOnboarded>
                <ExamPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/soru-bankasi"
            element={
              <RequireOnboarded>
                <QuestionBankPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/hata-kutusu"
            element={
              <RequireOnboarded>
                <ErrorBoxPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/flashkartlar"
            element={
              <RequireOnboarded>
                <FlashcardsPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/yazili"
            element={
              <RequireOnboarded>
                <WrittenExamPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/sprint"
            element={
              <RequireOnboarded>
                <SprintPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/simulasyonlar"
            element={
              <RequireOnboarded>
                <SimulationsPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/pomodoro"
            element={
              <RequireOnboarded>
                <PomodoroPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/sozluk"
            element={
              <RequireOnboarded>
                <GlossaryPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/takvim"
            element={
              <RequireOnboarded>
                <SchedulePage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/yetenek-agaci"
            element={
              <RequireOnboarded>
                <SkillTreePage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/topluluk"
            element={
              <RequireOnboarded>
                <CommunityPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/duello"
            element={
              <RequireOnboarded>
                <DuelPage />
              </RequireOnboarded>
            }
          />
          <Route
            path="/analiz"
            element={
              <RequireOnboarded>
                <AnalyticsPage />
              </RequireOnboarded>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AppErrorBoundary>
  );
}

export default App;
