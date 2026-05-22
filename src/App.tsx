import { Header } from './components/Header';
import { PrincipleSelector } from './components/PrincipleSelector';
import { PrincipleCard } from './components/PrincipleCard';
import { DIAGRAM_REGISTRY } from './components/diagrams/diagramRegistry';
import { usePrinciples } from './hooks/usePrinciples';

export default function App() {
  const { selectedIds, toggle, selectedPrinciples } = usePrinciples();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <Header />
        <PrincipleSelector selectedIds={selectedIds} onToggle={toggle} />

        {selectedPrinciples.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <p className="text-5xl mb-4">◌</p>
            <p className="text-lg">Select at least one principle above to begin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-16">
            {selectedPrinciples.map((principle) => (
              <PrincipleCard
                key={principle.id}
                principle={principle}
                DiagramComponent={DIAGRAM_REGISTRY[principle.id]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
