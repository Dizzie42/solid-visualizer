import type { DiagramProps } from '../../types';

function ClassBox({
  x, y, w, title, methods, accent, fill, italic,
}: {
  x: number; y: number; w: number; title: string;
  methods: string[]; accent: string; fill: string; italic?: boolean;
}) {
  const headerH = 30;
  const rowH = 20;
  const h = headerH + methods.length * rowH + 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={accent} strokeWidth="1.5" />
      <rect x={x} y={y} width={w} height={headerH} rx="6" fill={accent} fillOpacity="0.25" />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fill={accent} fontSize="12"
        fontWeight="700" fontFamily="ui-monospace,monospace" fontStyle={italic ? 'italic' : 'normal'}>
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
    <svg viewBox="0 0 560 320" className="w-full">
      {/* AreaCalculator */}
      <rect x="155" y="10" width="250" height="200" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
      <rect x="155" y="10" width="250" height="30" rx="8" fill="#ef4444" fillOpacity="0.2" />
      <text x="280" y="31" textAnchor="middle" fill="#f87171" fontSize="13" fontWeight="700" fontFamily="ui-monospace,monospace">
        AreaCalculator
      </text>

      {/* Code lines */}
      {[
        { t: 'calculateArea(shape) {', c: '#94a3b8', indent: 0 },
        { t: 'if shape == CIRCLE', c: '#60a5fa', indent: 1 },
        { t: 'return π × r²', c: '#94a3b8', indent: 2 },
        { t: 'if shape == RECTANGLE', c: '#60a5fa', indent: 1 },
        { t: 'return w × h', c: '#94a3b8', indent: 2 },
        { t: '// ← must edit to add Triangle!', c: '#ef4444', indent: 1 },
        { t: '}', c: '#94a3b8', indent: 0 },
      ].map(({ t, c, indent }, i) => (
        <text key={i} x={170 + indent * 14} y={56 + i * 20} fill={c}
          fontSize="10" fontFamily="ui-monospace,monospace">
          {t}
        </text>
      ))}

      <text x="280" y="232" textAnchor="middle" fill="#ef4444" fontSize="11">
        ⚠ Every new shape requires editing existing code
      </text>

      {/* New shape arrow (crossing out) */}
      <text x="280" y="260" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="ui-monospace,monospace">
        + Triangle? → open the class and modify it
      </text>
    </svg>
  );
}

function Compliant() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-10b981" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
        </marker>
      </defs>

      {/* Shape abstract */}
      <rect x="200" y="10" width="160" height="60" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />
      <rect x="200" y="10" width="160" height="30" rx="6" fill="#10b981" fillOpacity="0.2" />
      <text x="280" y="29" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace" fontStyle="italic">
        «interface» Shape
      </text>
      <text x="280" y="57" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="ui-monospace,monospace">
        + area(): number
      </text>

      {/* Implementations */}
      {[
        { x: 30,  title: 'Circle',    m: ['+ area(): π×r²'] },
        { x: 200, title: 'Rectangle', m: ['+ area(): w×h']  },
        { x: 370, title: 'Triangle',  m: ['+ area(): ½bh'] },
      ].map(({ x, title, m }) => (
        <g key={title}>
          <ClassBox x={x} y={130} w={140} title={title} methods={m} accent="#34d399" fill="#0f172a" />
          <line x1={x + 70} y1={130} x2={280} y2={70} stroke="#10b981" strokeWidth="1"
            strokeDasharray="4 3" markerEnd="url(#arr-10b981)" />
        </g>
      ))}

      <text x="280" y="205" textAnchor="middle" fill="#34d399" fontSize="11">
        ✓ New shapes extend Shape — existing classes never change
      </text>

      {/* "New!" badge on Triangle */}
      <rect x="400" y="117" width="36" height="16" rx="4" fill="#f59e0b" fillOpacity="0.9" />
      <text x="418" y="129" textAnchor="middle" fill="#000" fontSize="9" fontWeight="700">NEW!</text>
    </svg>
  );
}

export function OCPDiagram({ isViolation }: DiagramProps) {
  return isViolation ? <Violation /> : <Compliant />;
}
