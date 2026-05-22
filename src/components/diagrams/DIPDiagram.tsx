import type { DiagramProps } from '../../types';

function Box({
  x, y, w, title, rows, accent, fill, dashed,
}: {
  x: number; y: number; w: number; title: string;
  rows: string[]; accent: string; fill: string; dashed?: boolean;
}) {
  const headerH = 28;
  const rowH = 18;
  const h = headerH + rows.length * rowH + 8;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill}
        stroke={accent} strokeWidth="1.5" strokeDasharray={dashed ? '5 3' : undefined} />
      <rect x={x} y={y} width={w} height={headerH} rx="6"
        fill={accent} fillOpacity={dashed ? 0.15 : 0.25} />
      <text x={x + w / 2} y={y + 19} textAnchor="middle" fill={accent}
        fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace"
        fontStyle={dashed ? 'italic' : 'normal'}>
        {title}
      </text>
      {rows.map((r, i) => (
        <text key={i} x={x + 8} y={y + headerH + 14 + i * rowH}
          fill="#94a3b8" fontSize="10" fontFamily="ui-monospace,monospace">
          + {r}
        </text>
      ))}
    </g>
  );
}

function Violation() {
  return (
    <svg viewBox="0 0 560 290" className="w-full">
      <defs>
        <marker id="arr-eme-v" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
        </marker>
      </defs>

      {/* OrderService (high-level) */}
      <Box x={165} y={10} w={230} title="OrderService" rows={[
        'db = new MySQLDatabase()',
        'notif = new GmailNotifier()',
        'processOrder(order)',
      ]} accent="#ef4444" fill="#1e293b" />

      {/* Direct arrows to concrete classes */}
      <line x1={200} y1={98} x2={100} y2={175} stroke="#ef4444" strokeWidth="2"
        markerEnd="url(#arr-eme-v)" />
      <line x1={360} y1={98} x2={420} y2={175} stroke="#ef4444" strokeWidth="2"
        markerEnd="url(#arr-eme-v)" />

      {/* Concrete classes */}
      <Box x={30} y={175} w={155} title="MySQLDatabase" rows={[
        'connect(config)',
        'query(sql)',
      ]} accent="#ef4444" fill="#1e293b" />

      <Box x={345} y={175} w={160} title="GmailNotifier" rows={[
        'sendEmail(to, body)',
      ]} accent="#ef4444" fill="#1e293b" />

      <text x="280" y="278" textAnchor="middle" fill="#ef4444" fontSize="11">
        ⚠ High-level depends directly on low-level concretions
      </text>
    </svg>
  );
}

function Compliant() {
  return (
    <svg viewBox="0 0 560 310" className="w-full">
      <defs>
        <marker id="arr-eme" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#34d399" />
        </marker>
      </defs>

      {/* OrderService */}
      <Box x={175} y={10} w={210} title="OrderService" rows={[
        'db: IDatabase',
        'notif: INotifier',
        'processOrder(order)',
      ]} accent="#34d399" fill="#0f172a" />

      {/* Abstraction layer */}
      <Box x={60} y={120} w={155} title="«i» IDatabase" rows={[
        'save(entity)',
        'findById(id)',
      ]} accent="#34d399" fill="#0f172a" dashed />

      <Box x={345} y={120} w={155} title="«i» INotifier" rows={[
        'notify(message)',
      ]} accent="#34d399" fill="#0f172a" dashed />

      {/* High-level → abstractions */}
      <line x1={230} y1={88} x2={137} y2={120} stroke="#34d399" strokeWidth="1.5"
        strokeDasharray="4 3" markerEnd="url(#arr-eme)" />
      <line x1={330} y1={88} x2={422} y2={120} stroke="#34d399" strokeWidth="1.5"
        strokeDasharray="4 3" markerEnd="url(#arr-eme)" />

      {/* Concrete implementations */}
      {[
        { x: 15,  y: 220, title: 'MySQLDB',  parent: 137, rows: ['save()', 'findById()'] },
        { x: 170, y: 220, title: 'PostgresDB', parent: 137, rows: ['save()', 'findById()'] },
        { x: 345, y: 220, title: 'GmailNoti.', parent: 422, rows: ['notify()'] },
        { x: 445, y: 220, title: 'SlackNoti.', parent: 422, rows: ['notify()'] },
      ].map(({ x, y, title, parent, rows }) => (
        <g key={title}>
          <Box x={x} y={y} w={110} title={title} rows={rows} accent="#64748b" fill="#0f172a" />
          <line x1={x + 55} y1={y} x2={parent} y2={170}
            stroke="#64748b" strokeWidth="1" markerEnd="url(#arr-eme)" />
        </g>
      ))}

      <text x="280" y="300" textAnchor="middle" fill="#34d399" fontSize="11">
        ✓ Both layers depend on abstractions — implementations are swappable
      </text>
    </svg>
  );
}

export function DIPDiagram({ isViolation }: DiagramProps) {
  return isViolation ? <Violation /> : <Compliant />;
}
