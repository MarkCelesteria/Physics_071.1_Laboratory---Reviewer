import { StudyState } from '../types/study';

const STORAGE_KEY = 'phys101l_study_state_v1';
const THEME_KEY = 'phys101l_theme';

export const DEFAULT_STUDY_STATE: StudyState = {
  reviewedLessons: [],
  quizAnswers: {},
  missedQuestionIds: [],
  solvedPracticeIds: [],
  practiceStats: { attempted: 0, correct: 0 },
  practiceDrafts: {},
  mockHistory: [],
};

export function loadStudyState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      reviewedLessons: Array.isArray(parsed.reviewedLessons) ? parsed.reviewedLessons : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
      solvedPracticeIds: Array.isArray(parsed.solvedPracticeIds) ? parsed.solvedPracticeIds : [],
      practiceStats:
        parsed.practiceStats && typeof parsed.practiceStats.attempted === 'number'
          ? parsed.practiceStats
          : { attempted: 0, correct: 0 },
      practiceDrafts:
        parsed.practiceDrafts && typeof parsed.practiceDrafts === 'object' ? parsed.practiceDrafts : {},
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
    };
  } catch {
    return DEFAULT_STUDY_STATE;
  }
}

export function saveStudyState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in restricted storage modes
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/−/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/[°]/g, ' deg')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/,/g, '')
    .replace(/^([-+]?\d*\.?\d+)\s*([a-z%])/i, '$1 $2')
    .trim();
}

export function matchesDirectAnswer(userInput: string, acceptedAnswers: string[] = [], canonical = ''): boolean {
  const normUser = normalizeAnswer(userInput);
  if (!normUser) return false;

  const candidates = [...acceptedAnswers, canonical].filter(Boolean).map(normalizeAnswer);
  if (candidates.includes(normUser)) return true;

  // Numeric equivalence check when both parse cleanly to numbers with matching units
  const userNumMatch = normUser.match(/^[-+]?\d*\.?\d+/);
  if (userNumMatch) {
    const userVal = parseFloat(userNumMatch[0]);
    const userUnit = normUser.slice(userNumMatch[0].length).trim();
    for (const cand of candidates) {
      const candNumMatch = cand.match(/^[-+]?\d*\.?\d+/);
      if (candNumMatch) {
        const candUnit = cand.slice(candNumMatch[0].length).trim();
        if (candUnit === userUnit) {
          const candVal = parseFloat(candNumMatch[0]);
          if (Math.abs(userVal - candVal) <= Math.max(0.02, Math.abs(candVal) * 0.02)) {
            return true;
          }
        }
      }
    }
  }

  return false;
}
