import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, History, Play, RotateCcw, XCircle } from 'lucide-react';
import { ACTIVITY_LABELS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { LadderSolution } from '../components/LadderSolution';
import { matchesDirectAnswer } from '../utils/storage';
import { MockExamAttempt, QuizQuestion } from '../types/study';

interface MockExamViewProps {
  mockHistory: MockExamAttempt[];
  onSaveAttempt: (attempt: MockExamAttempt) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockExamView: React.FC<MockExamViewProps> = ({ mockHistory, onSaveAttempt }) => {
  const [phase, setPhase] = useState<'ready' | 'active' | 'results'>('ready');
  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [latestResult, setLatestResult] = useState<MockExamAttempt | null>(null);

  const startExam = (questionCount: number, minutes: number) => {
    const picked = shuffleArray(QUIZ_QUESTIONS).slice(0, Math.min(questionCount, QUIZ_QUESTIONS.length));
    setExamQuestions(picked);
    setAnswers({});
    setSecondsLeft(minutes * 60);
    setElapsedSeconds(0);
    setLatestResult(null);
    setPhase('active');
  };

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const gradeExam = () => {
    const perActivity: Record<string, { label: string; correct: number; total: number }> = {};
    const missedIds: string[] = [];
    let score = 0;

    for (const q of examQuestions) {
      const key = String(q.activityId);
      if (!perActivity[key]) {
        perActivity[key] = { label: ACTIVITY_LABELS[q.activityId], correct: 0, total: 0 };
      }
      perActivity[key].total += 1;
      const userAns = answers[q.id] ?? '';
      const isCorrect =
        q.type === 'direct'
          ? matchesDirectAnswer(userAns, q.acceptedAnswers, q.canonicalAnswer)
          : userAns !== '' && Number(userAns) === q.correctIndex;

      if (isCorrect) {
        score += 1;
        perActivity[key].correct += 1;
      } else {
        missedIds.push(q.id);
      }
    }

    const attempt: MockExamAttempt = {
      id: `mock-${Date.now()}`,
      dateISO: new Date().toISOString(),
      score,
      total: examQuestions.length,
      percentage: Math.round((score / Math.max(1, examQuestions.length)) * 100),
      durationSeconds: elapsedSeconds,
      perActivity,
      missedIds,
    };

    setLatestResult(attempt);
    onSaveAttempt(attempt);
    setPhase('results');
  };

  useEffect(() => {
    if (phase === 'active' && secondsLeft === 0 && examQuestions.length > 0) {
      gradeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Timed Physics Mock Exam
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Mixes identification calculations and balanced multiple-choice questions across Error Analysis &amp; Activities 1–10.
        </p>
      </div>

      {phase === 'ready' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Configure Mock Exam</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Questions are drawn across Error Analysis, Length, Vectors, Projectile Motion, Atwood’s Machine,
              Friction, Energy, Hooke’s Law, Torque, Pendulum SHM, and Density.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startExam(15, 15)}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-semibold whitespace-nowrap"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>Start 15-Question Exam (15 min)</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  startExam(
                    QUIZ_QUESTIONS.length,
                    Math.max(25, Math.round((QUIZ_QUESTIONS.length * 0.5) / 5) * 5)
                  )
                }
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold whitespace-nowrap"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>
                  Full {QUIZ_QUESTIONS.length}-Question Exam (
                  {Math.max(25, Math.round((QUIZ_QUESTIONS.length * 0.5) / 5) * 5)} min)
                </span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <History className="w-4 h-4 text-sky-700 dark:text-sky-400" />
              <span>Saved Attempt History</span>
            </div>
            {mockHistory.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No completed mock exams yet. Complete a timed exam to track your score progression.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                {mockHistory.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-sm">
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200 font-mono tabular-nums">
                        {item.score}/{item.total} ({item.percentage}%)
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(item.dateISO).toLocaleDateString()} · {formatTime(item.durationSeconds)} elapsed
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'active' && (
        <div className="space-y-5">
          <div className="sticky top-16 sm:top-20 z-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3.5 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 shadow-sm">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              <Clock className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {Object.keys(answers).filter((k) => answers[k].trim() !== '').length}/{examQuestions.length} done
            </div>
            <button
              type="button"
              onClick={gradeExam}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 text-white text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              Submit Exam
            </button>
          </div>

          <div className="space-y-4">
            {examQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
              >
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Question {idx + 1} · {ACTIVITY_LABELS[q.activityId]} · {q.type === 'direct' ? 'Identification' : 'MCQ'}
                </div>
                <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{q.prompt}</p>

                {q.type === 'direct' ? (
                  <input
                    type="text"
                    placeholder="Enter numerical answer + unit or concept..."
                    value={answers[q.id] ?? ''}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-base sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options?.map((opt, oIdx) => {
                      const selected = answers[q.id] === String(oIdx);
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: String(oIdx) }))}
                          className={`min-h-[48px] px-3.5 py-2.5 rounded-lg border text-left text-sm flex items-center gap-2.5 ${
                            selected
                              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 font-semibold'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="font-mono text-xs font-bold shrink-0">{['A', 'B', 'C', 'D'][oIdx]}.</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'results' && latestResult && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-sky-700 dark:text-sky-400">Exam Results</div>
                <h2 className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {latestResult.score}/{latestResult.total} ({latestResult.percentage}%)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPhase('ready')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
              >
                <RotateCcw className="w-4 h-4" />
                <span>New Mock Exam</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {Object.entries(latestResult.perActivity).map(([key, stat]) => (
                <div
                  key={key}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{stat.label}</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {stat.correct}/{stat.total}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review Questions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Answer Review &amp; Ladder Solutions</h3>
            {examQuestions.map((q, idx) => {
              const missed = latestResult.missedIds.includes(q.id);
              const userAns = answers[q.id] ?? '';
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {missed ? (
                      <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
                        <XCircle className="w-4 h-4" /> Q{idx + 1} Missed · {ACTIVITY_LABELS[q.activityId]}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" /> Q{idx + 1} Correct · {ACTIVITY_LABELS[q.activityId]}
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">{q.prompt}</p>
                  <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
                    Your Answer:{' '}
                    {q.type === 'direct'
                      ? userAns || '—'
                      : userAns !== ''
                      ? q.options?.[Number(userAns)]
                      : '—'}{' '}
                    | Correct:{' '}
                    {q.type === 'direct' ? q.canonicalAnswer : q.options?.[q.correctIndex ?? 0]}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{q.explanation}</p>
                  {q.ladderSteps && <LadderSolution ladder={q.ladderSteps} compact />}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
