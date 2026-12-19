import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Sparkles, Target } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { CodeComparison } from '../components/CodeComparison';
import { DiagramBlock } from '../components/DiagramBlock';
import { useProgress } from '../components/ProgressContext';
import { QuizBlock } from '../components/QuizBlock';
import { DiscriminatedUnionLab } from '../components/sandboxes/DiscriminatedUnionLab';
import { EventLoopSim } from '../components/sandboxes/EventLoopSim';
import { PropsCardBuilder } from '../components/sandboxes/PropsCardBuilder';
import { ReactVisualizer } from '../components/sandboxes/ReactVisualizer';
import { SqlLab } from '../components/sandboxes/SqlLab';
import { ALL_MODULES, getModuleById, TRACK_META } from '../data/modules';
import { RichText } from '../components/RichText';
import type { Route } from '../types';

interface ModulePageProps {
  moduleId: string;
  onNavigate: (route: Route) => void;
}

export const ModulePage: React.FC<ModulePageProps> = ({ moduleId, onNavigate }) => {
  const { completedModules, toggleModuleComplete } = useProgress();
  const mod = getModuleById(moduleId) ?? ALL_MODULES[0];
  const idx = ALL_MODULES.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? ALL_MODULES[idx - 1] : null;
  const next = idx < ALL_MODULES.length - 1 ? ALL_MODULES[idx + 1] : null;
  const meta = TRACK_META[mod.track];
  const isDone = completedModules.includes(mod.id);

  return (
    <div className="lesson-layout">
      <article style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
          <span className={`badge ${meta.badgeClass}`}>Module {mod.number} · {meta.short}</span>
          <span className="badge badge-neutral">{mod.level}</span>
          <span className="badge badge-neutral">
            <Clock size={12} /> {mod.duration}
          </span>
          <span className="badge badge-java">
            <Sparkles size={12} /> +{mod.xp} XP
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)', letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 0.55rem' }}>
          {mod.title}
        </h1>
        <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', margin: '0 0 1.4rem' }}>
          {mod.subtitle}
        </p>

        <div className="card" style={{ background: 'var(--bg-subtle)', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
            <Target size={14} /> Learning Objectives
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.92rem' }}>
            {mod.objectives.map((obj) => (
              <li key={obj} style={{ marginBottom: '0.28rem' }}>{obj}</li>
            ))}
          </ul>
          <div style={{ marginTop: '0.9rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <button
              type="button"
              className={`btn btn-sm ${isDone ? 'btn-success' : ''}`}
              onClick={() => toggleModuleComplete(mod.id)}
            >
              {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              {isDone ? 'Completed' : 'Mark Module Complete'}
            </button>
          </div>
        </div>

        {mod.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="lesson-section">
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, i) => (
              <p key={i}><RichText text={p} /></p>
            ))}
            {sec.bullets && (
              <ul>
                {sec.bullets.map((b, i) => (
                  <li key={i}><RichText text={b} /></li>
                ))}
              </ul>
            )}
            {sec.callout && <Callout data={sec.callout} />}
            {sec.diagram && <DiagramBlock kind={sec.diagram} />}
            {sec.comparison && <CodeComparison data={sec.comparison} />}
            {sec.code && (
              <CodeBlock
                code={sec.code.code}
                lang={sec.code.lang}
                filename={sec.code.filename}
                title={sec.code.title}
                caption={sec.code.caption}
              />
            )}
            {sec.table && (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} style={{ fontFamily: cIdx > 0 && row[0].length < 40 && cell.includes('(') ? 'var(--font-mono)' : undefined, fontSize: '0.83rem' }}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {sec.sandbox === 'sql' && <SqlLab compact />}
            {sec.sandbox === 'react' && <ReactVisualizer />}
            {sec.sandbox === 'eventloop' && <EventLoopSim />}
            {sec.sandbox === 'unions' && <DiscriminatedUnionLab />}
            {sec.sandbox === 'props' && <PropsCardBuilder />}
          </section>
        ))}

        {mod.homework && mod.homework.length > 0 && (
          <section className="card" style={{ marginTop: '2rem', borderLeft: '4px solid var(--accent-ts)' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>Practice Assignments</h3>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {mod.homework.map((hw) => (
                <li key={hw} style={{ marginBottom: '0.3rem' }}>{hw}</li>
              ))}
            </ul>
          </section>
        )}

        <QuizBlock moduleId={mod.id} questions={mod.quiz} />

        <nav className="lesson-nav-footer" aria-label="Module navigation">
          {prev ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                onNavigate({ page: 'module', moduleId: prev.id });
                window.scrollTo({ top: 0 });
              }}
            >
              <ArrowLeft size={16} />
              <span style={{ textAlign: 'left' }}>
                <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-muted)' }}>Previous</span>
                <span>{prev.number}. {prev.title.slice(0, 26)}</span>
              </span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onNavigate({ page: 'module', moduleId: next.id });
                window.scrollTo({ top: 0 });
              }}
            >
              <span style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '0.68rem', opacity: 0.85 }}>Next Module</span>
                <span>{next.number}. {next.title.slice(0, 26)}</span>
              </span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => onNavigate({ page: 'playground', tab: 'sql' })}>
              Graduate to Live SQL Lab <ArrowRight size={16} />
            </button>
          )}
        </nav>
      </article>

      <aside className="toc-aside" aria-label="On this page">
        <div className="toc-title">On This Page</div>
        {mod.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="toc-link" onClick={(e) => {
            e.preventDefault();
            document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
          }}>
            {s.heading}
          </a>
        ))}
        {mod.quiz.length > 0 && (
          <a href="#checkpoint-quiz" className="toc-link" onClick={(e) => {
            e.preventDefault();
            document.getElementById('checkpoint-quiz')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Mastery Checkpoint
          </a>
        )}
      </aside>
    </div>
  );
};
