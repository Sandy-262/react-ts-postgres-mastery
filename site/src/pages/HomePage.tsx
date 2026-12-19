import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  Database,
  FileText,
  FlaskConical,
  GraduationCap,
  Play,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { ALL_MODULES, TRACK_META } from '../data/modules';
import type { Route, TrackId } from '../types';
import { useProgress } from '../components/ProgressContext';

interface PieceMeta {
  id: 'ts' | 'react' | 'api' | 'pg';
  name: string;
  role: string;
  analogy: string;
  color: string;
  soft: string;
  icon: React.ReactNode;
  plainSummary: string;
  realExample: string;
  javaMatch: string;
  goRoute: Route;
  goLabel: string;
}

const PIECES: PieceMeta[] = [
  {
    id: 'ts',
    name: 'TypeScript',
    role: 'Catches mistakes early',
    analogy: 'Order Ticket Rules',
    color: 'var(--accent-ts)',
    soft: 'var(--accent-ts-soft)',
    icon: <ShieldCheck size={20} />,
    plainSummary: 'TypeScript is JavaScript with a built-in safety checker. Before your app runs, it warns you if you mistype a field name or forget to handle an empty value.',
    realExample: 'Example: Stops you from writing user.emial instead of user.email — before any user ever sees a crash.',
    javaMatch: 'Like Java’s strict compiler & types, except lighter.',
    goRoute: { page: 'module', moduleId: 'm1-ts-foundations' },
    goLabel: 'Learn TypeScript',
  },
  {
    id: 'react',
    name: 'React 19',
    role: 'Builds what users see',
    analogy: 'Dining Room & Menu',
    color: 'var(--accent-react)',
    soft: 'var(--accent-react-soft)',
    icon: <Atom size={20} />,
    plainSummary: 'React lets you build screens out of small reusable pieces called components (buttons, cards, forms). Whenever data changes, React updates only the parts on screen that changed.',
    realExample: 'Example: Click "Enroll" and the student count changes from 14 to 15 automatically without refreshing the page.',
    javaMatch: 'Replaces Swing/Thymeleaf — screens are just functions of data.',
    goRoute: { page: 'module', moduleId: 'm4-react-jsx' },
    goLabel: 'Learn React',
  },
  {
    id: 'api',
    name: 'Backend API',
    role: 'Checks & passes requests',
    analogy: 'Waiter & Kitchen',
    color: 'var(--accent-fullstack)',
    soft: 'var(--accent-fullstack-soft)',
    icon: <Server size={20} />,
    plainSummary: 'The browser never talks straight to your database. A lightweight Node/Express API receives requests, validates input with Zod, enforces rules, and safely queries PostgreSQL.',
    realExample: 'Example: Checks that an email is valid and the course exists before letting someone enroll.',
    javaMatch: 'Exact same job as Spring Boot @RestController + Service.',
    goRoute: { page: 'module', moduleId: 'm12-fullstack-capstone' },
    goLabel: 'See Full-Stack Flow',
  },
  {
    id: 'pg',
    name: 'PostgreSQL',
    role: 'Saves data safely forever',
    analogy: 'Pantry & Ledger',
    color: 'var(--accent-pg)',
    soft: 'var(--accent-pg-soft)',
    icon: <Database size={20} />,
    plainSummary: 'PostgreSQL stores all your users, courses, enrollments, and payments in organized tables. It guarantees money math stays exact, no data gets lost, and searches stay fast.',
    realExample: 'Example: Ensures the same student can’t accidentally enroll twice in the same course — even if they double-click.',
    javaMatch: 'Works with SQL you already know from JDBC / Hibernate.',
    goRoute: { page: 'playground', tab: 'sql' },
    goLabel: 'Try Live SQL Lab',
  },
];

