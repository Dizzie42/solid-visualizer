import type { PrincipleId, PrincipleColor } from '../types';
import { PRINCIPLES } from '../data/principles';

const ACTIVE: Record<PrincipleColor, string> = {
  blue: 'bg-blue-500/20 border-blue-500 text-blue-300',
  violet: 'bg-violet-500/20 border-violet-500 text-violet-300',
  amber: 'bg-amber-500/20 border-amber-500 text-amber-300',
  rose: 'bg-rose-500/20 border-rose-500 text-rose-300',
  emerald: 'bg-emerald-500/20 border-emerald-500 text-emerald-300',
};

const INACTIVE = 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-400';

interface Props {
  selectedIds: Set<PrincipleId>;
  onToggle: (id: PrincipleId) => void;
}

export function PrincipleSelector({ selectedIds, onToggle }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2 px-4 mb-10">
      <span className="w-full text-center text-xs text-slate-500 mb-1 uppercase tracking-widest">
        Toggle principles
      </span>
      {PRINCIPLES.map((p) => {
        const isSelected = selectedIds.has(p.id);
        return (
          <button
            key={p.id}
            onClick={() => onToggle(p.id)}
            aria-pressed={isSelected}
            className={[
              'flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-semibold',
              'transition-all duration-200 select-none',
              isSelected ? ACTIVE[p.color] : INACTIVE,
            ].join(' ')}
          >
            <span className="text-lg font-black">{p.letter}</span>
            <span className="text-xs hidden sm:inline whitespace-nowrap">{p.name}</span>
          </button>
        );
      })}
    </div>
  );
}
