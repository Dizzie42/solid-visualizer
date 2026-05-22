import type { DiagramProps } from '../../types';

function Box({
  x, y, w, title, rows, accent, fill, dashed,
}: {
  x: number; y: number; w: number; title: string;
  rows: { text: string; warn?: boolean }[];
  accent: string; fill: string; dashed?: boolean;
}) {
  const headerH = 28;
  const rowH = 20;
  const h = headerH + rows.length * rowH + 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill}
        stroke={accent} strokeWidth="1.5" strokeDasharray={dashed ? '5 3' : undefined} />
      <rect x={x} y={y} width={w} height={headerH} rx="6"
        fill={accent} fillOpacity={dashed ? 0.15 : 0.25} />
      <text x={x + w / 2} y={y + 19} textAnchor="middle" fill={accent} fontSize="11"
        fontWeight="700" fontFamily="ui-monospace,monospace" fontStyle={dashed ? 'italic' : 'normal'}>
        {title}
      </text>
      {rows.map((r, i) => (
        <text key={i} x={x + 8} y={y + headerH + 14 + i * rowH}
          fill={r.warn ? '#ef4444' : '#94a3b8'}
          fontSize="10" fontFamily="ui-monospace,monospace">
          {r.warn ? '⚠ ' : '+ '}{r.text}
        </text>
      ))}
    </g>
  );
}

function Violation() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-rose" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#f43f5e" />
        </marker>
      </defs>

      {/* Fat interface */}
      <Box x={170} y={10} w={220} title="«interface» IWorker" rows={[
        { text: 'work()' },
        { text: 'eat()' },
        { text: 'sleep()' },
      ]} accent="#f43f5e" fill="#1e293b" dashed />

      {/* Human — OK */}
      <Box x={60} y={165} w={155} title="Human" rows={[
        { text: 'work()' },
        { text: 'eat()' },
        { text: 'sleep()' },
      ]} accent="#34d399" fill="#1e293b" />

      {/* Robot — forced stubs */}
      <Box x={345} y={165} w={175} title="Robot" rows={[
        { text: 'work()' },
        { text: 'eat()  ← stub!', warn: true },
        { text: 'sleep() ← stub!', warn: true },
      ]} accent="#ef4444" fill="#1e293b" />

      <line x1={137} y1={165} x2={250} y2={96} stroke="#f43f5e" strokeWidth="1"
        strokeDasharray="4 3" markerEnd="url(#arr-rose)" />
      <line x1={432} y1={165} x2={310} y2={96} stroke="#ef4444" strokeWidth="1"
        strokeDasharray="4 3" markerEnd="url(#arr-rose)" />

      <text x="280" y="298" textAnchor="middle" fill="#ef4444" fontSize="11">
        ⚠ Robot forced to implement eat() and sleep() it never uses
      </text>
    </svg>
  );
}

function Compliant() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-rose-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#f43f5e" />
        </marker>
      </defs>

      {/* Three focused interfaces */}
      {[
        { x: 30,  title: 'IWorkable',  row: 'work()',  accent: '#60a5fa' },
        { x: 210, title: 'IFeedable',  row: 'eat()',   accent: '#34d399' },
        { x: 390, title: 'ISleepable', row: 'sleep()', accent: '#a78bfa' },
      ].map(({ x, title, row, accent }) => (
        <Box key={title} x={x} y={10} w={140} title={`«i» ${title}`}
          rows={[{ text: row }]} accent={accent} fill="#0f172a" dashed />
      ))}

      {/* Human — implements all */}
      <Box x={80} y={160} w={160} title="Human" rows={[
        { text: 'work()' },
        { text: 'eat()' },
        { text: 'sleep()' },
      ]} accent="#34d399" fill="#0f172a" />

      {/* Robot — implements only IWorkable */}
      <Box x={320} y={160} w={155} title="Robot" rows={[
        { text: 'work()' },
      ]} accent="#60a5fa" fill="#0f172a" />

      {/* Human connects all 3 */}
      {[100, 280, 460].map((cx, i) => (
        <line key={i} x1={160} y1={160} x2={cx} y2={50} stroke="#34d399" strokeWidth="1"
          strokeDasharray="4 3" markerEnd="url(#arr-rose-c)" />
      ))}

      {/* Robot connects only IWorkable */}
      <line x1={397} y1={160} x2={100} y2={50} stroke="#60a5fa" strokeWidth="1"
        strokeDasharray="4 3" markerEnd="url(#arr-rose-c)" />

      <text x="280" y="298" textAnchor="middle" fill="#34d399" fontSize="11">
        ✓ Robot depends only on the interface it actually uses
      </text>
    </svg>
  );
}

export function ISPDiagram({ isViolation }: DiagramProps) {
  return isViolation ? <Violation /> : <Compliant />;
}
