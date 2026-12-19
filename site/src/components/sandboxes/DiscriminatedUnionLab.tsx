import React, { useState } from 'react';
import { GitBranch } from 'lucide-react';
import { CodeBlock } from '../CodeBlock';

type ApiState =
  | { status: 'idle' }
  | { status: 'loading'; startedAt: string }
  | { status: 'success'; data: { title: string; enrolled: number } }
  | { status: 'error'; code: number; message: string };

export const DiscriminatedUnionLab: React.FC = () => {
  const [state, setState] = useState<ApiState>({ status: 'idle' });

  const tsSnippet = `// Discriminated Union — ZERO impossible states!
type ApiState =
  | { status: 'idle' }
  | { status: 'loading'; startedAt: string }
  | { status: 'success'; data: { title: string; enrolled: number } }
  | { status: 'error'; code: number; message: string };

// Active runtime value:
const current: ApiState = ${JSON.stringify(state, null, 2)};`;

  const javaSnippet = `// Java 21 Equivalent: sealed interface + records!
sealed interface ApiState permits Idle, Loading, Success, Error {}
record Idle() implements ApiState {}
record Loading(String startedAt) implements ApiState {}
record Success(Course data) implements ApiState {}
record Error(int code, String message) implements ApiState {}

// Compiler checks exhaustiveness in switch!`;

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <GitBranch size={18} style={{ color: 'var(--accent-ts)' }} />
          <strong>Discriminated Union State Machine Explorer</strong>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`btn btn-sm ${state.status === 'idle' ? 'btn-primary' : ''}`} onClick={() => setState({ status: 'idle' })}>idle</button>
          <button type="button" className={`btn btn-sm ${state.status === 'loading' ? 'btn-primary' : ''}`} onClick={() => setState({ status: 'loading', startedAt: new Date().toLocaleTimeString() })}>loading</button>
          <button type="button" className={`btn btn-sm ${state.status === 'success' ? 'btn-primary' : ''}`} onClick={() => setState({ status: 'success', data: { title: 'PostgreSQL Mastery', enrolled: 142 } })}>success</button>
          <button type="button" className={`btn btn-sm ${state.status === 'error' ? 'btn-primary' : ''}`} onClick={() => setState({ status: 'error', code: 503, message: 'Connection pool exhausted' })}>error</button>
        </div>
      </div>
      <div className="sandbox-body">
        <div className="card" style={{ marginBottom: '0.9rem', background: 'var(--bg-canvas)' }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
            RENDERED UI (EXHAUSTIVELY NARROWED BY `state.status`)
          </div>
          {state.status === 'idle' && <div>Click a button above to simulate an API request.</div>}
          {state.status === 'loading' && <div className="badge badge-ts">Loading since {state.startedAt}… (TypeScript knows `data` does NOT exist here!)</div>}
          {state.status === 'success' && (
            <div className="badge badge-success">
              Loaded: {state.data.title} ({state.data.enrolled} students)
            </div>
          )}
          {state.status === 'error' && (
            <div className="badge badge-danger">
              HTTP {state.code}: {state.message}
            </div>
          )}
        </div>
        <div className="grid-2">
          <CodeBlock code={tsSnippet} lang="typescript" filename="apiState.ts" />
          <CodeBlock code={javaSnippet} lang="java" filename="ApiState.java" />
        </div>
      </div>
    </div>
  );
};