const WHERE_TO_GO: {
  title: string;
  who: string;
  desc: string;
  icon: React.ReactNode;
  accent: string;
  soft: string;
  cta: string;
  route: Route;
}[] = [
  {
    title: 'Start From Zero',
    who: 'Complete Beginners',
    desc: 'Read plain-English lessons in order, starting with Module 00. Short sections, clear diagrams, and easy quizzes.',
    icon: <BookOpen size={20} />,
    accent: 'var(--accent-ts)',
    soft: 'var(--accent-ts-soft)',
    cta: 'Open Module 00',
    route: { page: 'module', moduleId: 'm0-rosetta' },
  },
  {
    title: 'Java Rosetta Stone',
    who: 'Core Java Developers',
    desc: 'Already know classes, Streams, or JDBC? See a searchable 1-to-1 translation table so everything clicks instantly.',
    icon: <Coffee size={20} />,
    accent: 'var(--accent-java)',
    soft: 'var(--accent-java-soft)',
    cta: 'Translate From Java',
    route: { page: 'rosetta' },
  },
  {
    title: 'Hands-On Practice Labs',
    who: 'Learn by Doing',
    desc: 'Run real PostgreSQL queries right in your browser (no setup!), test React updates, and step through async code.',
    icon: <FlaskConical size={20} />,
    accent: 'var(--accent-pg)',
    soft: 'var(--accent-pg-soft)',
    cta: 'Launch Labs',
    route: { page: 'playground', tab: 'sql' },
  },
  {
    title: 'Teacher & Interview Kit',
    who: 'Instructors & Job Prep',
    desc: 'Grab a ready-to-teach 12-session workshop plan (with timings & analogies) plus 16 interview Q&As with answers.',
    icon: <GraduationCap size={20} />,
    accent: 'var(--accent-fullstack)',
    soft: 'var(--accent-fullstack-soft)',
    cta: 'Open Teaching Kit',
    route: { page: 'teacher' },
  },
  {
    title: 'One-Page Cheat Sheets',
    who: 'Quick Desk Reference',
    desc: 'All the essential TypeScript, React, SQL, and Java reminders on one clean page. Ready to print or save as PDF.',
    icon: <FileText size={20} />,
    accent: 'var(--accent-success)',
    soft: 'var(--accent-success-soft)',
    cta: 'View Cheat Sheets',
    route: { page: 'cheatsheets' },
  },
];

const PATH_STEPS: { step: string; track: TrackId; title: string; summary: string; time: string }[] = [
  { step: 'Step 1', track: 'orientation', title: 'Get Your Bearings (Module 00)', summary: 'A gentle 15-minute intro showing how the pieces connect and how to use this site.', time: '15 min' },
  { step: 'Step 2', track: 'typescript', title: 'Learn TypeScript (Modules 01–03)', summary: 'Types, safety checks, preventing impossible bugs, generics, and async code.', time: '~1.5 hrs' },
  { step: 'Step 3', track: 'react', title: 'Learn React 19 (Modules 04–07)', summary: 'Building screens from components, managing data cleanly, hooks, and smooth updates.', time: '~2 hrs' },
  { step: 'Step 4', track: 'postgres', title: 'Learn PostgreSQL (Modules 08–11)', summary: 'Tables, safe data types, joins, analytics queries, and making slow queries fast.', time: '~2.5 hrs' },
  { step: 'Step 5', track: 'fullstack', title: 'Connect Everything (Module 12)', summary: 'Wire React + TypeScript + API + PostgreSQL together safely from end to end.', time: '45 min' },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Do I need to install anything to start?',
    a: 'No! Every lesson, diagram, quiz, React demo, and even the live PostgreSQL SQL Lab runs directly inside your web browser. When you are ready to build locally, the GitHub repo includes a full starter project too.',
  },
  {
    q: 'Do I need to know Core Java?',
    a: 'Not at all! Beginners can follow every lesson comfortably in plain English. If you do know Core Java, the orange "Core Java Bridge" callouts act like a handy shortcut.',
  },
  {
    q: 'Is my progress saved?',
    a: 'Yes — automatically in your browser (localStorage). Every quiz you pass, lesson you finish, and SQL challenge you solve is tracked with zero sign-up needed.',
  },
  {
    q: 'Where is the runnable code I can download?',
    a: 'Inside our GitHub repository under sandbox/ you will find Docker PostgreSQL 17, SQL scripts, an Express + TypeScript backend, a React 19 frontend, and matching .java comparison files.',
  },
];

