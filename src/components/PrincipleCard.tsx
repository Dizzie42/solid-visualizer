import { useState } from 'react';
import type { ComponentType } from 'react';
import type { DiagramProps, Principle, PrincipleColor } from '../types';

const ACCENT: Record<PrincipleColor, { border: string; badge: string; heading: string }> = {
  blue:    { border: 'border-blue-500/30',    badge: 'bg-blue-500/15 text-blue-300',    heading: 'text-blue-300'    },
  violet:  { border: 'border-violet-500/30',  badge: 'bg-violet-500/15 text-violet-300', heading: 'text-violet-300'  },
  amber:   { border: 'border-amber-500/30',   badge: 'bg-amber-500/15 text-amber-300',  heading: 'text-amber-300'   },
  rose:    { border: 'border-rose-500/30',    badge: 'bg-rose-500/15 text-rose-300',    heading: 'text-rose-300'    },
  emerald: { border: 'border-emerald-500/30', badge: 'bg-emerald-500/15 text-emerald-300', heading: 'text-emerald-300' },
};

interface Props {
  principle: Principle;
  DiagramComponent: ComponentType<DiagramProps>;
}

export function PrincipleCard({ principle, DiagramComponent }: Props) {
  const [isViolation, setIsViolation] = useState(false);
  const ac = ACCENT[principle.color];

  return (
    <article
      className={[
        'bg-slate-800/40 border rounded-xl p-5 flex flex-col gap-4',
        'transition-all duration-300',
        ac.border,
      ].join(' ')}
    >
      {/* Header */}
      <header className="flex items-start gap-3">
        <span
          className={[
            'text-2xl font-black w-10 h-10 flex items-center justify-center',
            'rounded-lg shrink-0',
            ac.badge,
          ].join(' ')}
        >
          {principle.letter}
        </span>
        <div className="min-w-0">
          <h2 className={`text-lg font-bold leading-tight ${ac.heading}`}>
            {principle.fullName}
          </h2>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            {principle.description}
          </p>
        </div>
      </header>

      {/* Key rule pill */}
      <div className="flex items-center justify-between gap-3">
        <span className={`text-xs font-mono px-2 py-1 rounded ${ac.badge}`}>
          {principle.keyRule}
        </span>

        {/* Violation / Compliant toggle */}
        <div className="flex rounded-lg overflow-hidden border border-slate-700 shrink-0">
          <button
            onClick={() => setIsViolation(true)}
            className={[
              'px-3 py-1.5 text-xs font-semibold transition-colors',
              isViolation
                ? 'bg-red-500/20 text-red-300'
                : 'text-slate-500 hover:text-slate-300',
            ].join(' ')}
          >
            Violation
          </button>
          <button
            onClick={() => setIsViolation(false)}
            className={[
              'px-3 py-1.5 text-xs font-semibold transition-colors',
              !isViolation
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-500 hover:text-slate-300',
            ].join(' ')}
          >
            Compliant
          </button>
        </div>
      </div>

      {/* Diagram */}
      <div className="rounded-lg bg-slate-900/60 overflow-hidden">
        <DiagramComponent isViolation={isViolation} />
      </div>

      {/* Context hint */}
      <p className={`text-xs text-center ${isViolation ? 'text-red-400/80' : 'text-emerald-400/80'}`}>
        {isViolation ? `⚠ ${principle.violationSummary}` : `✓ ${principle.compliantSummary}`}
      </p>
    </article>
  );
}
