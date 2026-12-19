import React, { useEffect, useState } from 'react';
import { Atom, Cpu, Database, FlaskConical, GitBranch, Sliders } from 'lucide-react';
import { DiscriminatedUnionLab } from '../components/sandboxes/DiscriminatedUnionLab';
import { EventLoopSim } from '../components/sandboxes/EventLoopSim';
import { PropsCardBuilder } from '../components/sandboxes/PropsCardBuilder';
import { ReactVisualizer } from '../components/sandboxes/ReactVisualizer';
import { SqlLab } from '../components/sandboxes/SqlLab';

type PlayTab = 'sql' | 'react' | 'eventloop' | 'unions' | 'props';

export const PlaygroundPage: React.FC<{ initialTab?: PlayTab }> = ({ initialTab = 'sql' }) => {
  const [tab, setTab] = useState<PlayTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  return (
    <div className="content-container" style={{ maxWidth: 1140 }}>
      <div style={{ marginBottom: '1.35rem' }}>
        <span className="badge badge-pg" style={{ marginBottom: '0.4rem' }}>
          <FlaskConical size={12} /> Zero-Setup Browser Playgrounds
        </span>
        <h1 style={{ margin: '0 0 0.4rem', fontSize: '2.1rem', letterSpacing: '-0.03em' }}>Interactive Sandbox Hub</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Break things safely right in your browser — run real WebAssembly PostgreSQL, trigger React 19 re-renders, and trace the Event Loop step by step.
        </p>
      </div>

      <div className="tab-bar">
        <button type="button" className={`tab-btn ${tab === 'sql' ? 'active' : ''}`} onClick={() => setTab('sql')}>
          <Database size={15} /> PostgreSQL Lab (13 Challenges)
        </button>
        <button type="button" className={`tab-btn ${tab === 'react' ? 'active' : ''}`} onClick={() => setTab('react')}>
          <Atom size={15} /> React 19 Visualizer
        </button>
        <button type="button" className={`tab-btn ${tab === 'eventloop' ? 'active' : ''}`} onClick={() => setTab('eventloop')}>
          <Cpu size={15} /> Event Loop Sim
        </button>
        <button type="button" className={`tab-btn ${tab === 'unions' ? 'active' : ''}`} onClick={() => setTab('unions')}>
          <GitBranch size={15} /> Discriminated Unions
        </button>
        <button type="button" className={`tab-btn ${tab === 'props' ? 'active' : ''}`} onClick={() => setTab('props')}>
          <Sliders size={15} /> Props Builder
        </button>
      </div>

      {tab === 'sql' && <SqlLab />}
      {tab === 'react' && <ReactVisualizer />}
      {tab === 'eventloop' && <EventLoopSim />}
      {tab === 'unions' && <DiscriminatedUnionLab />}
      {tab === 'props' && <PropsCardBuilder />}
    </div>
  );
};
