export type ActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type NavTab =
  | 'overview'
  | 'lessons'
  | 'examples'
  | 'quizzes'
  | 'glossary'
  | 'quicksheet'
  | 'mockexam';

export interface LadderStep {
  stepLabel: string;
  expression: string;
  note?: string;
}

export interface LadderBlock {
  title: string;
  given: string[];
  formula: string;
  steps: LadderStep[];
  finalAnswer: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formulas?: { label: string; equation: string; variables?: string[] }[];
  table?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
}

export interface Lesson {
  id: string;
  activityId: ActivityId;
  activityLabel: string;
  lessonNumber: number;
  title: string;
  sourcePages: string;
  readMinutes: number;
  objectives: string[];
  summaryLead: string;
  diagramId: string;
  diagramCaption: string;
  sections: LessonSection[];
  workedLadder: LadderBlock;
  concreteExamples: string[];
  examTraps: string[];
  examFocus: string[];
  keyTakeaways: string[];
  references: string[];
}

export interface ProblemAnswerField {
  key: string;
  label: string;
  unit: string;
  expectedValue: number;
  tolerance: number;
  decimals?: number;
}

export interface TableInputCell {
  inputKey: string;
  exampleValue: string;
  placeholder?: string;
  decimals?: number;
}

export type DataTableCell = string | TableInputCell;

export interface GeneratedProblemInstance {
  prompt: string;
  givenList: string[];
  practiceGivenList?: string[];
  dataTable?: {
    title?: string;
    headers: string[];
    rows: DataTableCell[][];
  };
  answerFields: ProblemAnswerField[];
  ladders: LadderBlock[];
}

export interface ProblemTemplate {
  id: string;
  activityId: ActivityId;
  lessonId: string;
  activityLabel: string;
  title: string;
  sourcePage: string;
  difficulty: 'Core' | 'Standard' | 'Multi-Step';
  conceptTag: string;
  originalProblem: GeneratedProblemInstance;
  generateVariant: () => GeneratedProblemInstance;
  examTip: string;
}

export interface QuizQuestion {
  id: string;
  activityId: ActivityId;
  lessonId: string;
  type: 'direct' | 'mcq';
  topic: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  canonicalAnswer?: string;
  explanation: string;
  ladderSteps?: LadderBlock;
}

export interface FormulaTerm {
  id: string;
  activityId: ActivityId;
  lessonId: string;
  term: string;
  category: 'Formula' | 'Apparatus' | 'Law & Principle' | 'Quantity & Unit';
  symbolOrEquation: string;
  definition: string;
  contextNote: string;
}

export interface QuickSubItem {
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickSubItem[];
}

export interface QuickDefinitionEntry {
  id: string;
  activityId: ActivityId;
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickSubItem[];
}

export interface ExamReferenceItem {
  id: string;
  activityId: ActivityId;
  lessonId: string;
  question: string;
  answer: string;
  keywords: string[];
}

export interface MockExamAttempt {
  id: string;
  dateISO: string;
  score: number;
  total: number;
  percentage: number;
  durationSeconds: number;
  perActivity: Record<string, { label: string; correct: number; total: number }>;
  missedIds: string[];
}

export interface StudyState {
  reviewedLessons: string[];
  quizAnswers: Record<string, { answer: string; isCorrect: boolean }>;
  missedQuestionIds: string[];
  solvedPracticeIds: string[];
  practiceStats: {
    attempted: number;
    correct: number;
  };
  practiceDrafts: Record<string, Record<string, string>>;
  mockHistory: MockExamAttempt[];
}
