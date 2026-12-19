import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import { CodeBlock } from '../CodeBlock';

export const PropsCardBuilder: React.FC = () => {
  const [title, setTitle] = useState('React 19 + TS Mastery');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Pro'>('Intermediate');
  const [showJavaBadge, setShowJavaBadge] = useState(true);
  const [progress, setProgress] = useState(72);

  const jsxCode = `interface CourseCardProps {
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Pro';
  progressPct: number;
  javaBridge?: boolean;
}

<CourseCard
  title="${title}"
  level="${level}"
  progressPct={${progress}}
  javaBridge={${showJavaBadge}}
/>`;

  const badgeClass = level === 'Beginner' ? 'badge-success' : level === 'Intermediate' ? 'badge-ts' : 'badge-pg';

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <Sliders size={18} style={{ color: 'var(--accent-react)' }} />
          <strong>Live Props &amp; TypeScript Interface Builder</strong>
        </div>
        <span className="badge badge-react">UI = f(props)</span>
      </div>
      <div className="sandbox-body">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              title: <code style={{ marginLeft: 4 }}>string</code>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', marginTop: 4, padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-canvas)' }}
              />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              level: <code>'Beginner' | 'Intermediate' | 'Pro'</code>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Pro')}
                style={{ width: '100%', marginTop: 4, padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-canvas)' }}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Pro">Pro</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              progressPct: <code>{progress}%</code>
              <input type="range" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))} style={{ width: '100%', marginTop: 6 }} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' }}>
              <input type="checkbox" checked={showJavaBadge} onChange={(e) => setShowJavaBadge(e.target.checked)} />
              javaBridge?: <code>boolean</code>
            </label>
          </div>
          <div>
            <div className="card" style={{ marginBottom: '0.8rem', borderColor: 'var(--accent-react)', borderWidth: 1.5 }}>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                <span className={`badge ${badgeClass}`}>{level}</span>
                {showJavaBadge && <span className="badge badge-java">Java Bridge</span>}
              </div>
              <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.12rem' }}>{title || 'Untitled Course'}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <span>Completion</span>
                <strong>{progress}%</strong>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <CodeBlock code={jsxCode} lang="tsx" filename="CourseCard.tsx" />
          </div>
        </div>
      </div>
    </div>
  );
};
