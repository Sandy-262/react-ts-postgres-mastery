import React, { useMemo, useState } from 'react';
import { Coffee, Search } from 'lucide-react';
import { ROSETTA_ITEMS } from '../data/rosettaStone';
import { RichText } from '../components/RichText';

const CATEGORIES = ['All', 'Types & OOP', 'Collections & Data', 'Async & Concurrency', 'UI & Components', 'SQL & Persistence', 'Architecture'] as const;

export const RosettaPage: React.FC = () => {
  const [cat, setCat] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROSETTA_ITEMS.filter((item) => {
      const catOk = cat === 'All' || item.category === cat;
      const qOk =
        !q ||
        item.concept.toLowerCase().includes(q) ||
        item.java.toLowerCase().includes(q) ||
        item.modern.toLowerCase().includes(q) ||
        item.gotcha.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  return (
    <div className="content-container" style={{ maxWidth: 1120 }}>
      <span className="badge badge-java" style={{ marginBottom: '0.45rem' }}>
        <Coffee size={12} /> {ROSETTA_ITEMS.length} Core Java Concept Mappings
      </span>
      <h1 style={{ margin: '0 0 0.4rem', fontSize: '2.1rem', letterSpacing: '-0.03em' }}>
        The Core Java Rosetta Stone
      </h1>
      <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
        Instantly translate familiar Java classes, Streams, CompletableFutures, and JDBC patterns into idiomatic TypeScript, React 19, and PostgreSQL.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter concepts (e.g., Optional, Hikari, sealed)…"
            style={{
              width: '100%',
              padding: '0.52rem 0.85rem 0.52rem 2.2rem',
              borderRadius: '10px',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-surface)',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-primary' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Core Java</th>
              <th>Modern Stack</th>
              <th>Watch Out / Gotcha</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{item.concept}</div>
                  <span className="badge badge-neutral" style={{ fontSize: '0.67rem' }}>{item.category}</span>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.79rem', color: 'var(--accent-java)' }}>
                  {item.java}
                </td>
                <td>
                  <span className="badge badge-ts" style={{ fontSize: '0.66rem', marginBottom: 4 }}>{item.targetStack}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.79rem' }}>{item.modern}</div>
                </td>
                <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}><RichText text={item.gotcha} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
