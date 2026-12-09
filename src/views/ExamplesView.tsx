import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  RefreshCw,
  Shuffle,
} from 'lucide-react';
import { ACTIVITY_LABELS } from '../data/lessons';
import { PROBLEM_TEMPLATES } from '../data/examplesAndGenerators';
import { LadderSolution } from '../components/LadderSolution';
import { ActivityId, GeneratedProblemInstance } from '../types/study';

interface ExamplesViewProps {
  selectedProblemId: string;
  onSelectProblemId: (id: string) => void;
  solvedPracticeIds: string[];
  onRecordPracticeAttempt: (problemId: string, allCorrect: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const ExamplesView: React.FC<ExamplesViewProps> = ({
  selectedProblemId,
  onSelectProblemId,
  solvedPracticeIds,
  onRecordPracticeAttempt,
  onOpenLesson,
}) => {
  const [activityFilter, setActivityFilter] = useState<ActivityId | 'all'>('all');
  const [modeByProblem, setModeByProblem] = useState<Record<string, 'example' | 'practice'>>({});
  const [generatedByProblem, setGeneratedByProblem] = useState<Record<string, GeneratedProblemInstance>>(() => {
    const init: Record<string, GeneratedProblemInstance> = {};
    for (const tpl of PROBLEM_TEMPLATES) {
      init[tpl.id] = tpl.generateVariant();
    }
    return init;
  });
  const [inputsByProblem, setInputsByProblem] = useState<Record<string, Record<string, string>>>({});
  const [checkResultByProblem, setCheckResultByProblem] = useState<
    Record<string, Record<string, { correct: boolean; expected: number }>>
  >({});
  const [revealLadderByProblem, setRevealLadderByProblem] = useState<Record<string, boolean>>({});

  const filteredTemplates =
    activityFilter === 'all'
      ? PROBLEM_TEMPLATES
      : PROBLEM_TEMPLATES.filter((p) => p.activityId === activityFilter);

  const activeTemplate =
    filteredTemplates.find((p) => p.id === selectedProblemId) ??
    filteredTemplates[0] ??
    PROBLEM_TEMPLATES[0];

  const activeMode = modeByProblem[activeTemplate.id] ?? 'example';
  const practiceInstance = generatedByProblem[activeTemplate.id];

  const currentInstance = activeMode === 'example' ? activeTemplate.originalProblem : practiceInstance;
  const userInputs = inputsByProblem[activeTemplate.id] ?? {};
  const checkResults = checkResultByProblem[activeTemplate.id];
  const revealLadder = revealLadderByProblem[activeTemplate.id] ?? false;

  const handleGenerateNewValues = () => {
    const fresh = activeTemplate.generateVariant();
    setGeneratedByProblem((prev) => ({ ...prev, [activeTemplate.id]: fresh }));
    setInputsByProblem((prev) => ({ ...prev, [activeTemplate.id]: {} }));
    setCheckResultByProblem((prev) => {
      const next = { ...prev };
      delete next[activeTemplate.id];
      return next;
    });
    setRevealLadderByProblem((prev) => ({ ...prev, [activeTemplate.id]: false }));
    setModeByProblem((prev) => ({ ...prev, [activeTemplate.id]: 'practice' }));
  };

  const handleInputChange = (fieldKey: string, val: string) => {
    setInputsByProblem((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...(prev[activeTemplate.id] ?? {}),
        [fieldKey]: val,
      },
    }));
  };

  const handleCheckAnswers = (e: React.FormEvent) => {
    e.preventDefault();
    const res: Record<string, { correct: boolean; expected: number }> = {};
    let allCorrect = true;
    for (const field of practiceInstance.answerFields) {
      const raw = (userInputs[field.key] ?? '').trim();
      const parsed = parseFloat(raw);
      const isOk = !Number.isNaN(parsed) && Math.abs(parsed - field.expectedValue) <= field.tolerance;
      res[field.key] = { correct: isOk, expected: field.expectedValue };
      if (!isOk) allCorrect = false;
    }
    setCheckResultByProblem((prev) => ({ ...prev, [activeTemplate.id]: res }));
    onRecordPracticeAttempt(activeTemplate.id, allCorrect);
  };

