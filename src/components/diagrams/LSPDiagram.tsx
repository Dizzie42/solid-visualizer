import type { DiagramProps } from '../../types';

function ClassBox({
  x, y, w, title, methods, accent, fill, dashed,
}: {
  x: number; y: number; w: number; title: string;
  methods: string[]; accent: string; fill: string; dashed?: boolean;
}) {
  const headerH = 30;
  const rowH = 20;
  const h = headerH + methods.length * rowH + 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill}
        stroke={accent} strokeWidth="1.5" strokeDasharray={dashed ? '5 3' : undefined} />
      <rect x={x} y={y} width={w} height={headerH} rx="6"
        fill={accent} fillOpacity={dashed ? 0.15 : 0.25} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fill={accent} fontSize="12"
        fontWeight="700" fontFamily="ui-monospace,monospace" fontStyle={dashed ? 'italic' : 'normal'}>
        {title}
      </text>
      {methods.map((m, i) => (
        <text key={i} x={x + 8} y={y + headerH + 14 + i * rowH}
          fill="#94a3b8" fontSize="10" fontFamily="ui-monospace,monospace">
          {m}
        </text>
      ))}
    </g>
  );
}

function Violation() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
        </marker>
        <marker id="arr-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
        </marker>
      </defs>

      {/* Rectangle (parent) */}
      <ClassBox x={160} y={15} w={240} title="Rectangle" methods={[
        '+ width: number',
        '+ height: number',
        '+ setWidth(w)',
        '+ setHeight(h)',
        '+ area(): w × h',
      ]} accent="#f59e0b" fill="#1e293b" />

      {/* Square (child) */}
      <ClassBox x={185} y={185} w={190} title="Square" methods={[
        '⚠ setWidth(w)  → sets both!',
        '⚠ setHeight(h) → sets both!',
        '+ area(): side²',
      ]} accent="#ef4444" fill="#1e293b" />

      {/* Inheritance arrow */}
      <line x1={280} y1={185} x2={280} y2={140} stroke="#ef4444" strokeWidth="1.5"
        markerEnd="url(#arr-red)" />

      <text x="340" y="166" fill="#ef4444" fontSize="10" fontFamily="ui-monospace,monospace">extends ⚠</text>

      {/* Warning */}
      <text x="280" y="296" textAnchor="middle" fill="#ef4444" fontSize="11">
        ⚠ Square cannot substitute Rectangle — contract broken
      </text>
    </svg>
  );
}

function Compliant() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-amber-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
        </marker>
      </defs>

      {/* Shape interface */}
      <ClassBox x={180} y={10} w={200} title="«interface» Shape" methods={[
        '+ area(): number',
        '+ perimeter(): number',
      ]} accent="#f59e0b" fill="#0f172a" dashed />

      {/* Implementations */}
      {[
        { x: 30,  title: 'Rectangle', m: ['+ setWidth(w)', '+ setHeight(h)', '+ area()', '+ perimeter()'] },
        { x: 220, title: 'Square',    m: ['+ setSide(s)', '+ area()', '+ perimeter()'] },
        { x: 380, title: 'Circle',    m: ['+ setRadius(r)', '+ area()', '+ perimeter()'] },
      ].map(({ x, title, m }) => (
        <g key={title}>
          <ClassBox x={x} y={145} w={150} title={title} methods={m} accent="#34d399" fill="#0f172a" />
          <line x1={x + 75} y1={145} x2={280} y2={82} stroke="#f59e0b" strokeWidth="1"
            strokeDasharray="4 3" markerEnd="url(#arr-amber-c)" />
        </g>
      ))}

      <text x="280" y="296" textAnchor="middle" fill="#34d399" fontSize="11">
        ✓ All shapes are fully substitutable for Shape
      </text>
    </svg>
  );
}

export function LSPDiagram({ isViolation }: DiagramProps) {
  return isViolation ? <Violation /> : <Compliant />;
}
