import type {
  CurriculumVersion,
  DifficultyTier,
  Grade,
  OpenEndedQuestion,
  OptionKey,
  Question,
  SubjectId,
  Track,
} from './curriculum';

export type FSRSRating = 1 | 2 | 3 | 4;

export type FSRSState = 'new' | 'learning' | 'review' | 'relearning';

export interface FSRSCardState {
  id: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: FSRSState;
  lastReview?: string;
}

export type MistakeReason =
  | 'islem_hatasi'
  | 'bilgi_eksikligi'
  | 'dikkat'
  | 'sure'
  | 'diger';

export type ErrorBoxStatus = 'active' | 'resolved' | 'mastered';

export interface ErrorBoxEntry {
  id: string;
  questionId: string;
  grade: Grade;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  kazanimCode: string;
  difficulty: DifficultyTier;
  wrongAnswer: OptionKey | null;
  correctKey: OptionKey;
  reason?: MistakeReason;
  note?: string;
  status: ErrorBoxStatus;
  attempts: number;
  addedAt: string;
  updatedAt: string;
  resolvedAt?: string;
  fsrs: FSRSCardState;
}

export type ExamMode =
  | 'sarmal'
  | 'custom'
  | 'yazili'
  | 'weekly'
  | 'duel'
  | 'diagnostic';

export type ScoringMode = 'yks_net' | 'raw';

export type DifficultyDistribution = Partial<Record<DifficultyTier, number>>;

export interface ExamConfig {
  id?: string;
  title: string;
  mode: ExamMode;
  scoringMode: ScoringMode;
  grade: Grade;
  track?: Track;
  subjectIds?: SubjectId[];
  unitIds?: string[];
  topicIds?: string[];
  difficulties?: DifficultyTier[];
  difficultyDistribution?: DifficultyDistribution;
  questionCount: number;
  durationMinutes: number;
  includeParametric?: boolean;
  seed?: number;
}

export type OptionSwitchType =
  | 'correct_to_wrong'
  | 'wrong_to_correct'
  | 'wrong_to_wrong';

export interface OptionSwitchEvent {
  from: OptionKey;
  to: OptionKey;
  atMs: number;
  type: OptionSwitchType;
}

export interface ExamAttemptAnswer {
  questionId: string;
  selectedKey: OptionKey | null;
  isCorrect: boolean;
  isBlank: boolean;
  timeMs: number;
  optionSwitches: OptionSwitchEvent[];
  flagged?: boolean;
}

export interface ExamScoreSummary {
  totalQuestions: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  rawScore: number;
  accuracyPercent: number;
}

export interface ExamSession {
  id: string;
  config: ExamConfig;
  questionIds: string[];
  answers: Record<string, ExamAttemptAnswer>;
  startedAt: string;
  completedAt?: string;
  status: 'in_progress' | 'completed' | 'abandoned';
  summary?: ExamScoreSummary;
}

export interface QuestionTelemetry {
  id: string;
  sessionId?: string;
  questionId: string;
  grade: Grade;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  kazanimCode: string;
  difficulty: DifficultyTier;
  timeMs: number;
  optionSwitches: OptionSwitchEvent[];
  isCorrect: boolean;
  isBlank: boolean;
  speedAnomaly?: boolean;
  recordedAt: string;
}

export interface AdaptiveRating {
  id: string;
  grade: Grade;
  subjectId: SubjectId;
  topicId?: string;
  rating: number;
  rd: number;
  samples: number;
  recommendedTier: DifficultyTier;
  updatedAt: string;
}

export interface OpenEndedRubricScore {
  stepIndex: number;
  step: string;
  maxPoints: number;
  awardedPoints: number;
  comment?: string;
}

export interface ByokAiConfig {
  provider: 'none' | 'openrouter' | 'openai_compatible' | 'gemini' | 'ollama';
  endpoint?: string;
  model?: string;
  apiKey?: string;
}

export interface OpenRouterFreeModel {
  id: string;
  name: string;
  contextLength?: number;
}

export interface QuestionDistractorAnalysis {
  provider: string;
  model?: string;
  whyWrong: string;
  misconception: string;
  studyTip: string;
  rawPrompt: string;
  analyzedAt: string;
}

export interface AnalyticsCoachSummary {
  provider: string;
  model?: string;
  headline: string;
  focusAreas: string[];
  threeDayPlan: string[];
  rawPrompt: string;
  analyzedAt: string;
}

export interface OpenEndedAiFeedback {
  provider: string;
  model?: string;
  summary: string;
  strengths: string[];
  improvements: string[];
  suggestedTotal?: number;
  rawPrompt?: string;
  evaluatedAt: string;
}

export interface OpenEndedSubmission {
  id: string;
  questionId: string;
  grade: Grade;
  subjectId: SubjectId;
  topicId: string;
  kazanimCode: string;
  studentAnswer: string;
  rubricScores: OpenEndedRubricScore[];
  totalScore: number;
  maxPoints: number;
  aiFeedback?: OpenEndedAiFeedback;
  submittedAt: string;
}

export interface PdfBookletConfig {
  title: string;
  subtitle?: string;
  grade: Grade;
  examType: 'osym_deneme' | 'okul_yazilisi';
  columns: 1 | 2;
  includeOpticalSheet: boolean;
  includeAnswerKey: boolean;
  includeSolutions: boolean;
  includeRubric?: boolean;
  headerNotes?: string;
  questions?: Question[];
  openEndedQuestions?: OpenEndedQuestion[];
}

export type PomodoroPhase = 'idle' | 'work' | 'short_break' | 'long_break';

export interface PomodoroConfig {
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  cyclesBeforeLongBreak: number;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  alarmTrackId: string;
  breakTrackId: string;
  ambientTrackId: string | null;
  alarmVolume: number;
  ambientVolume: number;
}

