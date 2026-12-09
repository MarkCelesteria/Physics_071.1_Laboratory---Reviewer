import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { ACTIVITY_LABELS } from '../data/lessons';
import { FORMULA_TERMS } from '../data/formulasAndQuickSheet';
import { ActivityId } from '../types/study';

interface GlossaryViewProps {
  onOpenLesson: (lessonId: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onOpenLesson }) => {
  const [query, setQuery] = useState('');
  const [activityFilter, setActivityFilter] = useState<ActivityId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categories = ['all', 'Formula', 'Apparatus', 'Law & Principle'];

  const filtered = FORMULA_TERMS.filter((item) => {
    if (activityFilter !== 'all' && item.activityId !== activityFilter) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        item.term.toLowerCase().includes(q) ||
        item.symbolOrEquation.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.contextNote.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Formulas, Laws &amp; Lab Apparatus Reference
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Search every equation, instrument specification, and physical principle across Intro &amp; Activities 1–10.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter formulas, symbols, or apparatus..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-2">
          <select
            aria-label="Filter formulas by activity"
            value={activityFilter}
            onChange={(e) => {
              const val = e.target.value === 'all' ? 'all' : (Number(e.target.value) as ActivityId);
              setActivityFilter(val);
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

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1 sm:gap-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-[40px] px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap truncate ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat === 'all' ? 'All Types' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                  {ACTIVITY_LABELS[item.activityId]} · {item.category}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLesson(item.lessonId)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap px-1 -mx-1"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>Open Lesson</span>
                </button>
              </div>

              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{item.term}</h2>

              <div className="px-3 py-2 rounded-lg bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-900/60 font-mono text-xs sm:text-sm font-medium text-sky-900 dark:text-sky-200 overflow-x-auto max-w-full">
                {item.symbolOrEquation}
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.definition}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              {item.contextNote}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