export const HomePage: React.FC<{ onNavigate: (route: Route) => void }> = ({ onNavigate }) => {
  const { completedModules } = useProgress();
  const [activePiece, setActivePiece] = useState<'ts' | 'react' | 'api' | 'pg'>('react');
  const [openStep, setOpenStep] = useState<string | null>('typescript');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedPiece = PIECES.find((p) => p.id === activePiece) ?? PIECES[1];
  const nextModule = ALL_MODULES.find((m) => !completedModules.includes(m.id)) ?? ALL_MODULES[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - var(--header-h))' }}>
      {/* 1. CLEAN HERO */}
      <section className="landing-hero">
        <div className="landing-container">
          <span className="badge badge-neutral" style={{ fontSize: '0.78rem', padding: '0.32rem 0.85rem' }}>
            Free interactive guide · Beginner to Pro · Zero setup needed
          </span>

          <h1>
            Learn React, TypeScript &amp; PostgreSQL{' '}
            <span className="serif-accent" style={{ fontWeight: 400, color: 'var(--accent-ts)' }}>
              the simple way.
            </span>
          </h1>

          <p>
            No walls of jargon, no confusing setup. Understand <strong>what each tool does</strong>,{' '}
            <strong>where to go first</strong>, and practice right inside your browser — with optional{' '}
            <strong>Core Java</strong> comparisons along the way.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '0.72rem 1.35rem', fontSize: '0.96rem' }}
              onClick={() => onNavigate({ page: 'module', moduleId: nextModule.id })}
            >
              <Play size={16} />
              {completedModules.length === 0 ? 'Start Here — Module 00' : `Continue Lesson ${nextModule.number}`}
            </button>
            <button
              type="button"
              className="btn"
              style={{ padding: '0.72rem 1.25rem', fontSize: '0.96rem' }}
              onClick={() => scrollTo('what-does-what')}
            >
              See How It Fits Together <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. WHAT DOES WHAT? (RESTAURANT ANALOGY) */}
      <section id="what-does-what" className="landing-section">
        <div className="landing-container">
          <div style={{ marginBottom: '1.75rem' }}>
            <span className="landing-eyebrow">1 · What Does What?</span>
            <h2 className="landing-h2">Think of a Web App Like a Restaurant</h2>
            <p className="landing-sub">
              Click any piece below to see its job in plain English. Together, these 4 parts power almost every modern app.
            </p>
          </div>

          <div className="grid-4">
            {PIECES.map((piece) => {
              const isSelected = piece.id === activePiece;
              return (
                <button
                  key={piece.id}
                  type="button"
                  className={`piece-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setActivePiece(piece.id)}
                >
                  <div className="piece-icon" style={{ background: piece.soft, color: piece.color }}>
                    {piece.icon}
                  </div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: piece.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {piece.analogy}
                  </div>
                  <strong style={{ fontSize: '1.08rem' }}>{piece.name}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{piece.role}</span>
                </button>
              );
            })}
          </div>

          <div className="card" style={{ marginTop: '1rem', borderLeft: `4px solid ${selectedPiece.color}`, background: 'var(--bg-surface)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ flex: '1 1 420px' }}>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '1.12rem' }}>{selectedPiece.name}</strong>
                  <span className="badge badge-neutral">{selectedPiece.analogy}</span>
                </div>
                <p style={{ margin: '0 0 0.55rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {selectedPiece.plainSummary}
                </p>
                <p style={{ margin: '0 0 0.55rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  {selectedPiece.realExample}
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-java)' }}>
                  <Coffee size={14} /> Java shortcut: {selectedPiece.javaMatch}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate(selectedPiece.goRoute)}
              >
                {selectedPiece.goLabel} <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="flow-connector">
            <strong>How one click flows:</strong>
            <span>User clicks button (<strong>React</strong>)</span>
            <span>→</span>
            <span>Types checked (<strong>TypeScript</strong>)</span>
            <span>→</span>
            <span>Request validated (<strong>Backend API</strong>)</span>
            <span>→</span>
            <span>Data saved safely (<strong>PostgreSQL</strong>)</span>
          </div>
        </div>
      </section>

      {/* 3. WHERE SHOULD I GO? */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <div style={{ marginBottom: '1.75rem' }}>
            <span className="landing-eyebrow">2 · Where Should I Go?</span>
            <h2 className="landing-h2">Pick What You Need Right Now</h2>
            <p className="landing-sub">
              You don’t have to read everything at once. Jump straight to the section that matches your goal today.
            </p>
          </div>

          <div className="grid-3">
            {WHERE_TO_GO.map((card) => (
              <div
                key={card.title}
                className="card card-hover"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
                onClick={() => onNavigate(card.route)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onNavigate(card.route);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="piece-icon" style={{ background: card.soft, color: card.accent, margin: 0 }}>
                    {card.icon}
                  </div>
                  <span className="badge badge-neutral" style={{ fontSize: '0.69rem' }}>{card.who}</span>
                </div>
                <h3 style={{ margin: '0.2rem 0 0', fontSize: '1.08rem' }}>{card.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1 }}>
                  {card.desc}
                </p>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: card.accent, display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: '0.35rem' }}>
                  {card.cta} <ArrowRight size={14} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIMPLE COLLAPSIBLE ROADMAP */}
      <section className="landing-section">
        <div className="landing-container" style={{ maxWidth: 860 }}>
          <div style={{ marginBottom: '1.75rem' }}>
            <span className="landing-eyebrow">3 · Step-by-Step Roadmap</span>
            <h2 className="landing-h2">Your 5-Step Path (Beginner → Pro)</h2>
            <p className="landing-sub">
              Click any step to peek inside its lessons. Total reading time is around 6–7 hours at your own pace.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {PATH_STEPS.map((st) => {
              const mods = ALL_MODULES.filter((m) => m.track === st.track);
              const done = mods.filter((m) => completedModules.includes(m.id)).length;
              const isOpen = openStep === st.track;
              const meta = TRACK_META[st.track];

              return (
                <div key={st.track} className="accordion-card">
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => setOpenStep(isOpen ? null : st.track)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.28rem' }}>
                        <span className={`badge ${meta.badgeClass}`}>{st.step}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{st.time}</span>
                        {done > 0 && (
                          <span className="badge badge-success">{done}/{mods.length} done</span>
                        )}
                      </div>
                      <strong style={{ fontSize: '1.05rem', display: 'block' }}>{st.title}</strong>
                      <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{st.summary}</span>
                    </div>
                    {isOpen ? <ChevronUp size={19} style={{ flexShrink: 0 }} /> : <ChevronDown size={19} style={{ flexShrink: 0 }} />}
                  </button>

                  {isOpen && (
                    <div className="accordion-body">
                      {mods.map((m) => {
                        const isDone = completedModules.includes(m.id);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            className="lesson-row-btn"
                            onClick={() => onNavigate({ page: 'module', moduleId: m.id })}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                              {isDone ? (
                                <CheckCircle2 size={17} style={{ color: 'var(--accent-success)', flexShrink: 0 }} />
                              ) : (
                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700, minWidth: 22 }}>
                                  {m.number}
                                </span>
                              )}
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{m.title}</div>
                                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{m.level} · {m.duration}</div>
                              </div>
                            </div>
                            <ArrowRight size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. QUICK FAQs */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container" style={{ maxWidth: 860 }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="landing-eyebrow">Good to Know</span>
            <h2 className="landing-h2">Common Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="accordion-card">
                  <button
                    type="button"
                    className="accordion-trigger"
                    style={{ padding: '0.95rem 1.2rem' }}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <strong style={{ fontSize: '0.96rem' }}>{faq.q}</strong>
                    {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.2rem 1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL GENTLE CTA */}
      <section className="landing-section" style={{ textAlign: 'center' }}>
        <div className="landing-container" style={{ maxWidth: 640 }}>
          <h2 className="landing-h2">Ready to take your first step?</h2>
          <p className="landing-sub" style={{ margin: '0 auto 1.4rem' }}>
            Module 00 takes just 15 minutes and gives you the entire big picture before writing a single line of code.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate({ page: 'module', moduleId: 'm0-rosetta' })}
            >
              Start Module 00 <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => onNavigate({ page: 'playground', tab: 'sql' })}
            >
              Or Try Live SQL First
            </button>
          </div>
        </div>
      </section>

      {/* CLEAN WEBPAGE FOOTER */}
      <footer className="site-footer">
        <div className="landing-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>StackBridge</strong> · React 19, TypeScript &amp; PostgreSQL Study Guide
            <div style={{ fontSize: '0.78rem', marginTop: 2 }}>
              Built for easy learning — with Core Java comparisons and live browser labs.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1.1rem', flexWrap: 'wrap', fontSize: '0.84rem', fontWeight: 600 }}>
            <button type="button" className="top-nav-link" onClick={() => onNavigate({ page: 'module', moduleId: 'm0-rosetta' })}>Lessons</button>
            <button type="button" className="top-nav-link" onClick={() => onNavigate({ page: 'playground', tab: 'sql' })}>Practice Labs</button>
            <button type="button" className="top-nav-link" onClick={() => onNavigate({ page: 'rosetta' })}>Java Bridge</button>
            <button type="button" className="top-nav-link" onClick={() => onNavigate({ page: 'cheatsheets' })}>Cheat Sheets</button>
            <a
              href="https://github.com/Sandy-262/react-ts-postgres-mastery"
              target="_blank"
              rel="noreferrer"
              className="top-nav-link"
              style={{ color: 'var(--accent-ts)' }}
            >
              GitHub Repo ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
