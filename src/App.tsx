import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { LESSONS } from './data/lessons';
import { PROBLEM_TEMPLATES } from './data/examplesAndGenerators';
import { loadStudyState, loadTheme, saveStudyState, saveTheme } from './utils/storage';
import { ActivityId, MockExamAttempt, NavTab, StudyState } from './types/study';
import { OverviewView } from './views/OverviewView';
import { LessonsView } from './views/LessonsView';
import { ExamplesView } from './views/ExamplesView';
import { QuizzesView } from './views/QuizzesView';
import { GlossaryView } from './views/GlossaryView';
import { QuickSheetView } from './views/QuickSheetView';
import { MockExamView } from './views/MockExamView';
import { StudyHelperDock } from './components/StudyHelperDock';
import { PhyLogo } from './components/PhyLogo';

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'examples', label: 'Examples' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'glossary', label: 'Formulas' },
  { id: 'quicksheet', label: 'Quick Sheet' },
  { id: 'mockexam', label: 'Mock Exam' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [studyState, setStudyState] = useState<StudyState>(() => loadStudyState());

  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(PROBLEM_TEMPLATES[0].id);

  // Quiz filters state
  const [quizActivityFilter, setQuizActivityFilter] = useState<ActivityId | 'all'>('all');
  const [quizTypeFilter, setQuizTypeFilter] = useState<'direct' | 'mcq' | 'all'>('direct');
  const [quizMissedOnly, setQuizMissedOnly] = useState<boolean>(false);

  // External Quick Sheet jump trigger
  const [sheetSearchTrigger, setSheetSearchTrigger] = useState<{ query: string; nonce: number } | null>(null);

  // Save/restore scrollY per tab
  const scrollByTabRef = useRef<Partial<Record<NavTab, number>>>({});

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveStudyState(studyState);
  }, [studyState]);

  const switchTab = (nextTab: NavTab, resetScroll = false) => {
    if (nextTab === activeTab) {
      if (resetScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrollByTabRef.current[activeTab] = window.scrollY;
    setActiveTab(nextTab);
    requestAnimationFrame(() => {
      const targetY = resetScroll ? 0 : scrollByTabRef.current[nextTab] ?? 0;
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    });
  };

  const handleToggleReviewed = (lessonId: string) => {
    setStudyState((prev) => {
      const exists = prev.reviewedLessons.includes(lessonId);
      return {
        ...prev,
        reviewedLessons: exists
          ? prev.reviewedLessons.filter((id) => id !== lessonId)
          : [...prev.reviewedLessons, lessonId],
      };
    });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    switchTab('lessons', true);
  };

  const handleOpenExamplesForLesson = (lessonId: string) => {
    const match = PROBLEM_TEMPLATES.find((p) => p.lessonId === lessonId);
    if (match) setSelectedProblemId(match.id);
    switchTab('examples', true);
  };

  const handleOpenProblem = (problemId: string) => {
    setSelectedProblemId(problemId);
    switchTab('examples', true);
  };

  const handleRecordPracticeAttempt = (problemId: string, allCorrect: boolean) => {
    setStudyState((prev) => ({
      ...prev,
      solvedPracticeIds:
        allCorrect && !prev.solvedPracticeIds.includes(problemId)
          ? [...prev.solvedPracticeIds, problemId]
          : prev.solvedPracticeIds,
      practiceStats: {
        attempted: prev.practiceStats.attempted + 1,
        correct: prev.practiceStats.correct + (allCorrect ? 1 : 0),
      },
    }));
  };

  const handleSubmitQuizAnswer = (questionId: string, answer: string, isCorrect: boolean) => {
    setStudyState((prev) => {
      const nextMissed = isCorrect
        ? prev.missedQuestionIds.filter((id) => id !== questionId)
        : prev.missedQuestionIds.includes(questionId)
        ? prev.missedQuestionIds
        : [...prev.missedQuestionIds, questionId];

      return {
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [questionId]: { answer, isCorrect },
        },
        missedQuestionIds: nextMissed,
      };
    });
  };

  const handleResetQuizProgress = () => {
    setStudyState((prev) => ({
      ...prev,
      quizAnswers: {},
      missedQuestionIds: [],
    }));
  };

  const handleSaveMockAttempt = (attempt: MockExamAttempt) => {
    setStudyState((prev) => ({
      ...prev,
      mockHistory: [attempt, ...prev.mockHistory].slice(0, 20),
    }));
  };

  const handleLaunchQuizPreset = (opts: {
    type?: 'direct' | 'mcq' | 'all';
    missedOnly?: boolean;
    activityId?: ActivityId | 'all';
  }) => {
    if (opts.type) setQuizTypeFilter(opts.type);
    if (opts.missedOnly !== undefined) setQuizMissedOnly(opts.missedOnly);
    if (opts.activityId !== undefined) setQuizActivityFilter(opts.activityId);
    switchTab('quizzes', true);
  };

  const handleJumpToQuickSheet = (query: string) => {
    switchTab('quicksheet');
    setSheetSearchTrigger({ query, nonce: Date.now() });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Locked Sticky Single-Row Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2.5 sm:gap-8">
          <button
            type="button"
            onClick={() => switchTab('overview', true)}
            className="min-h-[44px] inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            <PhyLogo className="w-7 h-7 shrink-0" />
            <span>PHY 071.1</span>
          </button>

          <nav
            aria-label="Primary study navigation"
            className="flex items-center gap-1 sm:gap-5 overflow-x-auto no-scrollbar min-w-0 flex-1 sm:flex-initial"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`min-h-[44px] inline-flex items-center px-2.5 sm:px-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-sky-700 dark:border-sky-400 text-sky-800 dark:text-sky-300 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content: All 7 Views Kept Mounted (hidden when inactive) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 sm:pt-8 pb-28">
        <div className={activeTab === 'overview' ? 'block' : 'hidden'}>
          <OverviewView
            studyState={studyState}
            onNavigate={(tab) => switchTab(tab)}
            onOpenLesson={handleOpenLesson}
            onOpenExamplesForLesson={handleOpenExamplesForLesson}
            onLaunchQuizPreset={handleLaunchQuizPreset}
          />
        </div>

        <div className={activeTab === 'lessons' ? 'block' : 'hidden'}>
          <LessonsView
            activeLessonId={activeLessonId}
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            reviewedLessons={studyState.reviewedLessons}
            onToggleReviewed={handleToggleReviewed}
            onPracticeActivityQuiz={(a) => handleLaunchQuizPreset({ activityId: a, type: 'direct', missedOnly: false })}
            onOpenExamplesForLesson={handleOpenExamplesForLesson}
          />
        </div>

        <div className={activeTab === 'examples' ? 'block' : 'hidden'}>
          <ExamplesView
            selectedProblemId={selectedProblemId}
            onSelectProblemId={setSelectedProblemId}
            solvedPracticeIds={studyState.solvedPracticeIds}
            onRecordPracticeAttempt={handleRecordPracticeAttempt}
            onOpenLesson={handleOpenLesson}
          />
        </div>

        <div className={activeTab === 'quizzes' ? 'block' : 'hidden'}>
          <QuizzesView
            quizAnswers={studyState.quizAnswers}
            missedQuestionIds={studyState.missedQuestionIds}
            onSubmitAnswer={handleSubmitQuizAnswer}
            onResetQuizProgress={handleResetQuizProgress}
            onOpenLesson={handleOpenLesson}
            activityFilter={quizActivityFilter}
            onChangeActivityFilter={setQuizActivityFilter}
            typeFilter={quizTypeFilter}
            onChangeTypeFilter={setQuizTypeFilter}
            missedOnly={quizMissedOnly}
            onChangeMissedOnly={setQuizMissedOnly}
          />
        </div>

        <div className={activeTab === 'glossary' ? 'block' : 'hidden'}>
          <GlossaryView onOpenLesson={handleOpenLesson} />
        </div>

        <div className={activeTab === 'quicksheet' ? 'block' : 'hidden'}>
          <QuickSheetView externalSearchQuery={sheetSearchTrigger} />
        </div>

        <div className={activeTab === 'mockexam' ? 'block' : 'hidden'}>
          <MockExamView mockHistory={studyState.mockHistory} onSaveAttempt={handleSaveMockAttempt} />
        </div>
      </main>

      <StudyHelperDock
        onOpenLesson={handleOpenLesson}
        onOpenProblem={handleOpenProblem}
        onJumpToQuickSheet={handleJumpToQuickSheet}
      />
    </div>
  );
}
