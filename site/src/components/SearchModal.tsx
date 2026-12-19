import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Coffee, Database, GraduationCap, Search, X } from 'lucide-react';
import { ALL_MODULES } from '../data/modules';
import { ROSETTA_ITEMS } from '../data/rosettaStone';
import { INTERVIEW_QAS } from '../data/teacherGuide';
import type { Route } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: Route) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out: { id: string; group: string; title: string; sub: string; route: Route; icon: React.ReactNode }[] = [];

    for (const m of ALL_MODULES) {
      if (
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.sections.some((s) => s.heading.toLowerCase().includes(q))
      ) {
        out.push({
          id: `mod-${m.id}`,
          group: 'Modules',
          title: `${m.number}. ${m.title}`,
          sub: `${m.level} · ${m.duration}`,
          route: { page: 'module', moduleId: m.id },
          icon: <BookOpen size={15} style={{ color: 'var(--accent-ts)' }} />,
        });
      }
    }

    if (q) {
      for (const r of ROSETTA_ITEMS) {
        if (
          r.concept.toLowerCase().includes(q) ||
          r.java.toLowerCase().includes(q) ||
          r.modern.toLowerCase().includes(q)
        ) {
          out.push({
            id: `ros-${r.id}`,
            group: 'Rosetta Stone',
            title: r.concept,
            sub: `${r.java} → ${r.targetStack}`,
            route: { page: 'rosetta' },
            icon: <Coffee size={15} style={{ color: 'var(--accent-java)' }} />,
          });
        }
      }

      for (const qa of INTERVIEW_QAS) {
        if (qa.question.toLowerCase().includes(q) || qa.answer.toLowerCase().includes(q)) {
          out.push({
            id: `qa-${qa.id}`,
            group: 'Interview Q&A',
            title: qa.question,
            sub: `${qa.topic} · ${qa.level}`,
            route: { page: 'teacher' },
            icon: <GraduationCap size={15} style={{ color: 'var(--accent-pg)' }} />,
          });
        }
      }

      if ('sql playground pglite challenge window join'.includes(q)) {
        out.push({
          id: 'play-sql',
          group: 'Sandbox',
          title: 'Live PostgreSQL Lab (PGlite WASM)',
          sub: '13 guided Beginner → Pro SQL challenges',
          route: { page: 'playground', tab: 'sql' },
          icon: <Database size={15} style={{ color: 'var(--accent-pg)' }} />,
        });
      }
    }

    return out.slice(0, 14);
  }, [query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search study guide">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-input-row">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, Java bridges, SQL, hooks, interview Q&A…"
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && results[0]) {
                onNavigate(results[0].route);
                onClose();
              }
            }}
          />
          <button type="button" className="icon-btn" style={{ width: 28, height: 28 }} onClick={onClose} aria-label="Close search">
            <X size={15} />
          </button>
        </div>
        <div className="modal-results">
          {results.length === 0 ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              No matches for “{query}”. Try searching <code>union</code>, <code>useEffect</code>, <code>JOIN</code>, or <code>PreparedStatement</code>.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                className="search-result-btn"
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                  {item.icon}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.87rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.group} · {item.sub}
                    </div>
                  </div>
                </div>
                <ArrowRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
