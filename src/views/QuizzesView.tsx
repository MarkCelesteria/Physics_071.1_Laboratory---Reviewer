import React, { useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ACTIVITY_LABELS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { LadderSolution } from '../components/LadderSolution';
import { matchesDirectAnswer } from '../utils/storage';
import { ActivityId } from '../types/study';

interface QuizzesViewProps {
  quizAnswers: Record<string, { answer: string; isCorrect: boolean }>;
  missedQuestionIds: string[];
  onSubmitAnswer: (questionId: string, answer: string, isCorrect: boolean) => void;
  onResetQuizProgress: () => void;
  onOpenLesson: (lessonId: string) => void;
  activityFilter: ActivityId | 'all';
  onChangeActivityFilter: (a: ActivityId | 'all') => void;
  typeFilter: 'direct' | 'mcq' | 'all';
  onChangeTypeFilter: (t: 'direct' | 'mcq' | 'all') => void;
  missedOnly: boolean;
  onChangeMissedOnly: (val: boolean) => void;
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  quizAnswers,
  missedQuestionIds,
  onSubmitAnswer,
  onResetQuizProgress,
  onOpenLesson,
  activityFilter,
  onChangeActivityFilter,
  typeFilter,
  onChangeTypeFilter,
  missedOnly,
  onChangeMissedOnly,
}) => {
  const [draftInputs, setDraftInputs] = useState<Record<string, string>>({});

  const filtered = QUIZ_QUESTIONS.filter((q) => {
    if (activityFilter !== 'all' && q.activityId !== activityFilter) return false;
    if (typeFilter !== 'all' && q.type !== typeFilter) return false;
    if (missedOnly && !missedQuestionIds.includes(q.id)) return false;
    return true;
  });

  const handleDirectSubmit = (qId: string, accepted: string[] = [], canonical = '') => {
    const val = (draftInputs[qId] ?? '').trim();
    if (!val) return;
    const ok = matchesDirectAnswer(val, accepted, canonical);
    onSubmitAnswer(qId, val, ok);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Physics Drills &amp; Identification Quiz
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Practice short-answer calculation &amp; concept identification alongside balanced multiple-choice questions.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetQuizProgress}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 self-start sm:self-auto whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Quiz Answers</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {/* Activity Filter */}
          <select
            aria-label="Filter quiz questions by activity"
            value={activityFilter}
            onChange={(e) => {
              const val = e.target.value === 'all' ? 'all' : (Number(e.target.value) as ActivityId);
              onChangeActivityFilter(val);
            }}
            className="w-full sm:w-auto min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm sm:text-xs font-medium text-slate-800 dark:text-slate-100"
          >
            <option value="all">All Activities</option>
            {(Object.keys(ACTIVITY_LABELS) as unknown as ActivityId[]).map((actId) => (
              <option key={actId} value={actId}>
                {ACTIVITY_LABELS[actId]}
              </option>
            ))}
          </select>

          {/* Type Filter */}
          <div className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {(
              [
                { id: 'direct', label: 'Identification' },
                { id: 'mcq', label: 'Multiple Choice' },
                { id: 'all', label: 'All Types' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTypeFilter(t.id)}
                className={`min-h-[40px] px-2 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                  typeFilter === t.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Missed Only Toggle */}
        <button
          type="button"
          onClick={() => onChangeMissedOnly(!missedOnly)}
          className={`w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap text-center ${
            missedOnly
              ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200'
              : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          Missed Only ({missedQuestionIds.length})
        </button>
      </div>

      {/* Question Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {missedOnly
              ? 'No missed questions in this filter. Great job!'
              : 'No questions match the current filters.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((q, idx) => {
            const saved = quizAnswers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                      Q{idx + 1} · {ACTIVITY_LABELS[q.activityId]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.type === 'direct' ? 'Identification' : 'Multiple Choice'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.topic}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(q.lessonId)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline px-1 -mx-1"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Source Activity</span>
                  </button>
                </div>

                <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{q.prompt}</p>

                {q.type === 'direct' ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleDirectSubmit(q.id, q.acceptedAnswers, q.canonicalAnswer);
                    }}
                    className="flex flex-col sm:flex-row gap-2.5"
                  >
                    <input
                      type="text"
                      placeholder="Type answer (value + unit, or concept)..."
                      value={draftInputs[q.id] ?? saved?.answer ?? ''}
                      onChange={(e) => setDraftInputs((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-base sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-semibold whitespace-nowrap"
                    >
                      Check Answer
                    </button>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options?.map((opt, oIdx) => {
                      const letter = ['A', 'B', 'C', 'D'][oIdx];
                      const chosen = saved?.answer === String(oIdx);
                      const isCorrectOpt = q.correctIndex === oIdx;
                      let btnStyle =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/40 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                      if (saved) {
                        if (isCorrectOpt) {
                          btnStyle =
                            'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (chosen && !isCorrectOpt) {
                          btnStyle =
                            'border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => onSubmitAnswer(q.id, String(oIdx), oIdx === q.correctIndex)}
                          className={`min-h-[48px] px-4 py-2.5 rounded-lg border text-left text-sm transition-colors flex items-center gap-3 ${btnStyle}`}
                        >
                          <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
                            {letter}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {saved && (
                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div
                      className={`flex items-start gap-2 text-sm font-medium ${
                        saved.isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {saved.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span>
                          {saved.isCorrect ? 'Correct!' : 'Incorrect.'}{' '}
                          {q.type === 'direct' && q.canonicalAnswer ? (
                            <span className="font-mono">Canonical Answer: {q.canonicalAnswer}</span>
                          ) : null}
                        </span>
                        <p className="mt-1 text-slate-700 dark:text-slate-300 font-normal">{q.explanation}</p>
                      </div>
                    </div>

                    {q.ladderSteps && <LadderSolution ladder={q.ladderSteps} compact />}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