export interface PomodoroSession {
  id: string;
  startedAt: string;
  completedAt: string;
  phase: Exclude<PomodoroPhase, 'idle'>;
  plannedSeconds: number;
  actualSeconds: number;
  completed: boolean;
  grade?: Grade;
  subjectId?: SubjectId;
  topicId?: string;
  label?: string;
}

export interface AudioTrack {
  id: string;
  name: string;
  description: string;
  category: 'alarm' | 'ambient' | 'sfx';
  src: string;
  durationSec: number;
  loop: boolean;
  defaultVolume: number;
}

export interface SimulationParameter {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  defaultValue: number;
}

export interface SimulationOutputMetric {
  key: string;
  label: string;
  value: number | string;
  unit?: string;
}

export interface SimulationComputeResult {
  outputs: Record<string, number | string>;
  metrics?: SimulationOutputMetric[];
  summary?: string;
}

export interface SimulationDefinition {
  id: string;
  title: string;
  description: string;
  grade: Grade | Grade[];
  subjectId: SubjectId;
  topicIds: string[];
  parameters: SimulationParameter[];
  defaultParams: Record<string, number>;
  compute: (params: Record<string, number>) => SimulationComputeResult;
  renderSvg: (params: Record<string, number>) => string;
}

export interface ExternalSimulationLink {
  id: string;
  title: string;
  provider: 'phet' | 'geogebra';
  url: string;
  embedUrl?: string;
  license: string;
  grades: Grade[];
  subjectId: SubjectId;
  unitIds?: string[];
  description: string;
}

export interface ParametricTemplate {
  id: string;
  title: string;
  grade: Grade;
  curriculumVersion: CurriculumVersion;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  kazanimCode: string;
  difficulty: DifficultyTier;
  generate: (seed: number) => Question;
}

export interface CommunityQuestionDraft {
  id: string;
  question: Question;
  authorHandle: string;
  status: 'draft' | 'validated' | 'exported';
  upvotes: number;
  flags: number;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface LocalDuelParticipant {
  name: string;
  isBot: boolean;
  score: number;
  net: number;
  totalTimeMs: number;
  answers: Record<string, OptionKey | null>;
}

export interface LocalDuelMatch {
  id: string;
  shareCode: string;
  seed: number;
  grade: Grade;
  subjectId?: SubjectId;
  questionIds: string[];
  player: LocalDuelParticipant;
  opponent: LocalDuelParticipant;
  status: 'pending' | 'in_progress' | 'completed';
  winner?: 'player' | 'opponent' | 'draw';
  createdAt: string;
  completedAt?: string;
}

export interface LocalQAAnswer {
  id: string;
  body: string;
  authorHandle: string;
  votes: number;
  isAccepted: boolean;
  createdAt: string;
}

export interface LocalQAItem {
  id: string;
  grade: Grade;
  subjectId: SubjectId;
  topicId?: string;
  title: string;
  body: string;
  authorHandle: string;
  tags: string[];
  votes: number;
  answers: LocalQAAnswer[];
  solved: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SkillMasteryLevel =
  | 'locked'
  | 'unlocked'
  | 'practicing'
  | 'mastered';

export interface SkillTreeNode {
  id: string;
  grade: Grade;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  title: string;
  prerequisiteIds: string[];
  mastery: SkillMasteryLevel;
  progressPercent: number;
  accuracyPercent: number;
  unresolvedErrors: number;
  masteredCards: number;
  totalCards: number;
}

export type ThemeId =
  | 'saf-beyaz'
  | 'kagit-krem'
  | 'ada-cayi'
  | 'gun-isigi'
  | 'lavanta-sis'
  | 'kum-tasi'
  | 'gok-mavi'
  | 'sepya-kitap'
  | 'saf-siyah'
  | 'gece-murekkep'
  | 'orman-gece'
  | 'nordik-buz'
  | 'komur-mat'
  | 'gul-gece'
  | 'kahve-espressso'
  | 'okyanus-derin'
  | 'yuksek-kontrast';

export type AnimationMode = 'animated' | 'none';

export type ReadingScale = 'sm' | 'md' | 'lg';

export interface UserProfile {
  mode: 'guest' | 'named';
  firstName: string;
  lastName?: string;
  school?: string;
  onboarded: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExamScheduleItem {
  id: string;
  title: string;
  grade: Grade;
  subjectId: SubjectId;
  dateISO: string;
  notes?: string;
}

export interface SprintRecord {
  id: string;
  dateISO: string;
  grade: Grade;
  score: number;
  bestCombo: number;
  answered: number;
}

export interface DailyGoalSelection {
  date: string;
  id: string;
  label: string;
  targetCount: number;
  route?: string;
}

export interface UserPreferences {
  selectedGrade: Grade;
  selectedTrack: Track;
  themeId: ThemeId;
  profile: UserProfile;
  animationMode: AnimationMode;
  readingScale: ReadingScale;
  sidebarCollapsed: boolean;
  dailyActivity: Record<string, number>;
  lastDailySplashDate?: string;
  dailyGoal?: DailyGoalSelection;
  lastVisitedPath?: string;
  examSchedule: ExamScheduleItem[];
  understoodTopics: string[];
  bookmarkedTopics: string[];
  topicNotes: Record<string, string>;
  sprintBestScore: number;
  sprintHistory: SprintRecord[];
  pomodoro: PomodoroConfig;
  byokAi: ByokAiConfig;
  accessibility: {
    reducedMotion: boolean;
    highContrast: boolean;
    fontScale: number;
  };
  examDefaults: {
    scoringMode: ScoringMode;
    questionCount: number;
    durationMinutes: number;
    showTimer: boolean;
  };
  audioMuted: boolean;
  updatedAt: string;
}
