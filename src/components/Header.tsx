const LETTER_COLORS = ['#60a5fa', '#a78bfa', '#fbbf24', '#fb7185', '#34d399'];

export function Header() {
  return (
    <header className="text-center py-10 px-4">
      <div className="flex items-center justify-center gap-3 mb-3 flex-wrap">
        <div className="flex gap-0.5">
          {['S', 'O', 'L', 'I', 'D'].map((letter, i) => (
            <span
              key={letter}
              className="text-4xl font-black tracking-tight"
              style={{ color: LETTER_COLORS[i] }}
            >
              {letter}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Principles Visualizer
        </h1>
      </div>
      <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
        Interactive diagrams of the five fundamental object-oriented design
        principles. Toggle principles on/off and switch each card between a{' '}
        <span className="text-red-400 font-medium">violation</span> and a{' '}
        <span className="text-emerald-400 font-medium">compliant</span> design.
      </p>
    </header>
  );
}
