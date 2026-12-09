import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Calculator, FileSearch, Search, X } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { PROBLEM_TEMPLATES } from '../data/examplesAndGenerators';
import { EXAM_REFERENCES, FORMULA_TERMS } from '../data/formulasAndQuickSheet';

interface StudyHelperDockProps {
  onOpenLesson: (lessonId: string) => void;
  onOpenProblem: (problemId: string) => void;
  onJumpToQuickSheet: (query: string) => void;
}

export const StudyHelperDock: React.FC<StudyHelperDockProps> = ({
  onOpenLesson,
  onOpenProblem,
  onJumpToQuickSheet,
}) => {
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<{ text: string; x: number; y: number } | null>(null);

  // Floating highlight chip when selecting text anywhere on page
  useEffect(() => {
    const handleMouseUp = () => {
      const sel = window.getSelection();
      const text = sel?.toString().trim() ?? '';
      if (text.length >= 3 && text.length <= 70) {
        const range = sel?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();
        if (rect && rect.width > 0) {
          setSelectedSnippet({
            text,
            x: Math.min(Math.max(12, window.innerWidth - 220), Math.max(12, rect.left)),
            y: Math.min(Math.max(64, window.innerHeight - 130), Math.max(64, rect.top - 48)),
          });
          return;
        }
      }
      setSelectedSnippet(null);
    };
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lessons = LESSONS.filter(
      (l) =>
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.summaryLead.toLowerCase().includes(q) ||
        l.keyTakeaways.some((k) => k.toLowerCase().includes(q))
    );
    const problems = PROBLEM_TEMPLATES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.conceptTag.toLowerCase().includes(q) ||
        p.originalProblem.prompt.toLowerCase().includes(q)
    );
    const formulas = FORMULA_TERMS.filter(
      (f) =>
        !q ||
        f.term.toLowerCase().includes(q) ||
        f.symbolOrEquation.toLowerCase().includes(q) ||
        f.definition.toLowerCase().includes(q)
    );
    const refs = EXAM_REFERENCES.filter(
      (r) =>
        !q ||
        r.question.toLowerCase().includes(q) ||
        r.answer.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.includes(q))
    );
    return { lessons, problems, formulas, refs };
  }, [query]);

  const handleOpenBookSearch = (overrideQuery?: string) => {
    if (overrideQuery !== undefined) setQuery(overrideQuery);
    setDrawerOpen(true);
    setSelectedSnippet(null);
  };

  const handleSheetSearch = (overrideQuery?: string) => {
    const targetQ = (overrideQuery ?? query).trim();
    onJumpToQuickSheet(targetQ);
    setSelectedSnippet(null);
  };

  return (
    <>
      {/* Floating Highlight Action Chip */}
      {selectedSnippet && (
        <div
          style={{ left: `${selectedSnippet.x}px`, top: `${selectedSnippet.y}px` }}
          className="fixed z-40 no-print flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-1"
        >
          <button
            type="button"
            onClick={() => handleOpenBookSearch(selectedSnippet.text)}
            className="min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50 whitespace-nowrap"
          >
            Search Workbook
          </button>
          <button
            type="button"
            onClick={() => handleSheetSearch(selectedSnippet.text)}
            className="min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 whitespace-nowrap"
          >
            Jump Sheet
          </button>
        </div>
      )}

      {/* Compact Fixed Bottom Search Dock (No Chatbot!) */}
      <div className="study-dock fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3 sm:px-6 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="max-w-6xl mx-auto flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search formulas, lessons, sheet..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleOpenBookSearch();
              }}
              className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="button"
            onClick={() => handleOpenBookSearch()}
            aria-label="Workbook Search"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Workbook Search</span>
          </button>

          <button
            type="button"
            onClick={() => handleSheetSearch()}
            aria-label="Sheet Search"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
          >
            <FileSearch className="w-4 h-4 text-sky-700 dark:text-sky-400" />
            <span className="hidden sm:inline">Sheet Search</span>
          </button>
        </div>
      </div>

      {/* Offline Workbook & Reference Search Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 no-print">
          <div className="w-full max-w-3xl max-h-[88vh] rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]">
            <div className="p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Search className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search lessons, problem sets, formulas, or lab Q&A..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 min-h-[44px] bg-transparent text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search drawer"
                onClick={() => setDrawerOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-6">
              {/* Problem Sets */}
              {searchResults.problems.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Worked Examples &amp; Practice Generators ({searchResults.problems.length})
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.problems.slice(0, 5).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onOpenProblem(p.id);
                          setDrawerOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {p.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                            {p.activityLabel} · {p.conceptTag}
                          </div>
                        </div>
                        <Calculator className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Lessons */}
              {searchResults.lessons.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Lab Lessons ({searchResults.lessons.length})
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.lessons.slice(0, 5).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => {
                          onOpenLesson(l.id);
                          setDrawerOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      >
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">{l.title}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{l.summaryLead}</div>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Formulas */}
              {searchResults.formulas.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Formulas &amp; Equations ({searchResults.formulas.length})
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.formulas.slice(0, 5).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          onOpenLesson(f.lessonId);
                          setDrawerOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70 space-y-1"
                      >
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">{f.term}</div>
                        <div className="text-xs font-mono text-sky-800 dark:text-sky-300">{f.symbolOrEquation}</div>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Browsable Exam Quick Q&A Directory */}
              {searchResults.refs.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Exam Quick Reference Directory ({searchResults.refs.length})
                  </div>
                  <div className="space-y-2">
                    {searchResults.refs.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3 space-y-1"
                      >
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">{r.question}</div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{r.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
