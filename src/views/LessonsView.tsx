import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Calculator,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Lightbulb,
  Target,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { LadderSolution, SmartIndentedBlock } from '../components/LadderSolution';
import { PhysicsDiagram } from '../components/PhysicsDiagram';
import { ActivityId } from '../types/study';

interface LessonsViewProps {
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  reviewedLessons: string[];
  onToggleReviewed: (lessonId: string) => void;
  onPracticeActivityQuiz: (activityId: ActivityId) => void;
  onOpenExamplesForLesson: (lessonId: string) => void;
}

export const LessonsView: React.FC<LessonsViewProps> = ({
  activeLessonId,
  onSelectLesson,
  reviewedLessons,
  onToggleReviewed,
  onPracticeActivityQuiz,
  onOpenExamplesForLesson,
}) => {
  const [mobileSwitcherOpen, setMobileSwitcherOpen] = useState(false);

  const activeLesson = LESSONS.find((l) => l.id === activeLessonId) ?? LESSONS[0];
  const currentIdx = LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIdx > 0 ? LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;

  const isReviewed = reviewedLessons.includes(activeLesson.id);

  const jumpToSection = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
      {/* Desktop Sticky Sidebar (All Activities in Lab Manual Order) */}
      <aside className="hidden lg:block w-80 shrink-0 sticky top-24 space-y-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Lab Activities (Intro &amp; 1–10)
          </div>

          <div className="space-y-1 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
            {LESSONS.map((lesson) => {
              const selected = lesson.id === activeLesson.id;
              const done = reviewedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-start justify-between gap-2 ${
                    selected
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 font-semibold border border-sky-200 dark:border-sky-800'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {lesson.lessonNumber === 0 ? 'Intro' : `Activity ${lesson.lessonNumber}`} · {lesson.sourcePages}
                    </div>
                    <div className="truncate">{lesson.title.replace(/^Activity \d+:\s*/, '')}</div>
                  </div>
                  {done && (
                    <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Mobile Collapsible Switcher */}
      <div className="w-full lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2">
        <button
          type="button"
          onClick={() => setMobileSwitcherOpen((o) => !o)}
          className="w-full min-h-[44px] flex items-center justify-between gap-2 px-2 text-left"
        >
          <div className="min-w-0">
            <div className="text-xs font-mono text-sky-700 dark:text-sky-400">
              {activeLesson.lessonNumber === 0 ? 'Intro' : `Activity ${activeLesson.lessonNumber}`} ·{' '}
              {activeLesson.sourcePages}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">{activeLesson.title}</div>
          </div>
          {mobileSwitcherOpen ? <ChevronUp className="w-5 h-5 shrink-0" /> : <ChevronDown className="w-5 h-5 shrink-0" />}
        </button>

        {mobileSwitcherOpen && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1 max-h-72 overflow-y-auto">
            {LESSONS.map((lesson) => {
              const selected = lesson.id === activeLesson.id;
              const done = reviewedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    onSelectLesson(lesson.id);
                    setMobileSwitcherOpen(false);
                  }}
                  className={`w-full min-h-[44px] text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between gap-2 ${
                    selected
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 font-semibold'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="truncate">{lesson.title}</span>
                  {done && <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Lesson Article */}
      <article className="flex-1 min-w-0 w-full max-w-full space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-6">
          {/* Top Metadata & Mark as Reviewed Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  {activeLesson.activityLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeLesson.sourcePages}</span>
                <span aria-hidden="true">·</span>
                <span>{activeLesson.readMinutes} min study</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                {activeLesson.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => onToggleReviewed(activeLesson.id)}
              className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isReviewed
                  ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isReviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
            </button>
          </div>

          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">{activeLesson.summaryLead}</p>

          {/* Section Jump Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">Jump to:</span>
            <button
              type="button"
              onClick={() => jumpToSection(`sec-obj-${activeLesson.id}`)}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              Objectives &amp; Diagram
            </button>
            <button
              type="button"
              onClick={() => jumpToSection(`sec-theory-${activeLesson.id}`)}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              Formulas &amp; Data
            </button>
            <button
              type="button"
              onClick={() => jumpToSection(`sec-ladder-${activeLesson.id}`)}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              Ladder Solution
            </button>
            <button
              type="button"
              onClick={() => jumpToSection(`sec-traps-${activeLesson.id}`)}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              Exam Traps
            </button>
          </div>

          {/* Enabling Objectives */}
          <div
            id={`sec-obj-${activeLesson.id}`}
            className="scroll-mt-28 md:scroll-mt-24 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Target className="w-4 h-4 text-sky-700 dark:text-sky-400" />
              <span>Enabling Objectives</span>
            </div>
            <SmartIndentedBlock items={activeLesson.objectives} className="text-sm" />
          </div>

          {/* Custom Inline SVG Apparatus Diagram */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 sm:p-5 space-y-2">
            <PhysicsDiagram diagramId={activeLesson.diagramId} />
            <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-medium">
              {activeLesson.diagramCaption}
            </p>
          </div>

          {/* Structured Sections + Formulas + Tables */}
          <div id={`sec-theory-${activeLesson.id}`} className="scroll-mt-28 md:scroll-mt-24 space-y-8">
            {activeLesson.sections.map((section, sIdx) => (
              <section key={sIdx} className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
                <div className="space-y-3">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <SmartIndentedBlock items={section.bullets} className="text-sm sm:text-base" />
                )}

                {section.formulas && section.formulas.length > 0 && (
                  <div className="grid grid-cols-1 gap-3">
                    {section.formulas.map((f, fIdx) => (
                      <div
                        key={fIdx}
                        className="rounded-xl border border-sky-200/80 dark:border-sky-900/70 bg-sky-50/50 dark:bg-sky-950/30 p-4 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">{f.label}</div>
                        <div className="font-mono text-sm sm:text-base font-semibold text-slate-900 dark:text-white overflow-x-auto">
                          {f.equation}
                        </div>
                        {f.variables && f.variables.length > 0 && (
                          <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono">
                            {f.variables.map((v, vIdx) => (
                              <span key={vIdx}>· {v}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {section.table && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {section.table.title}
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                          <tr>
                            {section.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono tabular-nums">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white dark:bg-slate-900">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3.5 py-2 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Step-by-Step Ladder Worked Solution */}
          <div id={`sec-ladder-${activeLesson.id}`} className="scroll-mt-28 md:scroll-mt-24 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Step-by-Step Worked Solution</h2>
              <button
                type="button"
                onClick={() => onOpenExamplesForLesson(activeLesson.id)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Practice with New Values</span>
              </button>
            </div>
            <LadderSolution ladder={activeLesson.workedLadder} />
          </div>

          {/* Concrete Examples & Common Exam Traps */}
          <div id={`sec-traps-${activeLesson.id}`} className="scroll-mt-28 md:scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Lightbulb className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                <span>Concrete Lab Examples</span>
              </div>
              <SmartIndentedBlock items={activeLesson.concreteExamples} className="text-sm" />
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/60 dark:bg-amber-950/30 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>Common Exam Traps</span>
              </div>
              <SmartIndentedBlock items={activeLesson.examTraps} className="text-sm" />
            </div>
          </div>

          {/* Exam Focus & Key Takeaways */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Exam Focus</h3>
              <SmartIndentedBlock items={activeLesson.examFocus} className="text-sm" />
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Key Takeaways</h3>
              <SmartIndentedBlock items={activeLesson.keyTakeaways} className="text-sm" />
            </div>
          </div>

          {/* Lesson Summary & Backtrack Card (Bottom Mark as Reviewed Toggle) */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Lesson Summary &amp; Backtrack</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Source: {activeLesson.references.join(' · ')}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleReviewed(activeLesson.id)}
              className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isReviewed
                  ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isReviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Lesson Navigation */}
        <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5 sm:gap-3 pt-2">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap sm:order-3"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onPracticeActivityQuiz(activeLesson.activityId)}
            className="col-span-2 sm:col-span-1 sm:order-2 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-semibold whitespace-nowrap"
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span>
              Quiz {activeLesson.lessonNumber === 0 ? 'Error Analysis' : `Activity ${activeLesson.lessonNumber}`}
            </span>
          </button>
        </div>
      </article>
    </div>
  );
};
