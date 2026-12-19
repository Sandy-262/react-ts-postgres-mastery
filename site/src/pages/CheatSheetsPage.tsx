import React from 'react';
import { FileText, Printer } from 'lucide-react';
import { CHEAT_SHEETS } from '../data/cheatSheets';
import { TRACK_META } from '../data/modules';

export const CheatSheetsPage: React.FC = () => {
  return (
    <div className="content-container" style={{ maxWidth: 1120 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.4rem' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '0.4rem' }}>
            <FileText size={12} /> Print-Friendly Desk Reference
          </span>
          <h1 style={{ margin: '0 0 0.35rem', fontSize: '2.1rem', letterSpacing: '-0.03em' }}>One-Page Cheat Sheets</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Keep this tab pinned while coding — or click Print / Save PDF for a clean binder handout.
          </p>
        </div>
        <button type="button" className="btn btn-primary no-print" onClick={() => window.print()}>
          <Printer size={16} /> Print / Save as PDF
        </button>
      </div>

      <div className="grid-2">
        {CHEAT_SHEETS.map((sheet) => {
          const meta = TRACK_META[sheet.track];
          return (
            <section key={sheet.id} className="card cheatsheet-card">
              <span className={`badge ${meta.badgeClass}`} style={{ marginBottom: '0.45rem' }}>
                {meta.short}
              </span>
              <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.22rem', letterSpacing: '-0.02em' }}>{sheet.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {sheet.items.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '0.6rem 0.75rem',
                      borderRadius: '10px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.77rem', color: meta.color, wordBreak: 'break-word' }}>
                      {item.syntax}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.note}</div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
