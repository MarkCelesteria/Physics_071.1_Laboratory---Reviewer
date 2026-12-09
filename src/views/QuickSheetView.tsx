import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Printer, Search, X } from 'lucide-react';
import { ACTIVITY_LABELS } from '../data/lessons';
import { QUICK_SHEET_ENTRIES } from '../data/formulasAndQuickSheet';
import { ActivityId, QuickSubItem } from '../types/study';

interface QuickSheetViewProps {
  externalSearchQuery?: { query: string; nonce: number } | null;
}

interface FlatMatch {
  id: string;
  label: string;
  activityId: ActivityId;
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const QuickSheetView: React.FC<QuickSheetViewProps> = ({ externalSearchQuery }) => {
  const [activityFilter, setActivityFilter] = useState<ActivityId | 'all'>('all');
  const [summaryMode, setSummaryMode] = useState<'full' | 'short'>('full');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (externalSearchQuery && externalSearchQuery.query.trim()) {
      setActivityFilter('all');
      setSearchQuery(externalSearchQuery.query.trim());
      setActiveMatchIdx(0);
      setDropdownOpen(false);
    }
  }, [externalSearchQuery]);

  const allMatches: FlatMatch[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: FlatMatch[] = [];
    const checkText = (text: string) => text.toLowerCase().includes(q);

    for (const entry of QUICK_SHEET_ENTRIES) {
      const text = summaryMode === 'full' ? entry.meaning : entry.shortMeaning;
      if (checkText(entry.word) || checkText(text)) {
        results.push({ id: entry.id, label: entry.word, activityId: entry.activityId });
      }
      entry.subItems?.forEach((sub, sIdx) => {
        const subId = `${entry.id}-sub-${sIdx}`;
        const subText = summaryMode === 'full' ? sub.meaning : sub.shortMeaning;
        if (checkText(sub.word) || checkText(subText)) {
          results.push({ id: subId, label: `${entry.word} › ${sub.word}`, activityId: entry.activityId });
        }
      });
    }
    return results;
  }, [searchQuery, summaryMode]);

  const jumpToMatch = (idx: number) => {
    if (allMatches.length === 0) return;
    const wrapped = ((idx % allMatches.length) + allMatches.length) % allMatches.length;
    setActiveMatchIdx(wrapped);
    const target = allMatches[wrapped];

    if (activityFilter !== 'all' && activityFilter !== target.activityId) {
      setActivityFilter('all');
    }

    setHighlightedId(target.id);
    setTimeout(() => {
      const el = itemRefs.current[target.id];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  useEffect(() => {
    if (externalSearchQuery?.query.trim() && allMatches.length > 0) {
      jumpToMatch(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSearchQuery, allMatches.length]);

  const visibleEntries =
    activityFilter === 'all'
      ? QUICK_SHEET_ENTRIES
      : QUICK_SHEET_ENTRIES.filter((e) => e.activityId === activityFilter);

  const highlightText = (text: string) => {
    const q = searchQuery.trim();
    if (!q) return text;
    const regex = new RegExp(`(${escapeRegex(q)})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      part.toLowerCase() === q.toLowerCase() ? (
        <mark
          key={idx}
          className="bg-amber-200 dark:bg-amber-700/70 text-slate-900 dark:text-white px-0.5 rounded-sm"
        >
          {part}
        </mark>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const renderSubItems = (subItems: QuickSubItem[] | undefined, parentId: string) => {
    if (!subItems || subItems.length === 0) return null;
    return (
      <div className="mt-2.5 ml-3 pl-3.5 border-l border-slate-200 dark:border-slate-700 space-y-2">
        {subItems.map((sub, idx) => {
          const subId = `${parentId}-sub-${idx}`;
          const isFocused = highlightedId === subId;
          const desc = summaryMode === 'full' ? sub.meaning : sub.shortMeaning;
          return (
            <div
              key={subId}
              ref={(el) => {
                itemRefs.current[subId] = el;
              }}
              className={`rounded-lg px-2.5 py-1.5 transition-all ${
                isFocused ? 'ring-2 ring-sky-500 bg-sky-50/70 dark:bg-sky-950/50' : ''
              }`}
            >
              <span className="font-semibold text-slate-900 dark:text-white">{highlightText(sub.word)}:</span>{' '}
              <span
                className={
                  summaryMode === 'short'
                    ? 'font-mono text-xs sm:text-sm text-sky-900 dark:text-sky-200'
                    : 'text-sm text-slate-700 dark:text-slate-300'
                }
              >
                {highlightText(desc)}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Physics Formula &amp; Concept Quick Sheet
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Strict <code className="font-mono">Concept: formula &amp; rule</code> sheet with indented sub-conditions
            and instant jump-to-point search.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100 whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          <span>Print Cheat Sheet</span>
        </button>
      </div>

      {/* Controls & Jump-To-Point Search Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-3 no-print">
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          {/* Activity Filter */}
          <select
            aria-label="Filter quick sheet by activity"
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

          {/* Detail Mode Toggle */}
          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setSummaryMode('full')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                summaryMode === 'full'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              With Summary
            </button>
            <button
              type="button"
              onClick={() => setSummaryMode('short')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                summaryMode === 'short'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Short Summary
            </button>
          </div>
        </div>

        {/* Jump-To-Point Search */}
        <div className="relative flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
          <div className="relative flex-1 min-w-0 sm:min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Jump to formula, variable, or activity..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveMatchIdx(0);
                setDropdownOpen(true);
                if (!e.target.value.trim()) setHighlightedId(null);
              }}
              onFocus={() => searchQuery.trim() && setDropdownOpen(true)}
              className="w-full min-h-[44px] pl-9 pr-11 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery('');
                  setHighlightedId(null);
                  setDropdownOpen(false);
                }}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {searchQuery.trim() && (
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <span className="min-h-[44px] inline-flex items-center px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                {allMatches.length > 0 ? `${activeMatchIdx + 1}/${allMatches.length}` : '0/0'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={allMatches.length === 0}
                  onClick={() => jumpToMatch(activeMatchIdx - 1)}
                  aria-label="Previous match"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={allMatches.length === 0}
                  onClick={() => jumpToMatch(activeMatchIdx + 1)}
                  aria-label="Next match"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Clickable Match Dropdown */}
          {dropdownOpen && searchQuery.trim() && allMatches.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 z-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {allMatches.map((m, idx) => (
                <button
                  key={`${m.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    jumpToMatch(idx);
                    setDropdownOpen(false);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-left text-xs sm:text-sm hover:bg-sky-50 dark:hover:bg-sky-950/60 flex items-center justify-between gap-2"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-100 truncate">{m.label}</span>
                  <span className="font-mono text-[11px] text-slate-500 shrink-0">
                    {ACTIVITY_LABELS[m.activityId]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cheat Sheet Entries (All remain visible while searching) */}
      <div className="space-y-3">
        {visibleEntries.map((entry) => {
          const isFocused = highlightedId === entry.id;
          const desc = summaryMode === 'full' ? entry.meaning : entry.shortMeaning;
          return (
            <div
              key={entry.id}
              ref={(el) => {
                itemRefs.current[entry.id] = el;
              }}
              className={`print-break-inside-avoid rounded-xl border bg-white dark:bg-slate-900 p-4 sm:p-5 transition-all ${
                isFocused
                  ? 'border-sky-500 ring-2 ring-sky-500/70'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                {ACTIVITY_LABELS[entry.activityId]}
              </div>
              <div className="text-sm sm:text-base leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white">{highlightText(entry.word)}:</span>{' '}
                <span
                  className={
                    summaryMode === 'short'
                      ? 'font-mono text-xs sm:text-sm font-medium text-sky-800 dark:text-sky-300'
                      : 'text-slate-700 dark:text-slate-300'
                  }
                >
                  {highlightText(desc)}
                </span>
              </div>
              {renderSubItems(entry.subItems, entry.id)}
            </div>
          );
        })}
      </div>
    </div>
  );
};
