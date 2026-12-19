import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Coffee,
  FileText,
  FlaskConical,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { ALL_MODULES, TRACK_META } from '../data/modules';
import type { Route, TrackId } from '../types';
import { useProgress } from './ProgressContext';
import { SearchModal } from './SearchModal';

interface LayoutProps {
  route: Route;
  onNavigate: (route: Route) => void;
  children: React.ReactNode;
}

const TRACK_ORDER: TrackId[] = ['orientation', 'typescript', 'react', 'postgres', 'fullstack'];

export const Layout: React.FC<LayoutProps> = ({ route, onNavigate, children }) => {
  const { completedModules, xp, theme, toggleTheme } = useProgress();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const isLanding = route.page === 'home';
  const pctDone = Math.round((completedModules.length / ALL_MODULES.length) * 100);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = Math.max(h.scrollHeight - h.clientHeight, 1);
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (r: Route) => {
    onNavigate(r);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <>
      <div className="reading-progress" style={{ width: `${scrollPct}%` }} />

      <header className="app-header">
        <div className="header-left">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <button type="button" className="brand-btn" onClick={() => go({ page: 'home' })}>
            <span className="brand-logo" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 32 32">
                <path d="M7 22l6-11 5 7 7-9" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <circle cx="7" cy="22" r="2.6" fill="#fdba74" />
                <circle cx="25" cy="9" r="2.6" fill="#67e8f9" />
              </svg>
            </span>
            <span style={{ textAlign: 'left' }}>
              <span className="brand-title">StackBridge</span>
              <span className="brand-sub">React · TS · Postgres</span>
            </span>
          </button>

          <nav className="top-nav-links" aria-label="Primary navigation" style={{ marginLeft: '0.6rem' }}>
            <button
              type="button"
              className={`top-nav-link ${route.page === 'module' ? 'active' : ''}`}
              onClick={() => go({ page: 'module', moduleId: ALL_MODULES[0].id })}
            >
              Lessons
            </button>
            <button
              type="button"
              className={`top-nav-link ${route.page === 'playground' ? 'active' : ''}`}
              onClick={() => go({ page: 'playground', tab: 'sql' })}
            >
              Practice Labs
            </button>
            <button
              type="button"
              className={`top-nav-link ${route.page === 'rosetta' ? 'active' : ''}`}
              onClick={() => go({ page: 'rosetta' })}
            >
              Java Bridge
            </button>
            <button
              type="button"
              className={`top-nav-link ${route.page === 'teacher' ? 'active' : ''}`}
              onClick={() => go({ page: 'teacher' })}
            >
              Teacher Kit
            </button>
            <button
              type="button"
              className={`top-nav-link ${route.page === 'cheatsheets' ? 'active' : ''}`}
              onClick={() => go({ page: 'cheatsheets' })}
            >
              Cheat Sheets
            </button>
          </nav>
        </div>

        <div className="header-actions">
          <button type="button" className="search-trigger" style={{ minWidth: isLanding ? 170 : 200 }} onClick={() => setSearchOpen(true)}>
            <Search size={15} />
            <span className="search-label">Search…</span>
            <span className="kbd">⌘K</span>
          </button>

          {!isLanding && (
            <>
              <span className="xp-pill" title="Earned from completed modules, quizzes & SQL labs">
                <Sparkles size={13} /> {xp} XP
              </span>
              <span className="progress-pill">
                <CheckCircle2 size={13} /> {completedModules.length}/{ALL_MODULES.length}
              </span>
            </>
          )}

          {isLanding && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => go({ page: 'module', moduleId: ALL_MODULES[0].id })}
            >
              Start Learning
            </button>
          )}

          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle light/dark mode">
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </header>

      {isLanding ? (
        <div className="landing-shell">
          <div className={`drawer-backdrop ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)} />
          {drawerOpen && (
            <aside className="sidebar open" aria-label="Mobile menu">
              <button type="button" className="nav-item active" onClick={() => go({ page: 'home' })}>
                <Home size={15} /> <span className="nav-item-text">Home (Start Here)</span>
              </button>
              <button type="button" className="nav-item" onClick={() => go({ page: 'module', moduleId: ALL_MODULES[0].id })}>
                <CheckCircle2 size={15} /> <span className="nav-item-text">All 13 Lessons</span>
              </button>
              <button type="button" className="nav-item" onClick={() => go({ page: 'playground', tab: 'sql' })}>
                <FlaskConical size={15} /> <span className="nav-item-text">Practice Labs &amp; SQL</span>
              </button>
              <button type="button" className="nav-item" onClick={() => go({ page: 'rosetta' })}>
                <Coffee size={15} /> <span className="nav-item-text">Java Bridge Table</span>
              </button>
              <button type="button" className="nav-item" onClick={() => go({ page: 'teacher' })}>
                <GraduationCap size={15} /> <span className="nav-item-text">Teacher Plan &amp; Q&amp;A</span>
              </button>
              <button type="button" className="nav-item" onClick={() => go({ page: 'cheatsheets' })}>
                <FileText size={15} /> <span className="nav-item-text">Cheat Sheets</span>
              </button>
            </aside>
          )}
          <main style={{ flex: 1 }}>{children}</main>
        </div>
      ) : (
        <div className="shell">
          <div className={`drawer-backdrop ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)} />
          <aside className={`sidebar ${drawerOpen ? 'open' : ''}`} aria-label="Course navigation">
            <div className="sidebar-progress-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', fontWeight: 700 }}>
                <span>Your Progress</span>
                <span>{pctDone}%</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${pctDone}%` }} />
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                {completedModules.length === ALL_MODULES.length
                  ? 'All modules completed! 🎉'
                  : `${completedModules.length} of ${ALL_MODULES.length} lessons done`}
              </div>
            </div>

            <button type="button" className="nav-item" onClick={() => go({ page: 'home' })}>
              <Home size={15} /> <span className="nav-item-text">Home (Start Here)</span>
            </button>
            <button type="button" className={`nav-item ${route.page === 'playground' ? 'active' : ''}`} onClick={() => go({ page: 'playground', tab: 'sql' })}>
              <FlaskConical size={15} /> <span className="nav-item-text">Practice Labs &amp; SQL</span>
            </button>
            <button type="button" className={`nav-item ${route.page === 'rosetta' ? 'active' : ''}`} onClick={() => go({ page: 'rosetta' })}>
              <Coffee size={15} /> <span className="nav-item-text">Java Bridge Table</span>
            </button>
            <button type="button" className={`nav-item ${route.page === 'teacher' ? 'active' : ''}`} onClick={() => go({ page: 'teacher' })}>
              <GraduationCap size={15} /> <span className="nav-item-text">Teacher Plan &amp; Q&amp;A</span>
            </button>
            <button type="button" className={`nav-item ${route.page === 'cheatsheets' ? 'active' : ''}`} onClick={() => go({ page: 'cheatsheets' })}>
              <FileText size={15} /> <span className="nav-item-text">Cheat Sheets</span>
            </button>

            {TRACK_ORDER.map((trackId) => {
              const meta = TRACK_META[trackId];
              const mods = ALL_MODULES.filter((m) => m.track === trackId);
              return (
                <div key={trackId}>
                  <div className="sidebar-section-label">
                    <span className="track-dot" style={{ background: meta.color }} />
                    {meta.label}
                  </div>
                  {mods.map((m) => {
                    const active = route.page === 'module' && route.moduleId === m.id;
                    const done = completedModules.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        className={`nav-item ${active ? 'active' : ''} ${done ? 'completed' : ''}`}
                        onClick={() => go({ page: 'module', moduleId: m.id })}
                      >
                        <span className="nav-item-num">{done ? '✓' : m.number}</span>
                        <span className="nav-item-text" title={m.title}>{m.title}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </aside>

          <main className="main-area">{children}</main>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </>
  );
};
