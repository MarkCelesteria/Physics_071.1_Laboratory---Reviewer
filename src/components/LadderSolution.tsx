import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LadderBlock } from '../types/study';

interface LadderSolutionProps {
  ladder: LadderBlock;
  compact?: boolean;
}

/**
 * Renders a step-by-step vertical "ladder form" physics solution:
 * Given -> Formula -> Vertical Algebraic Ladder -> Final Answer.
 * Never crams multiple sequential "=" steps onto one horizontal line.
 */
export const LadderSolution: React.FC<LadderSolutionProps> = ({ ladder, compact = false }) => {
  return (
    <div
      className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden max-w-full ${
        compact ? 'text-xs' : 'text-sm'
      }`}
    >
      <div className="px-3.5 sm:px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-slate-800 dark:text-slate-100 min-w-0">{ladder.title}</span>
        <span className="text-[11px] font-mono text-sky-700 dark:text-sky-400 whitespace-nowrap shrink-0">
          Step-by-Step Ladder
        </span>
      </div>

      <div className={compact ? 'p-3.5 space-y-3' : 'p-3.5 sm:p-5 space-y-4'}>
        {/* Given */}
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Given</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
            {ladder.given.map((item, idx) => (
              <div
                key={idx}
                className="px-2.5 py-1.5 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 break-words"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Formula */}
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Working Formula</div>
          <div className="px-3 py-2 rounded-lg bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/60 font-mono text-xs sm:text-sm font-medium text-sky-900 dark:text-sky-200 overflow-x-auto">
            {ladder.formula}
          </div>
        </div>

        {/* Vertical Ladder Steps */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Solution Ladder</div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 bg-slate-50/40 dark:bg-slate-950/40">
            {ladder.steps.map((st, idx) => {
              // Split chained " = " if present with 3+ segments so each equality gets its own vertical rung
              const parts = st.expression.split(/\s*=\s*/);
              const splitMultiEquals = parts.length > 2 && !st.expression.includes('⇒');
              return (
                <div key={idx} className="px-3 sm:px-3.5 py-2.5 flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{st.stepLabel}</span>
                    {st.note && (
                      <span className="text-[11px] text-amber-700 dark:text-amber-400 italic">{st.note}</span>
                    )}
                  </div>
                  {splitMultiEquals ? (
                    <div className="pl-2 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 space-y-1 overflow-x-auto">
                      <div className="font-medium">
                        {parts[0]} = {parts[1]}
                      </div>
                      {parts.slice(2).map((rhs, rIdx) => (
                        <div key={rIdx} className="pl-4 text-slate-700 dark:text-slate-300">
                          = {rhs}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="pl-2 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 overflow-x-auto">
                      {st.expression}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final Answer */}
        <div className="px-3.5 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 flex items-start gap-2.5 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="font-mono text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200 break-words min-w-0">
            Final Answer: {ladder.finalAnswer}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Smart auto-indentation renderer: detects numbered items (1., 2., (1), (a), Step 1:, Driver 1)
 * inside text blocks and indents sub-items beneath their intro line with a hairline stem.
 */
export const SmartIndentedBlock: React.FC<{ items: string[]; className?: string }> = ({
  items,
  className = '',
}) => {
  const numberedRegex = /^(\d+\.|[(]\d+[)]|[(][a-z][)]|Step\s+\d+:|Driver\s+\d+)/i;

  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, idx) => {
        const isNumbered = numberedRegex.test(item.trim());
        const colonSplit = item.indexOf(':');
        const hasIntroAndSub = !isNumbered && colonSplit > 0 && colonSplit < 48 && /\b(1\.|\(1\)|\(a\))/.test(item);

        if (hasIntroAndSub) {
          const intro = item.slice(0, colonSplit + 1);
          const rest = item.slice(colonSplit + 1).trim();
          const segments = rest.split(/(?=(?:\(\d+\)|\(\w\)|\d+\.))/g).map((s) => s.trim()).filter(Boolean);
          return (
            <li key={idx} className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="font-medium text-slate-900 dark:text-slate-100">{intro}</div>
              <div className="mt-1.5 ml-3 pl-3 border-l border-slate-200 dark:border-slate-700 space-y-1">
                {segments.map((seg, sIdx) => (
                  <div key={sIdx} className="text-sm">
                    {seg}
                  </div>
                ))}
              </div>
            </li>
          );
        }

        if (isNumbered) {
          const match = item.trim().match(numberedRegex);
          const prefix = match ? match[0] : '';
          const body = item.trim().slice(prefix.length).trim();
          return (
            <li
              key={idx}
              className="ml-2 pl-3 border-l border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed flex gap-2"
            >
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0 mt-0.5">
                {prefix}
              </span>
              <span>{body}</span>
            </li>
          );
        }

        return (
          <li key={idx} className="text-slate-700 dark:text-slate-300 leading-relaxed flex gap-2.5">
            <span className="text-sky-600 dark:text-sky-400 mt-1 shrink-0" aria-hidden="true">
              •
            </span>
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
};
