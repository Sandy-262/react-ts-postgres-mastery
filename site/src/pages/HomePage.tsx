import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  Database,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { ALL_MODULES, TRACK_META } from '../data/modules';
import type { Route, TrackId } from '../types';
import { useProgress } from '../components/ProgressContext';

const TRACK_CARDS: { id: TrackId; icon: React.ReactNode; bullets: string[] }[] = [
  {
    id: 'typescript',
    icon: <Layers size={20} style={{ color: 'var(--accent-ts)' }} />,
    bullets: ['Structural vs Nominal typing', 'Discriminated unions (Java 21 sealed)', 'Generics, utility DTOs & Event Loop'],
  },
  {
    id: 'react',
    icon: <Sparkles size={20} style={{ color: 'var(--accent-react)' }} />,
    bullets: ['UI = f(state) & immutability traps', 'useEffect cleanup & AbortController', 'React 19 useActionState & useOptimistic'],
  },
  {
    id: 'postgres',
    icon: <Database size={20} style={{ color: 'var(--accent-pg)' }} />,
    bullets: ['Types, constraints & Java Streams SQL', 'Windows, CTEs & PG 17/18 features', 'B-Tree, GIN, MVCC & EXPLAIN ANALYZE'],
  },
  {
    id: 'fullstack',
    icon: <FlaskConical size={20} style={{ color: 'var(--accent-fullstack)' }} />,
    bullets: ['Zod runtime validation at boundaries', 'Parameterized $1, $2 pg.Pool queries', 'Atomic transactions & security checklist'],
  },
];

export const HomePage: React.FC<{ onNavigate: (route: Route) => void }> = ({ onNavigate }) => {
  const { completedModules, solvedSql } = useProgress();
  const nextModule = ALL_MODULES.find((m) => !completedModules.includes(m.id)) ?? ALL_MODULES[0];

  return (
    <div className="content-container">
      <section className="hero">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <span className="badge badge-java">
            <Coffee size={12} /> Bridged to Core Java
          </span>
          <span className="badge badge-ts">React 19 + TypeScript</span>
          <span className="badge badge-pg">PostgreSQL 17 / 18 + Live WASM</span>
        </div>

        <h1>
          Master Full-Stack <span className="serif-accent" style={{ fontWeight: 400 }}>from Beginner to Pro</span>
          <br />
          with Zero Guesswork.
        </h1>

        <p className="hero-lead">
          An award-winning interactive curriculum, live browser sandbox, and Core Java Rosetta Stone designed to take you from your first TypeScript interface to tuning PostgreSQL query plans and shipping React 19 apps.
        </p>

        <div className="hero-cta-row">
          <button type="button" className="btn btn-primary" onClick={() => onNavigate({ page: 'module', moduleId: nextModule.id })}>
            <Play size={16} />
            {completedModules.length === 0 ? 'Start Module 00' : `Continue: ${nextModule.number}. ${nextModule.title.slice(0, 24)}…`}
          </button>
          <button type="button" className="btn" onClick={() => onNavigate({ page: 'playground', tab: 'sql' })}>
            <Database size={16} /> Open Live SQL Lab
          </button>
          <button type="button" className="btn" onClick={() => onNavigate({ page: 'rosetta' })}>
            <Coffee size={16} /> Java Rosetta Stone
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat-item">
            <strong>{ALL_MODULES.length}</strong>
            <span>Guided Modules (Beg → Pro)</span>
          </div>
          <div className="stat-item">
            <strong>5 Labs</strong>
            <span>Live Browser Sandboxes + PGlite</span>
          </div>
          <div className="stat-item">
            <strong>28+</strong>
            <span>Core Java Concept Bridges</span>
          </div>
          <div className="stat-item">
            <strong>12</strong>
            <span>Instructor Session Plans</span>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '2.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.35rem', letterSpacing: '-0.02em' }}>The 4-Track Mastery Path</h2>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {completedModules.length} of {ALL_MODULES.length} modules done · {solvedSql.length}/13 SQL labs solved
          </span>
        </div>

        <div className="grid-2">
          {TRACK_CARDS.map((tc) => {
            const meta = TRACK_META[tc.id];
            const mods = ALL_MODULES.filter((m) => m.track === tc.id);
            const doneCount = mods.filter((m) => completedModules.includes(m.id)).length;
            return (
              <div
                key={tc.id}
                className="card card-hover"
                onClick={() => onNavigate({ page: 'module', moduleId: mods[0].id })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onNavigate({ page: 'module', moduleId: mods[0].id });
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    {tc.icon}
                    <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
                  </div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: doneCount === mods.length ? 'var(--accent-success)' : 'var(--text-muted)' }}>
                    {doneCount}/{mods.length} done
                  </span>
                </div>
                <p style={{ margin: '0 0 0.7rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{meta.description}</p>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  {tc.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: '0.2rem' }}>{b}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ marginBottom: '2.25rem' }}>
        <h2 style={{ margin: '0 0 1rem', fontSize: '1.35rem', letterSpacing: '-0.02em' }}>Quick-Launch Interactive Hubs</h2>
        <div className="grid-3">
          <div className="card card-hover" onClick={() => onNavigate({ page: 'playground', tab: 'sql' })}>
            <Database size={22} style={{ color: 'var(--accent-pg)', marginBottom: '0.55rem' }} />
            <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.02rem' }}>Live PostgreSQL Lab</h3>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Run real Postgres queries right inside your browser with PGlite WASM + 13 guided challenges.
            </p>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-pg)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Open Sandbox <ArrowRight size={14} />
            </span>
          </div>

          <div className="card card-hover" onClick={() => onNavigate({ page: 'teacher' })}>
            <GraduationCap size={22} style={{ color: 'var(--accent-java)', marginBottom: '0.55rem' }} />
            <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.02rem' }}>Instructor Plan &amp; Interviews</h3>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              12 ready-to-teach 90-minute lesson scripts, analogies, homework &amp; 16 interview Q&amp;As.
            </p>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-java)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              View Teaching Kit <ArrowRight size={14} />
            </span>
          </div>

          <div className="card card-hover" onClick={() => onNavigate({ page: 'cheatsheets' })}>
            <FileText size={22} style={{ color: 'var(--accent-success)', marginBottom: '0.55rem' }} />
            <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.02rem' }}>Printable Cheat Sheets</h3>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Clean one-page desk references for TypeScript, React 19, PostgreSQL 17/18, and Java mappings.
            </p>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Print / Save PDF <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </section>

      <section className="card" style={{ background: 'linear-gradient(135deg, var(--accent-java-soft), var(--bg-surface))' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <span className="badge badge-java" style={{ marginBottom: '0.4rem' }}>
              <CheckCircle2 size={12} /> Local Full-Stack Sandbox Included
            </span>
            <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.18rem' }}>Ready to Run Locally With Real Docker Postgres 17?</h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              The GitHub repository includes <code>sandbox/database</code>, <code>sandbox/backend</code> (Express + TS + pg + Zod), <code>sandbox/frontend</code> (React 19), and <code>sandbox/java-bridges/</code>.
            </p>
          </div>
          <a
            href="https://github.com/Sandy-262/react-ts-postgres-mastery"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            View on GitHub <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
};
