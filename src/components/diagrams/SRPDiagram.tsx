import type { DiagramProps } from '../../types';

// Reusable box for UML-style class nodes
function ClassBox({
  x, y, w, title, methods, accent, fill,
}: {
  x: number; y: number; w: number; title: string;
  methods: string[]; accent: string; fill: string;
}) {
  const headerH = 30;
  const rowH = 20;
  const h = headerH + methods.length * rowH + 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={accent} strokeWidth="1.5" />
      <rect x={x} y={y} width={w} height={headerH} rx="6" fill={accent} fillOpacity="0.3" />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fill={accent} fontSize="12" fontWeight="700" fontFamily="ui-monospace,monospace">
        {title}
      </text>
      {methods.map((m, i) => (
        <text key={i} x={x + 8} y={y + headerH + 14 + i * rowH} fill="#94a3b8" fontSize="10" fontFamily="ui-monospace,monospace">
          {m}
        </text>
      ))}
    </g>
  );
}

function Violation() {
  const groups = [
    { label: 'Database',  color: '#3b82f6', methods: ['💾 saveToDatabase(user)', '💾 deleteUser(id)'] },
    { label: 'Email',     color: '#8b5cf6', methods: ['📧 sendWelcomeEmail(u)', '📧 sendPasswordReset()'] },
    { label: 'Reporting', color: '#f59e0b', methods: ['📊 generateMonthlyReport()'] },
    { label: 'Auth',      color: '#10b981', methods: ['🔐 validateCredentials()'] },
    { label: 'Logging',   color: '#f43f5e', methods: ['📝 logUserActivity(action)'] },
  ];

  let y = 52;
  const rows: { group: typeof groups[0]; y: number; h: number }[] = [];
  for (const group of groups) {
    const h = group.methods.length * 22 + 8;
    rows.push({ group, y, h });
    y += h + 4;
  }
  const boxH = y - 52 + 8;

  return (
    <svg viewBox="0 0 560 330" className="w-full">
      {/* Outer class box */}
      <rect x="130" y="10" width="300" height={boxH + 42} rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
      <rect x="130" y="10" width="300" height="34" rx="8" fill="#ef4444" fillOpacity="0.2" />
      <text x="280" y="32" textAnchor="middle" fill="#f87171" fontSize="14" fontWeight="700" fontFamily="ui-monospace,monospace">
        UserManager
      </text>

      {/* Responsibility sections */}
      {rows.map(({ group, y: gy, h }) => (
        <g key={group.label}>
          <rect x="142" y={gy} width="276" height={h} rx="4" fill={group.color} fillOpacity="0.15" stroke={group.color} strokeWidth="1" strokeOpacity="0.4" />
          {group.methods.map((m, mi) => (
            <text key={mi} x="152" y={gy + 16 + mi * 22} fill="#cbd5e1" fontSize="11" fontFamily="ui-monospace,monospace">
              + {m}
            </text>
          ))}
        </g>
      ))}

      {/* Warning */}
      <text x="280" y="315" textAnchor="middle" fill="#ef4444" fontSize="11" fontFamily="ui-monospace,monospace">
        ⚠ 5 responsibilities → 5 reasons to change
      </text>
    </svg>
  );
}

function Compliant() {
  const boxes = [
    { x: 20,  y: 30,  w: 150, title: 'User',           methods: ['+ name: string', '+ email: string'],        accent: '#60a5fa' },
    { x: 190, y: 30,  w: 160, title: 'UserRepository',  methods: ['+ save(user)',   '+ deleteById(id)'],        accent: '#34d399' },
    { x: 370, y: 30,  w: 160, title: 'EmailService',    methods: ['+ sendWelcome(u)', '+ sendReset(e)'],        accent: '#8b5cf6' },
    { x: 100, y: 170, w: 155, title: 'AuthService',     methods: ['+ validate(u)',  '+ hashPassword(p)'],       accent: '#f59e0b' },
    { x: 280, y: 170, w: 145, title: 'Logger',          methods: ['+ log(action)',  '+ getHistory()'],          accent: '#f43f5e' },
  ];

  return (
    <svg viewBox="0 0 560 310" className="w-full">
      {boxes.map((b) => (
        <ClassBox key={b.title} {...b} fill="#0f172a" />
      ))}
      <text x="280" y="295" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="ui-monospace,monospace">
        ✓ One reason to change per class
      </text>
    </svg>
  );
}

export function SRPDiagram({ isViolation }: DiagramProps) {
  return isViolation ? <Violation /> : <Compliant />;
}
