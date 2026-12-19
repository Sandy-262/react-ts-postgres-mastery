import React, { useEffect, useRef, useState } from 'react';
import { Atom, RefreshCw, ShieldAlert, Zap } from 'lucide-react';

type DemoTab = 'batching' | 'race' | 'optimistic';

export const ReactVisualizer: React.FC = () => {
  const [tab, setTab] = useState<DemoTab>('batching');

  // Demo 1: Batching & Immutability
  const [count, setCount] = useState(0);
  const [items, setItems] = useState<string[]>(['TypeScript', 'React']);
  const [immutNote, setImmutNote] = useState('');
  const renderCountRef = useRef(1);
  renderCountRef.current += 1;

  const buggyPlusThree = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    setImmutNote('Called setCount(count + 1) three times: all 3 read the SAME render snapshot, so count only jumped by +1!');
  };

  const fixedPlusThree = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setImmutNote('Called setCount(prev => prev + 1) three times: React queues functional updaters, so count jumped by +3!');
  };

  const mutableTrap = () => {
    items.push('Postgres (mutated!)');
    setItems(items); // Same object reference -> React skips re-render!
    setImmutNote('Mutated array in place & passed same reference! React uses Object.is(prev, next) → sees NO change → UI froze! Click "Immutable Add" to reveal the hidden mutation.');
  };

  const immutableAdd = () => {
    const next = `Skill #${items.length + 1}`;
    setItems((prev) => [...prev, next]);
    setImmutNote(`Created a brand-new array reference with spread [...prev, "${next}"] → React detects change & re-renders cleanly!`);
  };

  // Demo 2: useEffect race condition
  const [selectedId, setSelectedId] = useState(1);
  const [useAbort, setUseAbort] = useState(true);
  const [displayedCourse, setDisplayedCourse] = useState('Course #1 — TypeScript Foundations');
  const [raceLogs, setRaceLogs] = useState<string[]>(['Click courses 1 → 2 → 3 quickly to simulate out-of-order network responses!']);

  useEffect(() => {
    if (tab !== 'race') return;
    let cancelled = false;
    const delayMs = selectedId === 1 ? 1500 : selectedId === 2 ? 900 : 250;
    const label =
      selectedId === 1
        ? 'Course #1 — TypeScript Foundations (slow 1.5s)'
        : selectedId === 2
          ? 'Course #2 — React 19 Hooks (medium 0.9s)'
          : 'Course #3 — PostgreSQL Pro (fast 0.25s)';

    setRaceLogs((l) => [`→ Fetching #${selectedId} (${delayMs}ms)...`, ...l].slice(0, 7));

    const timer = window.setTimeout(() => {
      if (useAbort && cancelled) {
        setRaceLogs((l) => [`✕ Ignored stale response for #${selectedId} (cleanup ran!)`, ...l].slice(0, 7));
        return;
      }
      setDisplayedCourse(label);
      setRaceLogs((l) => [`✓ Rendered response for #${selectedId}`, ...l].slice(0, 7));
    }, delayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [selectedId, useAbort, tab]);

  // Demo 3: Optimistic UI Simulator
  const [tasks, setTasks] = useState<{ id: number; title: string; synced: boolean }[]>([
    { id: 1, title: 'Read Discriminated Unions', synced: true },
    { id: 2, title: 'Run PGlite Window Query', synced: true },
  ]);
  const [draft, setDraft] = useState('');
  const [failServer, setFailServer] = useState(false);
  const [optStatus, setOptStatus] = useState('Ready — add a task to watch optimistic UI in action.');

  const addOptimisticTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    const tempId = Date.now();
    setDraft('');
    setTasks((prev) => [...prev, { id: tempId, title, synced: false }]);
    setOptStatus('⚡ UI updated INSTANTLY (optimistic)! Waiting 1.1s for Postgres API…');

    window.setTimeout(() => {
      if (failServer) {
        setTasks((prev) => prev.filter((t) => t.id !== tempId));
        setOptStatus('↩ Server returned 500! React automatically rolled back the optimistic task.');
      } else {
        setTasks((prev) => prev.map((t) => (t.id === tempId ? { ...t, synced: true } : t)));
        setOptStatus('✓ Server committed row to PostgreSQL! Task confirmed.');
      }
    }, 1100);
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <Atom size={18} style={{ color: 'var(--accent-react)' }} />
          <strong>Interactive React 19 Visualizer</strong>
        </div>
        <span className="badge badge-react">Render # {renderCountRef.current}</span>
      </div>
      <div className="sandbox-body">
        <div className="tab-bar">
          <button type="button" className={`tab-btn ${tab === 'batching' ? 'active' : ''}`} onClick={() => setTab('batching')}>
            <RefreshCw size={14} /> Batching &amp; Immutability
          </button>
          <button type="button" className={`tab-btn ${tab === 'race' ? 'active' : ''}`} onClick={() => setTab('race')}>
            <ShieldAlert size={14} /> useEffect Race Condition
          </button>
          <button type="button" className={`tab-btn ${tab === 'optimistic' ? 'active' : ''}`} onClick={() => setTab('optimistic')}>
            <Zap size={14} /> Optimistic UI Rollback
          </button>
        </div>

        {tab === 'batching' && (
          <div className="grid-2">
            <div className="card" style={{ background: 'var(--bg-canvas)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>SNAPSHOT BATCHING LAB</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0.4rem 0', fontFamily: 'var(--font-mono)' }}>{count}</div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-sm" onClick={buggyPlusThree}>+3 (Buggy Snapshot)</button>
                <button type="button" className="btn btn-primary btn-sm" onClick={fixedPlusThree}>+3 (Updater fn)</button>
                <button type="button" className="btn btn-sm" onClick={() => setCount(0)}>Reset</button>
              </div>
            </div>
            <div className="card" style={{ background: 'var(--bg-canvas)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>IMMUTABILITY (Object.is CHECK)</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', margin: '0.7rem 0' }}>
                {items.map((item, i) => (
                  <span key={`${item}-${i}`} className="badge badge-ts">{item}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-sm" onClick={mutableTrap}>list.push() (Trap!)</button>
                <button type="button" className="btn btn-primary btn-sm" onClick={immutableAdd}>[...prev, x] (Safe)</button>
              </div>
            </div>
            {immutNote && (
              <div style={{ gridColumn: '1 / -1', padding: '0.7rem 0.9rem', borderRadius: '10px', background: 'var(--accent-react-soft)', fontSize: '0.86rem' }}>
                <strong>What just happened:</strong> {immutNote}
              </div>
            )}
          </div>
        )}

        {tab === 'race' && (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className={`btn btn-sm ${selectedId === 1 ? 'btn-primary' : ''}`} onClick={() => setSelectedId(1)}>Course #1 (1.5s)</button>
                <button type="button" className={`btn btn-sm ${selectedId === 2 ? 'btn-primary' : ''}`} onClick={() => setSelectedId(2)}>Course #2 (0.9s)</button>
                <button type="button" className={`btn btn-sm ${selectedId === 3 ? 'btn-primary' : ''}`} onClick={() => setSelectedId(3)}>Course #3 (0.25s)</button>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' }}>
                <input type="checkbox" checked={useAbort} onChange={(e) => setUseAbort(e.target.checked)} />
                Enable Cleanup / AbortController
              </label>
            </div>
            <div className="card" style={{ background: 'var(--bg-canvas)', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                SELECTED ID: #{selectedId} · CURRENTLY DISPLAYED ON SCREEN:
              </span>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', marginTop: '0.25rem', color: 'var(--accent-react)' }}>
                {displayedCourse}
              </div>
            </div>
            <div style={{ background: 'var(--code-bg)', color: '#cbd5e1', borderRadius: '10px', padding: '0.8rem', fontFamily: 'var(--font-mono)', fontSize: '0.77rem' }}>
              {raceLogs.map((l, i) => (
                <div key={i} style={{ padding: '0.15rem 0', color: l.startsWith('✕') ? '#fbbf24' : l.startsWith('✓') ? '#6ee7b7' : '#93c5fd' }}>
                  {l}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'optimistic' && (
          <div>
            <form onSubmit={addOptimisticTask} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Add a study task (e.g., Practice LEFT JOIN)..."
                style={{
                  flex: 1,
                  minWidth: 220,
                  padding: '0.52rem 0.8rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-canvas)',
                }}
              />
              <button type="submit" className="btn btn-primary btn-sm">Add Optimistically</button>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
                <input type="checkbox" checked={failServer} onChange={(e) => setFailServer(e.target.checked)} />
                Simulate Server 500
              </label>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.8rem' }}>
              {tasks.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.6rem 0.85rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-canvas)',
                    opacity: t.synced ? 1 : 0.68,
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{t.title}</span>
                  <span className={`badge ${t.synced ? 'badge-success' : 'badge-warning'}`}>
                    {t.synced ? 'Committed in DB' : 'Saving… (Optimistic)'}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.84rem', padding: '0.65rem 0.85rem', borderRadius: '10px', background: 'var(--accent-pg-soft)' }}>
              {optStatus}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
