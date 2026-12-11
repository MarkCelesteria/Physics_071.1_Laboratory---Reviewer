import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Target,
  Timer,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { PROBLEM_TEMPLATES } from '../data/examplesAndGenerators';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ActivityId, NavTab, StudyState } from '../types/study';
import { PhyLogo } from '../components/PhyLogo';

interface OverviewViewProps {
  studyState: StudyState;
  onNavigate: (tab: NavTab) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenExamplesForLesson: (lessonId: string) => void;
  onLaunchQuizPreset: (opts: {
    type?: 'direct' | 'mcq' | 'all';
    missedOnly?: boolean;
    activityId?: ActivityId | 'all';
  }) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  studyState,
  onNavigate,
  onOpenLesson,
  onOpenExamplesForLesson,
  onLaunchQuizPreset,
}) => {
  const totalLessons = LESSONS.length;
  const reviewedCount = studyState.reviewedLessons.length;
  const reviewedPct = totalLessons > 0 ? Math.round((reviewedCount / totalLessons) * 100) : 0;

  const answeredEntries = Object.entries(studyState.quizAnswers);
  const directIds = new Set(QUIZ_QUESTIONS.filter((q) => q.type === 'direct').map((q) => q.id));
  const mcqIds = new Set(QUIZ_QUESTIONS.filter((q) => q.type === 'mcq').map((q) => q.id));

  const directAnswered = answeredEntries.filter(([id]) => directIds.has(id));
  const directCorrect = directAnswered.filter(([, v]) => v.isCorrect).length;
  const directAcc = directAnswered.length > 0 ? Math.round((directCorrect / directAnswered.length) * 100) : 0;

  const mcqAnswered = answeredEntries.filter(([id]) => mcqIds.has(id));
  const mcqCorrect = mcqAnswered.filter(([, v]) => v.isCorrect).length;
  const mcqAcc = mcqAnswered.length > 0 ? Math.round((mcqCorrect / mcqAnswered.length) * 100) : 0;

  const missedCount = studyState.missedQuestionIds.length;
  const mockAvg =
    studyState.mockHistory.length > 0
      ? Math.round(
          studyState.mockHistory.reduce((acc, m) => acc + m.percentage, 0) / studyState.mockHistory.length
        )
      : null;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-700 dark:text-sky-400">
            <PhyLogo className="w-5 h-5 shrink-0" />
            <span>PHY 071.1 · Offline Lab Workbook &amp; Exam Reviewer · Error Analysis &amp; Activities 1–10</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Physics Laboratory Exam Reviewer &amp; Step-by-Step Solver
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Built directly from your 49-page laboratory manual. Review every activity, inspect vertical ladder-form
            worked examples, and generate unlimited practice problems with randomized values before exam day.
          </p>
        </div>

        {/* Quick Launch Controls */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('examples')}
            className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Calculator className="w-4 h-4 shrink-0" />
            <span>Practice ({PROBLEM_TEMPLATES.length} Sets)</span>
          </button>

          <button
            type="button"
            onClick={() => onLaunchQuizPreset({ type: 'direct', missedOnly: false, activityId: 'all' })}
            className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/70 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Target className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            <span>Identification Drill</span>
          </button>

          <button
            type="button"
            onClick={() => onLaunchQuizPreset({ type: 'all', missedOnly: true, activityId: 'all' })}
            className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/70 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Review Missed ({missedCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('mockexam')}
            className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/70 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Timer className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>Timed Mock Exam</span>
          </button>
        </div>
      </section>

      {/* Progress Stats Row */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Activities Reviewed</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {reviewedCount}/{totalLessons}
          </div>
          <div className="text-xs font-mono text-sky-700 dark:text-sky-400">{reviewedPct}% complete</div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Identification Acc.</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {directAnswered.length > 0 ? `${directAcc}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {directCorrect}/{directAnswered.length} answered
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">MCQ Accuracy</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {mcqAnswered.length > 0 ? `${mcqAcc}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {mcqCorrect}/{mcqAnswered.length} answered
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Practice Sets Solved</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {studyState.solvedPracticeIds.length}/{PROBLEM_TEMPLATES.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {studyState.practiceStats.correct}/{studyState.practiceStats.attempted} checks passed
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Mock Exam Avg.</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {mockAvg !== null ? `${mockAvg}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {studyState.mockHistory.length} saved attempt(s)
          </div>
        </div>
      </section>

      {/* Lab Activities Grid (Intro + Activities 1–10) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Laboratory Activities (Intro &amp; Activities 1–10)
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('quicksheet')}
            className="min-h-[44px] text-sm font-medium text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>Open Formula Quick Sheet</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LESSONS.map((lesson) => {
            const isDone = studyState.reviewedLessons.includes(lesson.id);
            const problemCount = PROBLEM_TEMPLATES.filter((p) => p.activityId === lesson.activityId).length;
            const quizCount = QUIZ_QUESTIONS.filter((q) => q.activityId === lesson.activityId).length;

            return (
              <div
                key={lesson.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                      {lesson.lessonNumber === 0 ? 'Introduction' : `Activity ${lesson.lessonNumber}`} ·{' '}
                      {lesson.sourcePages}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Reviewed
                      </span>
                    ) : (
                      <span className="font-mono">{lesson.readMinutes} min</span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {lesson.title.replace(/^Activity \d+:\s*/, '')}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {lesson.summaryLead}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline px-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Lesson</span>
                  </button>

                  {problemCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenExamplesForLesson(lesson.id)}
                      className="min-h-[44px] inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline px-1"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Practice ({problemCount})</span>
                    </button>
                  )}

                  {quizCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchQuizPreset({ activityId: lesson.activityId, type: 'all', missedOnly: false })
                      }
                      className="min-h-[44px] inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-1"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      <span>Quiz ({quizCount})</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
