import React from 'react';

interface DiagramProps {
  kind: 'stack-map' | 'erd' | 'joins' | 'event-loop' | 'render-cycle' | 'mvcc' | 'btree';
}

export const DiagramBlock: React.FC<DiagramProps> = ({ kind }) => {
  return (
    <div
      className="card"
      style={{
        margin: '1.35rem 0',
        padding: '1.15rem',
        background: 'var(--bg-subtle)',
        overflowX: 'auto',
      }}
    >
      {kind === 'stack-map' && (
        <svg viewBox="0 0 820 250" width="100%" style={{ minWidth: 620, display: 'block' }} role="img" aria-label="Core Java vs Modern Full-Stack Architecture">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
          </defs>
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="#c2410c">CORE JAVA / SPRING STACK</text>
          <text x="20" y="148" fontSize="13" fontWeight="700" fill="#2563eb">MODERN REACT + TS + POSTGRES STACK</text>

          {[
            { x: 20, label: 'Thymeleaf / Swing', sub: 'UI Layer', color: '#ffedd5', stroke: '#c2410c' },
            { x: 225, label: 'Spring @RestController', sub: 'HTTP + Validation', color: '#ffedd5', stroke: '#c2410c' },
            { x: 430, label: 'Service + DTO Records', sub: 'Business Logic', color: '#ffedd5', stroke: '#c2410c' },
            { x: 635, label: 'JDBC + HikariCP', sub: 'Relational DB', color: '#ffedd5', stroke: '#c2410c' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={40} width="165" height="62" rx="10" fill={b.color} stroke={b.stroke} strokeWidth="1.8" />
              <text x={b.x + 82} y={67} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#18181b">{b.label}</text>
              <text x={b.x + 82} y={86} textAnchor="middle" fontSize="11" fill="#52525b">{b.sub}</text>
              {i < 3 && <line x1={b.x + 165} y1={71} x2={b.x + 201} y2={71} stroke="#64748b" strokeWidth="1.6" markerEnd="url(#arrow)" />}
              <line x1={b.x + 82} y1={104} x2={b.x + 82} y2={158} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.4" markerEnd="url(#arrow)" />
            </g>
          ))}

          {[
            { x: 20, label: 'React 19 + TS', sub: 'Components & Hooks', color: '#cffafe', stroke: '#0891b2' },
            { x: 225, label: 'Express / Fastify + Zod', sub: 'Typed API Routes', color: '#dbeafe', stroke: '#2563eb' },
            { x: 430, label: 'TS Services + Unions', sub: 'Domain Rules', color: '#dbeafe', stroke: '#2563eb' },
            { x: 635, label: 'PostgreSQL 17 + pg.Pool', sub: 'ACID + JSONB + SQL', color: '#e0e7ff', stroke: '#4f46e5' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={162} width="165" height="62" rx="10" fill={b.color} stroke={b.stroke} strokeWidth="1.8" />
              <text x={b.x + 82} y={189} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#18181b">{b.label}</text>
              <text x={b.x + 82} y={208} textAnchor="middle" fontSize="11" fill="#52525b">{b.sub}</text>
              {i < 3 && <line x1={b.x + 165} y1={193} x2={b.x + 201} y2={193} stroke="#64748b" strokeWidth="1.6" markerEnd="url(#arrow)" />}
            </g>
          ))}
        </svg>
      )}

      {kind === 'erd' && (
        <svg viewBox="0 0 820 265" width="100%" style={{ minWidth: 640, display: 'block' }} role="img" aria-label="AcademyFlow PostgreSQL ERD">
          <g>
            <rect x="20" y="25" width="175" height="122" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <rect x="20" y="25" width="175" height="30" rx="10" fill="#4f46e5" />
            <text x="107" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">students</text>
            <text x="32" y="74" fontSize="11" fontFamily="monospace" fill="#18181b">PK id (BIGINT)</text>
            <text x="32" y="92" fontSize="11" fontFamily="monospace" fill="#334155">   full_name (TEXT)</text>
            <text x="32" y="110" fontSize="11" fontFamily="monospace" fill="#334155">UQ email (TEXT)</text>
            <text x="32" y="128" fontSize="11" fontFamily="monospace" fill="#334155">   experience (TEXT)</text>
          </g>

          <g>
            <rect x="285" y="15" width="215" height="145" rx="10" fill="#fff" stroke="#0891b2" strokeWidth="2" />
            <rect x="285" y="15" width="215" height="30" rx="10" fill="#0891b2" />
            <text x="392" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">enrollments (junction)</text>
            <text x="297" y="64" fontSize="11" fontFamily="monospace" fill="#18181b">PK id (BIGINT)</text>
            <text x="297" y="82" fontSize="11" fontFamily="monospace" fill="#4f46e5">FK student_id → students</text>
            <text x="297" y="100" fontSize="11" fontFamily="monospace" fill="#4f46e5">FK course_id → courses</text>
            <text x="297" y="118" fontSize="11" fontFamily="monospace" fill="#334155">   progress_pct (0..100)</text>
            <text x="297" y="136" fontSize="11" fontFamily="monospace" fill="#334155">   status, enrolled_at</text>
          </g>

          <g>
            <rect x="595" y="25" width="205" height="122" rx="10" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <rect x="595" y="25" width="205" height="30" rx="10" fill="#4f46e5" />
            <text x="697" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">courses</text>
            <text x="607" y="74" fontSize="11" fontFamily="monospace" fill="#18181b">PK id (BIGINT)</text>
            <text x="607" y="92" fontSize="11" fontFamily="monospace" fill="#334155">   title, track, level</text>
            <text x="607" y="110" fontSize="11" fontFamily="monospace" fill="#334155">   price (NUMERIC 10,2)</text>
            <text x="607" y="128" fontSize="11" fontFamily="monospace" fill="#334155">   metadata (JSONB)</text>
          </g>

          <g>
            <rect x="175" y="182" width="215" height="72" rx="10" fill="#fff" stroke="#c2410c" strokeWidth="2" />
            <rect x="175" y="182" width="215" height="24" rx="8" fill="#c2410c" />
            <text x="282" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">orders</text>
            <text x="187" y="224" fontSize="11" fontFamily="monospace" fill="#18181b">PK id · FK student_id</text>
            <text x="187" y="241" fontSize="11" fontFamily="monospace" fill="#334155">amount_cents · status</text>
          </g>

          <g>
            <rect x="445" y="182" width="225" height="72" rx="10" fill="#fff" stroke="#059669" strokeWidth="2" />
            <rect x="445" y="182" width="225" height="24" rx="8" fill="#059669" />
            <text x="557" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">audit_log</text>
            <text x="457" y="224" fontSize="11" fontFamily="monospace" fill="#18181b">PK id · entity_type</text>
            <text x="457" y="241" fontSize="11" fontFamily="monospace" fill="#334155">payload (JSONB) · created_at</text>
          </g>

          <line x1="195" y1="82" x2="285" y2="82" stroke="#475569" strokeWidth="2" />
          <text x="235" y="75" fontSize="11" fontWeight="700" fill="#475569">1 : N</text>
          <line x1="500" y1="82" x2="595" y2="82" stroke="#475569" strokeWidth="2" />
          <text x="542" y="75" fontSize="11" fontWeight="700" fill="#475569">N : 1</text>
          <path d="M107,147 L107,218 L175,218" fill="none" stroke="#c2410c" strokeWidth="1.8" />
          <text x="115" y="210" fontSize="10.5" fontWeight="700" fill="#c2410c">1 : N</text>
        </svg>
      )}

      {kind === 'joins' && (
        <svg viewBox="0 0 800 175" width="100%" style={{ minWidth: 600, display: 'block' }} role="img" aria-label="SQL Join Types Venn Diagrams">
          {[
            { x: 95, title: 'INNER JOIN', sub: 'Matching rows only', fillA: 'none', fillB: 'none', inter: '#4f46e5' },
            { x: 295, title: 'LEFT JOIN', sub: 'All Left + matches', fillA: '#0891b2', fillB: 'none', inter: '#0891b2' },
            { x: 495, title: 'RIGHT JOIN', sub: 'Matches + all Right', fillA: 'none', fillB: '#2563eb', inter: '#2563eb' },
            { x: 695, title: 'FULL OUTER', sub: 'All rows from both', fillA: '#7c3aed', fillB: '#7c3aed', inter: '#5b21b6' },
          ].map((j, i) => (
            <g key={i}>
              <circle cx={j.x - 24} cy={78} r={42} fill={j.fillA} fillOpacity="0.35" stroke="#334155" strokeWidth="2" />
              <circle cx={j.x + 24} cy={78} r={42} fill={j.fillB} fillOpacity="0.35" stroke="#334155" strokeWidth="2" />
              <path d={`M ${j.x} 43.5 A 42 42 0 0 1 ${j.x} 112.5 A 42 42 0 0 1 ${j.x} 43.5 Z`} fill={j.inter} fillOpacity="0.72" />
              <text x={j.x - 36} y={82} textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181b">A</text>
              <text x={j.x + 36} y={82} textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181b">B</text>
              <text x={j.x} y={144} textAnchor="middle" fontSize="12" fontWeight="800" fill="#18181b">{j.title}</text>
              <text x={j.x} y={160} textAnchor="middle" fontSize="10.5" fill="#52525b">{j.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {kind === 'event-loop' && (
        <svg viewBox="0 0 800 185" width="100%" style={{ minWidth: 600, display: 'block' }} role="img" aria-label="JavaScript Event Loop Architecture">
          <rect x="25" y="28" width="160" height="125" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <text x="105" y="54" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1e3a8a">Call Stack</text>
          <rect x="45" y="70" width="120" height="28" rx="6" fill="#fff" stroke="#2563eb" />
          <text x="105" y="88" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#18181b">handleClick()</text>
          <rect x="45" y="106" width="120" height="28" rx="6" fill="#fff" stroke="#2563eb" />
          <text x="105" y="124" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#18181b">main()</text>

          <rect x="235" y="28" width="175" height="125" rx="12" fill="#cffafe" stroke="#0891b2" strokeWidth="2" />
          <text x="322" y="54" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#164e63">Web APIs / Libuv</text>
          <text x="322" y="85" textAnchor="middle" fontSize="11" fill="#334155">fetch('/api/courses')</text>
          <text x="322" y="108" textAnchor="middle" fontSize="11" fill="#334155">setTimeout(..., 0)</text>
          <text x="322" y="131" textAnchor="middle" fontSize="11" fill="#334155">DOM Click Listeners</text>

          <rect x="460" y="28" width="315" height="56" rx="10" fill="#ffedd5" stroke="#c2410c" strokeWidth="2" />
          <text x="478" y="52" fontSize="12" fontWeight="800" fill="#9a3412">1. Microtask Queue (HIGH Priority)</text>
          <text x="478" y="70" fontSize="11" fontFamily="monospace" fill="#334155">Promise.then() · await continuations</text>

          <rect x="460" y="97" width="315" height="56" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
          <text x="478" y="121" fontSize="12" fontWeight="800" fill="#312e81">2. Macrotask Queue (Next Tick)</text>
          <text x="478" y="139" fontSize="11" fontFamily="monospace" fill="#334155">setTimeout · setInterval · I/O callbacks</text>

          <text x="400" y="175" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            Event Loop Rule: When Call Stack is empty → drain ALL Microtasks → run ONE Macrotask → repeat.
          </text>
        </svg>
      )}

      {kind === 'render-cycle' && (
        <svg viewBox="0 0 800 135" width="100%" style={{ minWidth: 580, display: 'block' }} role="img" aria-label="React Render Cycle">
          {[
            { x: 20, label: '1. Trigger', sub: 'setState / props change', fill: '#ffedd5', stroke: '#c2410c' },
            { x: 215, label: '2. Render', sub: 'Call Component(props)', fill: '#dbeafe', stroke: '#2563eb' },
            { x: 410, label: '3. Diff (Fiber)', sub: 'Compare Virtual Trees', fill: '#cffafe', stroke: '#0891b2' },
            { x: 605, label: '4. Commit + Effect', sub: 'Patch DOM → run useEffect', fill: '#d1fae5', stroke: '#059669' },
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y={24} width="170" height="72" rx="12" fill={s.fill} stroke={s.stroke} strokeWidth="2" />
              <text x={s.x + 85} y={54} textAnchor="middle" fontSize="13" fontWeight="800" fill="#18181b">{s.label}</text>
              <text x={s.x + 85} y={76} textAnchor="middle" fontSize="11" fill="#334155">{s.sub}</text>
              {i < 3 && (
                <text x={s.x + 183} y={66} textAnchor="middle" fontSize="20" fontWeight="700" fill="#64748b">→</text>
              )}
            </g>
          ))}
          <text x="400" y="120" textAnchor="middle" fontSize="11" fontWeight="600" fill="#52525b">
            Pure Render Phase (no side effects!) → Atomic DOM Commit → Async Cleanup &amp; Effect Sync
          </text>
        </svg>
      )}

      {kind === 'mvcc' && (
        <svg viewBox="0 0 800 155" width="100%" style={{ minWidth: 580, display: 'block' }} role="img" aria-label="PostgreSQL MVCC Row Versions">
          <text x="400" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#312e81">PostgreSQL MVCC: Readers Never Block Writers, Writers Never Block Readers</text>
          <rect x="40" y="46" width="215" height="78" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
          <text x="147" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">Row v1 (xmin=100, xmax=105)</text>
          <text x="147" y="92" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#18181b">balance = 500.00</text>
          <text x="147" y="110" textAnchor="middle" fontSize="10.5" fill="#7f1d1d">Visible to Tx #102 (old snapshot)</text>

          <rect x="295" y="46" width="215" height="78" rx="10" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
          <text x="402" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">Row v2 (xmin=105, xmax=0)</text>
          <text x="402" y="92" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#18181b">balance = 350.00</text>
          <text x="402" y="110" textAnchor="middle" fontSize="10.5" fill="#065f46">Visible to new Tx ≥ #106</text>

          <rect x="550" y="46" width="210" height="78" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
          <text x="655" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">AUTOVACUUM</text>
          <text x="655" y="94" textAnchor="middle" fontSize="11" fill="#334155">Reclaims dead tuple v1</text>
          <text x="655" y="111" textAnchor="middle" fontSize="10.5" fill="#4f46e5">once all old snapshots finish</text>
        </svg>
      )}

      {kind === 'btree' && (
        <svg viewBox="0 0 800 175" width="100%" style={{ minWidth: 580, display: 'block' }} role="img" aria-label="B-Tree Index Lookup">
          <rect x="315" y="18" width="170" height="36" rx="8" fill="#4f46e5" />
          <text x="400" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Root: [ 50 | 120 ]</text>

          <line x1="350" y1="54" x2="180" y2="78" stroke="#475569" strokeWidth="1.6" />
          <line x1="400" y1="54" x2="400" y2="78" stroke="#475569" strokeWidth="2.4" />
          <line x1="450" y1="54" x2="620" y2="78" stroke="#475569" strokeWidth="1.6" />

          <rect x="100" y="78" width="160" height="34" rx="8" fill="#e0e7ff" stroke="#4f46e5" />
          <text x="180" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181b">[ 10 | 30 | 45 ]</text>
          <rect x="320" y="78" width="160" height="34" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.4" />
          <text x="400" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e3a8a">[ 60 | 84 | 105 ]</text>
          <rect x="540" y="78" width="160" height="34" rx="8" fill="#e0e7ff" stroke="#4f46e5" />
          <text x="620" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181b">[ 140 | 180 | 210 ]</text>

          <line x1="400" y1="112" x2="400" y2="132" stroke="#059669" strokeWidth="2.4" />
          <rect x="260" y="132" width="280" height="34" rx="8" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x="400" y="153" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">Leaf hit id=84 → Heap Tuple (page 12, slot 4)</text>
        </svg>
      )}
    </div>
  );
};
