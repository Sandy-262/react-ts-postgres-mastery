import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Eye,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  AlertCircle,
  Coffee,
} from 'lucide-react';
import { ACADEMY_SCHEMA_SQL, SCHEMA_TABLES, SQL_CHALLENGES } from '../../data/sqlChallenges';
import { useProgress } from '../ProgressContext';

type PGliteInstance = {
  exec: (sql: string) => Promise<unknown>;
  query: (sql: string) => Promise<{ rows: Record<string, unknown>[]; fields: { name: string }[] }>;
};

interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
  durationMs: number;
  message?: string;
}

const DEFAULT_QUERY = `-- Try real PostgreSQL right inside your browser!
-- Click any Challenge on the left, or edit & run SQL here.
SELECT
  s.full_name,
  s.experience_level,
  COUNT(e.id) AS courses_enrolled,
  ROUND(AVG(e.score), 1) AS avg_score
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.full_name, s.experience_level
ORDER BY avg_score DESC NULLS LAST;`;

export const SqlLab: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { solvedSql, markSqlSolved } = useProgress();
  const dbRef = useRef<PGliteInstance | null>(null);
  const [engineState, setEngineState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [engineError, setEngineError] = useState<string>('');
  const [sql, setSql] = useState(DEFAULT_QUERY);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [queryError, setQueryError] = useState<string>('');
  const [activeChallengeId, setActiveChallengeId] = useState<string>(SQL_CHALLENGES[0].id);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [sideTab, setSideTab] = useState<'challenges' | 'schema'>('challenges');

  const activeChallenge = SQL_CHALLENGES.find((c) => c.id === activeChallengeId) ?? SQL_CHALLENGES[0];

  const initDb = async () => {
    setEngineState('loading');
    setEngineError('');
    try {
      const modUrl = 'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js';
      // Dynamic runtime ESM import from jsDelivr CDN (no SharedArrayBuffer required on main thread)
      const mod = (await import(/* @vite-ignore */ modUrl)) as { PGlite: new () => PGliteInstance };
      const db = new mod.PGlite();
      await db.exec(ACADEMY_SCHEMA_SQL);
      dbRef.current = db;
      setEngineState('ready');
    } catch (err) {
      setEngineState('error');
      setEngineError(
        err instanceof Error
          ? err.message
          : 'Could not load in-browser PostgreSQL (PGlite WASM) from CDN. Check internet access or run the local Docker Postgres sandbox.',
      );
    }
  };

  useEffect(() => {
    if (!compact && engineState === 'idle') {
      void initDb();
    }
  }, [compact, engineState]);

  const runSql = async (queryText = sql) => {
    if (!dbRef.current) {
      if (engineState === 'idle' || engineState === 'error') {
        await initDb();
        if (!dbRef.current) return;
      } else {
        return;
      }
    }
    setRunning(true);
    setQueryError('');
    const t0 = performance.now();
    try {
      const trimmed = queryText.trim();
      if (!trimmed) return;
      const res = await dbRef.current.query(trimmed);
      const durationMs = Math.round((performance.now() - t0) * 10) / 10;
      const cols = res.fields?.map((f) => f.name) ?? (res.rows[0] ? Object.keys(res.rows[0]) : []);
      setResult({
        columns: cols,
        rows: res.rows ?? [],
        durationMs,
        message: cols.length === 0 ? 'Statement executed successfully.' : undefined,
      });
      setHistory((prev) => [trimmed, ...prev.filter((h) => h !== trimmed)].slice(0, 8));

      // Check if challenge looks solved (column & row count heuristic)
      if (activeChallenge && trimmed.replace(/\s+/g, ' ').toLowerCase() === activeChallenge.solution.replace(/\s+/g, ' ').toLowerCase()) {
        markSqlSolved(activeChallenge.id);
      } else if (
        activeChallenge &&
        res.rows.length >= (activeChallenge.minRows ?? 1) &&
        (!activeChallenge.expectedColumns ||
          activeChallenge.expectedColumns.every((col) => cols.includes(col))) &&
        trimmed.toLowerCase().includes(activeChallenge.category.toLowerCase().includes('join') ? 'join' : '')
      ) {
        if (activeChallenge.expectedColumns?.every((col) => cols.includes(col))) {
          markSqlSolved(activeChallenge.id);
        }
      }
    } catch (err) {
      setResult(null);
      setQueryError(err instanceof Error ? err.message : 'SQL execution failed');
    } finally {
      setRunning(false);
    }
  };

  const resetDb = async () => {
    if (!dbRef.current) return;
    setRunning(true);
    try {
      await dbRef.current.exec(ACADEMY_SCHEMA_SQL);
      setResult({ columns: [], rows: [], durationMs: 0, message: 'Database reset to clean AcademyFlow seed data!' });
      setQueryError('');
    } finally {
      setRunning(false);
    }
  };

  const selectChallenge = (id: string) => {
    setActiveChallengeId(id);
    setShowHint(false);
    setShowSolution(false);
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <Database size={18} style={{ color: 'var(--accent-pg)' }} />
          <strong>Live PostgreSQL Lab (PGlite WASM)</strong>
          {engineState === 'ready' && <span className="badge badge-success">● Real Postgres Ready</span>}
          {engineState === 'loading' && (
            <span className="badge badge-pg">
              <Loader2 size={12} className="spin" /> Booting Postgres WASM…
            </span>
          )}
          {engineState === 'idle' && <span className="badge badge-neutral">Click Run to boot Postgres</span>}
          {engineState === 'error' && <span className="badge badge-warning">Offline / CDN Blocked</span>}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-java">
            Solved {solvedSql.length}/{SQL_CHALLENGES.length}
          </span>
          {engineState === 'ready' && (
            <button type="button" className="btn btn-sm" onClick={() => void resetDb()} disabled={running}>
              <RotateCcw size={13} /> Reset DB
            </button>
          )}
          {(engineState === 'idle' || engineState === 'error') && (
            <button type="button" className="btn btn-sm btn-primary" onClick={() => void initDb()}>
              <Play size={13} /> Start Postgres Engine
            </button>
          )}
        </div>
      </div>

      <div className="sandbox-body">
        {engineState === 'error' && (
          <div className="callout callout-warning" style={{ marginTop: 0 }}>
            <AlertCircle size={18} style={{ color: 'var(--accent-warning)', flexShrink: 0 }} />
            <div>
              <div className="callout-title">In-browser WASM couldn’t download from jsDelivr</div>
              <p className="callout-body">
                {engineError} You can still browse all 13 challenges, Java hints, and solutions below — or run{' '}
                <code>docker compose up -d</code> inside <code>sandbox/database/</code> for local PostgreSQL 17.
              </p>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'minmax(260px, 310px) minmax(0, 1fr)', gap: '1.1rem' }}>
          {!compact && (
            <div style={{ border: '1px solid var(--border-subtle)', borderRadius: '12px', overflow: 'hidden', background: 'var(--bg-canvas)' }}>
              <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setSideTab('challenges')}
                  style={{
                    flex: 1,
                    padding: '0.55rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    background: sideTab === 'challenges' ? 'var(--bg-surface)' : 'transparent',
                    color: sideTab === 'challenges' ? 'var(--accent-pg)' : 'var(--text-muted)',
                  }}
                >
                  Challenges ({SQL_CHALLENGES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSideTab('schema')}
                  style={{
                    flex: 1,
                    padding: '0.55rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    background: sideTab === 'schema' ? 'var(--bg-surface)' : 'transparent',
                    color: sideTab === 'schema' ? 'var(--accent-pg)' : 'var(--text-muted)',
                  }}
                >
                  Schema ({SCHEMA_TABLES.length})
                </button>
              </div>
              <div style={{ maxHeight: 460, overflowY: 'auto', padding: '0.5rem' }}>
                {sideTab === 'challenges'
                  ? SQL_CHALLENGES.map((ch, idx) => {
                      const solved = solvedSql.includes(ch.id);
                      const isActive = ch.id === activeChallengeId;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => selectChallenge(ch.id)}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.55rem 0.65rem',
                            borderRadius: '8px',
                            border: '1px solid',
                            borderColor: isActive ? 'var(--accent-pg)' : 'transparent',
                            background: isActive ? 'var(--accent-pg-soft)' : 'transparent',
                            cursor: 'pointer',
                            marginBottom: '0.25rem',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                          }}
                        >
                          <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: solved ? 'var(--accent-success)' : 'var(--text-muted)', marginTop: 2 }}>
                            {solved ? <CheckCircle2 size={14} /> : String(idx + 1).padStart(2, '0')}
                          </span>
                          <span style={{ minWidth: 0 }}>
                            <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                              {ch.title}
                            </span>
                            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {ch.level} · {ch.category}
                            </span>
                          </span>
                        </button>
                      );
                    })
                  : SCHEMA_TABLES.map((t) => (
                      <div key={t.name} style={{ padding: '0.55rem 0.65rem', borderBottom: '1px solid var(--border-subtle)' }}>
                        <button
                          type="button"
                          onClick={() => setSql(`SELECT * FROM ${t.name} LIMIT 20;`)}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            color: 'var(--accent-pg)',
                          }}
                        >
                          {t.name}
                        </button>
                        <ul style={{ margin: '0.3rem 0 0', paddingLeft: '0.9rem', fontSize: '0.71rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          {t.columns.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
              </div>
            </div>
          )}

          <div style={{ minWidth: 0 }}>
            {!compact && (
              <div className="card" style={{ padding: '0.95rem 1.05rem', marginBottom: '0.85rem', background: 'var(--bg-canvas)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <span className={`badge ${activeChallenge.level === 'Beginner' ? 'badge-success' : activeChallenge.level === 'Intermediate' ? 'badge-ts' : 'badge-pg'}`}>
                      {activeChallenge.level}
                    </span>
                    <strong style={{ fontSize: '0.95rem' }}>{activeChallenge.title}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-sm" onClick={() => setShowHint((v) => !v)}>
                      <Lightbulb size={13} /> {showHint ? 'Hide Hint' : 'Hint'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setShowSolution((v) => !v);
                        setSql(activeChallenge.solution);
                      }}
                    >
                      <Eye size={13} /> Load Solution
                    </button>
                  </div>
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {activeChallenge.prompt}
                </p>
                {showHint && (
                  <div style={{ marginTop: '0.55rem', fontSize: '0.8rem', padding: '0.55rem 0.7rem', borderRadius: '8px', background: 'var(--accent-java-soft)' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginBottom: '0.2rem', fontWeight: 700, color: 'var(--accent-java)' }}>
                      <Coffee size={13} /> Java Mental Model
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '0.3rem' }}>{activeChallenge.javaHint}</div>
                    <div><strong>SQL Hint:</strong> {activeChallenge.hint}</div>
                  </div>
                )}
                {showSolution && !solvedSql.includes(activeChallenge.id) && (
                  <div style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--accent-success)', fontWeight: 600 }}>
                    Solution loaded in the editor below — click “Run SQL” to execute it against live PostgreSQL!
                  </div>
                )}
              </div>
            )}

            <textarea
              className="sql-editor"
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              spellCheck={false}
              aria-label="PostgreSQL query editor"
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                  e.preventDefault();
                  void runSql();
                }
              }}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginTop: '0.65rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => void runSql()}
                  disabled={running || engineState === 'loading'}
                >
                  {running ? <Loader2 size={14} className="spin" /> : <Play size={14} />}
                  Run SQL (⌘/Ctrl+Enter)
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setSql('SELECT * FROM courses ORDER BY price;')}
                >
                  <Terminal size={13} /> Sample Query
                </button>
              </div>
              {result && (
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {result.rows.length} row(s) · {result.durationMs} ms
                </span>
              )}
            </div>

            {queryError && (
              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '10px',
                  background: 'var(--accent-danger-soft)',
                  color: 'var(--accent-danger)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                }}
              >
                ERROR: {queryError}
              </div>
            )}

            {result && result.message && (
              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '10px',
                  background: 'var(--accent-success-soft)',
                  color: 'var(--accent-success)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {result.message}
              </div>
            )}

            {result && result.columns.length > 0 && (
              <div className="table-wrap" style={{ maxHeight: 310, overflow: 'auto', marginTop: '0.85rem' }}>
                <table>
                  <thead>
                    <tr>
                      {result.columns.map((c) => (
                        <th key={c} style={{ position: 'sticky', top: 0, textTransform: 'none', fontFamily: 'var(--font-mono)' }}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.length === 0 ? (
                      <tr>
                        <td colSpan={result.columns.length} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                          (0 rows returned)
                        </td>
                      </tr>
                    ) : (
                      result.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {result.columns.map((col) => {
                            const val = row[col];
                            const formatted =
                              val === null || val === undefined
                                ? 'NULL'
                                : typeof val === 'object'
                                  ? JSON.stringify(val)
                                  : String(val);
                            return (
                              <td
                                key={col}
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.79rem',
                                  color: val === null ? 'var(--text-muted)' : 'var(--text-primary)',
                                  fontStyle: val === null ? 'italic' : 'normal',
                                  whiteSpace: formatted.length > 60 ? 'normal' : 'nowrap',
                                }}
                              >
                                {formatted}
                              </td>
                            );
                          })}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {history.length > 0 && !compact && (
              <div style={{ marginTop: '0.9rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Recent Queries
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {history.slice(0, 4).map((h, i) => (
                    <button
                      key={i}
                      type="button"
                      className="btn btn-sm"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      onClick={() => setSql(h)}
                    >
                      {h.replace(/\s+/g, ' ').slice(0, 38)}…
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
