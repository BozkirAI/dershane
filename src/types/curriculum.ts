export type Grade = 9 | 10 | 11;

export type CurriculumVersion = 'maarif_2024' | 'eski_ayt';

export type Track = 'ortak' | 'sayisal' | 'esit_agirlik' | 'sozel';

export type SubjectId =
  | 'matematik'
  | 'fizik'
  | 'kimya'
  | 'biyoloji'
  | 'edebiyat'
  | 'tarih'
  | 'cografya'
  | 'felsefe'
  | 'ingilizce'
  | 'din_kulturu';

export type DifficultyTier = 'kazanim' | 'standart' | 'yeni_nesil' | 'derece';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
  svg?: string;
}

export interface Question {
  id: string;
  grade: Grade;
  curriculumVersion: CurriculumVersion;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  kazanimCode: string;
  difficulty: DifficultyTier;
  stem: string;
  svgDiagram?: string;
  options: QuestionOption[];
  correctKey: OptionKey;
  solutionSteps: string[];
  hint?: string;
  tags?: string[];
  source?: 'core' | 'parametric' | 'community';
}

export interface OpenEndedRubricStep {
  step: string;
  points: number;
}

export interface OpenEndedQuestion {
  id: string;
  grade: Grade;
  curriculumVersion: CurriculumVersion;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  kazanimCode: string;
  prompt: string;
  svgDiagram?: string;
  maxPoints: number;
  rubric: OpenEndedRubricStep[];
  modelAnswer: string;
}

export interface Flashcard {
  id: string;
  grade: Grade;
  curriculumVersion: CurriculumVersion;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  front: string;
  back: string;
  hint?: string;
  tags?: string[];
  svg?: string;
}

export interface KeyConcept {
  term: string;
  definition: string;
}

export interface WorkedExample {
  soru: string;
  cozum: string;
}

export interface TopicContent {
  id: string;
  unitId: string;
  title: string;
  kazanimlar: string[];
  ozet: string;
  konuAnlatimi: string;
  anahtarKavramlar: KeyConcept[];
  ornekler?: WorkedExample[];
  svgDiagramId?: string;
  simulationIds?: string[];
}

export interface UnitContent {
  id: string;
  title: string;
  order: number;
  topics: TopicContent[];
}

export interface SubjectCurriculum {
  id: SubjectId;
  name: string;
  grade: Grade;
  curriculumVersion: CurriculumVersion;
  track: Track;
  description: string;
  units: UnitContent[];
  questions: Question[];
  openEndedQuestions: OpenEndedQuestion[];
  flashcards: Flashcard[];
}