  return (
    <div className="space-y-6">
      {/* Header & Activity Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Worked Examples &amp; Value-Randomized Practice
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Every calculation set extracted from the manual includes the original worked example (step-by-step ladder)
            and a generator that creates the same question with new numbers.
          </p>
        </div>

        <select
          aria-label="Filter problem sets by activity"
          value={activityFilter}
          onChange={(e) => {
            const val = e.target.value === 'all' ? 'all' : (Number(e.target.value) as ActivityId);
            setActivityFilter(val);
          }}
          className="min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 self-start sm:self-auto"
        >
          <option value="all">All Activities ({PROBLEM_TEMPLATES.length} sets)</option>
          {(Object.keys(ACTIVITY_LABELS) as unknown as ActivityId[]).map((actId) => (
            <option key={actId} value={actId}>
              {ACTIVITY_LABELS[actId]}
            </option>
          ))}
        </select>
      </div>

      {/* Main Split: Question Set List + Active Workspace */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left List of 13 PDF Question Sets */}
        <aside className="w-full lg:w-80 shrink-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1 max-h-[32rem] lg:max-h-[calc(100vh-14rem)] overflow-y-auto">
          {filteredTemplates.map((tpl) => {
            const active = tpl.id === activeTemplate.id;
            const solved = solvedPracticeIds.includes(tpl.id);
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectProblemId(tpl.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2 ${
                  active
                    ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 border border-sky-200 dark:border-sky-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {tpl.activityLabel} · {tpl.difficulty}
                  </div>
                  <div className="text-sm font-semibold leading-snug">{tpl.title}</div>
                </div>
                {solved && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Problem Workbench */}
        <div className="flex-1 min-w-0 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6">
          {/* Metadata + Source Lesson Jump */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                  {activeTemplate.activityLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTemplate.conceptTag}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTemplate.difficulty}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {activeTemplate.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenLesson(activeTemplate.lessonId)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open Lesson</span>
            </button>
          </div>

          {/* Mode Toggle Tabs: Original PDF Example vs Generate New Values */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setModeByProblem((prev) => ({ ...prev, [activeTemplate.id]: 'example' }))}
                className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeMode === 'example'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                <span>Original PDF Example</span>
              </button>
              <button
                type="button"
                onClick={() => setModeByProblem((prev) => ({ ...prev, [activeTemplate.id]: 'practice' }))}
                className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeMode === 'practice'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Shuffle className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Practice (New Values)</span>
              </button>
            </div>

            {activeMode === 'practice' && (
              <button
                type="button"
                onClick={handleGenerateNewValues}
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Generate New Values</span>
              </button>
            )}
          </div>

          {/* Problem Statement & Given Values */}
          <div className="space-y-4">
            <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-sm sm:text-base">
              {currentInstance.prompt}
            </p>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {activeMode === 'example' ? 'Original Lab Manual Parameters' : 'Generated Practice Parameters'}
              </div>
              <ul className="space-y-1 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {currentInstance.givenList.map((g, idx) => (
                  <li key={idx}>· {g}</li>
                ))}
              </ul>
            </div>

            <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 rounded-lg px-3.5 py-2.5">
              <strong>Exam Tip:</strong> {activeTemplate.examTip}
            </div>
          </div>

          {/* Mode-Specific Body */}
          {activeMode === 'example' ? (
            <div className="space-y-4">
              {currentInstance.ladders.map((ladder, idx) => (
                <LadderSolution key={idx} ladder={ladder} />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Interactive Answer Check Form */}
              <form
                onSubmit={handleCheckAnswers}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4 bg-slate-50/50 dark:bg-slate-950/30"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Solve &amp; Check Your Calculated Answers
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {practiceInstance.answerFields.map((field) => {
                    const feedback = checkResults?.[field.key];
                    return (
                      <div key={field.key} className="space-y-1.5">
                        <label
                          htmlFor={`input-${activeTemplate.id}-${field.key}`}
                          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          {field.label} {field.unit ? `(${field.unit})` : ''}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id={`input-${activeTemplate.id}-${field.key}`}
                            type="number"
                            step="any"
                            placeholder="Enter value..."
                            value={userInputs[field.key] ?? ''}
                            onChange={(e) => handleInputChange(field.key, e.target.value)}
                            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                        </div>
                        {feedback && (
                          <div
                            className={`flex items-center gap-1.5 text-xs font-medium ${
                              feedback.correct
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {feedback.correct ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                <span>Correct (expected {feedback.expected.toFixed(field.decimals ?? 2)})</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  Not quite — expected {feedback.expected.toFixed(field.decimals ?? 2)}{' '}
                                  {field.unit}
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Check My Answer
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRevealLadderByProblem((prev) => ({
                        ...prev,
                        [activeTemplate.id]: !revealLadder,
                      }))
                    }
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap"
                  >
                    {revealLadder ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{revealLadder ? 'Hide Ladder Solution' : 'Show Step-by-Step Ladder'}</span>
                  </button>
                </div>
              </form>

              {revealLadder && (
                <div className="space-y-4">
                  {practiceInstance.ladders.map((ladder, idx) => (
                    <LadderSolution key={idx} ladder={ladder} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
