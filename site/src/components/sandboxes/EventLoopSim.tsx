import React, { useState } from 'react';
import { ChevronRight, Cpu, RotateCcw } from 'lucide-react';

interface Step {
  title: string;
  stack: string[];
  micro: string[];
  macro: string[];
  output: string[];
  note: string;
}

const STEPS: Step[] = [
  {
    title: 'Initial Sync Call',
    stack: ['main()', "console.log('1. Sync start')"],
    micro: [],
    macro: [],
    output: ['1. Sync start'],
    note: 'Synchronous code runs immediately on the single main Call Stack — just like line-by-line Java on the main thread.',
  },
  {
    title: 'Schedule setTimeout(0)',
    stack: ['main()', 'setTimeout(cb, 0)'],
    micro: [],
    macro: ['setTimeout cb (2. Macrotask)'],
    output: ['1. Sync start'],
    note: 'Web APIs register the timer and push the callback into the Macrotask Queue — it CANNOT interrupt running sync code.',
  },
  {
    title: 'Schedule Promise.then()',
    stack: ['main()', 'Promise.resolve().then(cb)'],
    micro: ['Promise cb (3. Microtask)'],
    macro: ['setTimeout cb (2. Macrotask)'],
    output: ['1. Sync start'],
    note: 'Resolved Promise callbacks go into the HIGH-priority Microtask Queue (unlike Java ExecutorService threads!).',
  },
  {
    title: 'Finish Sync Script',
    stack: ['main()', "console.log('4. Sync end')"],
    micro: ['Promise cb (3. Microtask)'],
    macro: ['setTimeout cb (2. Macrotask)'],
    output: ['1. Sync start', '4. Sync end'],
    note: 'main() finishes! Now the Call Stack is completely empty, so the Event Loop wakes up.',
  },
  {
    title: 'Drain ALL Microtasks First!',
    stack: ['Promise cb'],
    micro: [],
    macro: ['setTimeout cb (2. Macrotask)'],
    output: ['1. Sync start', '4. Sync end', '3. Promise microtask'],
    note: 'Microtasks ALWAYS beat Macrotasks — even setTimeout(..., 0)! Every pending await/then runs before the next tick.',
  },
  {
    title: 'Run Next Macrotask',
    stack: ['setTimeout cb'],
    micro: [],
    macro: [],
    output: ['1. Sync start', '4. Sync end', '3. Promise microtask', '2. setTimeout macrotask'],
    note: 'Only after Microtasks are empty does the Event Loop pop one Macrotask. Final order: 1 → 4 → 3 → 2!',
  },
];

export const EventLoopSim: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const step = STEPS[idx];

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <Cpu size={18} style={{ color: 'var(--accent-ts)' }} />
          <strong>Interactive Event Loop Simulator</strong>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button type="button" className="btn btn-sm" onClick={() => setIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setIdx((i) => Math.min(STEPS.length - 1, i + 1))} disabled={idx === STEPS.length - 1}>
            Next Step ({idx + 1}/{STEPS.length}) <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div className="sandbox-body">
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.7rem' }}>
          Step {idx + 1}: {step.title}
        </div>
        <div className="grid-4" style={{ marginBottom: '0.9rem' }}>
          <div className="card" style={{ padding: '0.8rem', background: 'var(--accent-ts-soft)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent-ts)' }}>CALL STACK</div>
            {step.stack.length ? step.stack.map((s) => <div key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: 6, padding: '0.3rem 0.45rem', background: 'var(--bg-surface)', borderRadius: 6 }}>{s}</div>) : <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>(empty)</div>}
          </div>
          <div className="card" style={{ padding: '0.8rem', background: 'var(--accent-java-soft)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent-java)' }}>MICROTASK (PRIORITY 1)</div>
            {step.micro.length ? step.micro.map((s) => <div key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: 6, padding: '0.3rem 0.45rem', background: 'var(--bg-surface)', borderRadius: 6 }}>{s}</div>) : <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>(empty)</div>}
          </div>
          <div className="card" style={{ padding: '0.8rem', background: 'var(--accent-pg-soft)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent-pg)' }}>MACROTASK (PRIORITY 2)</div>
            {step.macro.length ? step.macro.map((s) => <div key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: 6, padding: '0.3rem 0.45rem', background: 'var(--bg-surface)', borderRadius: 6 }}>{s}</div>) : <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>(empty)</div>}
          </div>
          <div className="card" style={{ padding: '0.8rem', background: 'var(--code-bg)', color: '#86efac' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8' }}>CONSOLE OUTPUT</div>
            {step.output.map((o) => <div key={o} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', marginTop: 5 }}>&gt; {o}</div>)}
          </div>
        </div>
        <div style={{ padding: '0.7rem 0.9rem', borderRadius: '10px', background: 'var(--bg-subtle)', fontSize: '0.86rem' }}>
          <strong>Teacher Note:</strong> {step.note}
        </div>
      </div>
    </div>
  );
};
