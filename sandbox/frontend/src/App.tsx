import { useEffect, useState } from 'react';

interface Course {
  id: number;
  title: string;
  track: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Pro';
  price: number;
  enrolled_count: number;
}

// Discriminated Union — ZERO impossible states! (Matches Java 21 sealed interface)
type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; courses: readonly Course[]; source: 'api' | 'mock' }
  | { status: 'error'; message: string };

const MOCK_COURSES: Course[] = [
  { id: 1, title: 'TypeScript for Java Developers', track: 'TypeScript', difficulty: 'Beginner', price: 49, enrolled_count: 4 },
  { id: 2, title: 'React 19 Components & Hooks', track: 'React', difficulty: 'Beginner', price: 59, enrolled_count: 3 },
  { id: 3, title: 'Window Functions & EXPLAIN Pro', track: 'PostgreSQL', difficulty: 'Pro', price: 95, enrolled_count: 2 },
];

export default function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCourses() {
      try {
        const res = await fetch('http://localhost:4000/api/courses', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as Course[];
        setState({ status: 'ready', courses: data, source: 'api' });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Graceful fallback so beginners can run frontend even before starting backend!
        setState({ status: 'ready', courses: MOCK_COURSES, source: 'mock' });
      }
    }

    void fetchCourses();
    return () => controller.abort(); // Cleanup prevents stale race conditions!
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 880, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>AcademyFlow Full-Stack Sandbox</h1>
      {state.status === 'loading' && <p>Loading courses…</p>}
      {state.status === 'error' && <p style={{ color: 'crimson' }}>{state.message}</p>}
      {state.status === 'ready' && (
        <>
          <p style={{ color: '#555' }}>
            Data source:{' '}
            <strong>
              {state.source === 'api'
                ? 'Live PostgreSQL 17 API (:4000)'
                : 'Mock fallback (start sandbox/backend to connect real Postgres!)'}
            </strong>
          </p>
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
            {state.courses.map((c) => (
              <article key={c.id} style={{ border: '1px solid #ddd', borderRadius: 12, padding: '1rem' }}>
                <small style={{ color: '#4f46e5', fontWeight: 700 }}>{c.track} · {c.difficulty}</small>
                <h2 style={{ fontSize: '1.05rem', margin: '0.35rem 0' }}>{c.title}</h2>
                <p style={{ margin: 0, color: '#444' }}>${c.price.toFixed(2)} · {c.enrolled_count} enrolled</p>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
