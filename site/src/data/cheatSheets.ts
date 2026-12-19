import type { CheatSheetSection } from '../types';

export const CHEAT_SHEETS: CheatSheetSection[] = [
  {
    id: 'cs-ts',
    title: 'TypeScript 5.x Power Sheet',
    track: 'typescript',
    items: [
      { label: 'Literal Union', syntax: "type Role = 'admin' | 'student';", note: 'Better than enum — zero runtime cost' },
      { label: 'Optional & Nullish', syntax: "const x = a?.b ?? 'fallback';", note: 'Keeps 0, false, "" intact' },
      { label: 'Discriminated Union', syntax: "{ ok: true; data: T } | { ok: false; err: string }", note: 'No impossible states' },
      { label: 'Exhaustive Check', syntax: 'const _n: never = state;', note: 'Compiler catches missed switch cases' },
      { label: 'DTO Utilities', syntax: 'Partial<T> · Pick<T,K> · Omit<T,K> · Record<K,V>', note: 'Derive from 1 source type' },
      { label: 'Parallel Async', syntax: 'await Promise.all([p1, p2]);', note: 'Avoid sequential await waterfalls' },
    ],
  },
  {
    id: 'cs-react',
    title: 'React 19 + TS Hooks Sheet',
    track: 'react',
    items: [
      { label: 'Typed State', syntax: 'const [user, setUser] = useState<User | null>(null);', note: 'Use updater fn for derived prev' },
      { label: 'Immutable Array', syntax: '[...prev, item] | prev.filter(...) | prev.map(...)', note: 'Never .push() or .splice()!' },
      { label: 'Effect + Cleanup', syntax: 'useEffect(() => { ... return () => ac.abort(); }, [id]);', note: 'Cancel stale async work' },
      { label: 'Mutable Ref', syntax: 'const ref = useRef<HTMLInputElement>(null);', note: 'No re-render on .current change' },
      { label: 'React 19 Form', syntax: 'const [state, action, pending] = useActionState(fn, init);', note: 'Built-in pending/error tracking' },
      { label: 'Optimistic UI', syntax: 'const [opt, addOpt] = useOptimistic(list, updater);', note: 'Auto-rollback on failed action' },
    ],
  },
  {
    id: 'cs-pg',
    title: 'PostgreSQL 17/18 Pro Sheet',
    track: 'postgres',
    items: [
      { label: 'Modern PK & Money', syntax: 'BIGINT GENERATED ALWAYS AS IDENTITY · NUMERIC(10,2)', note: 'Skip SERIAL & FLOAT for money' },
      { label: 'Timestamps & JSON', syntax: 'TIMESTAMPTZ · JSONB + GIN index', note: 'Query JSON with ->, ->>, @>' },
      { label: 'Execution Order', syntax: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY', note: 'Why WHERE cannot use aliases' },
      { label: 'Anti-Join Pattern', syntax: 'LEFT JOIN b ON b.a_id = a.id WHERE b.id IS NULL', note: 'Safer than NOT IN (nullable)' },
      { label: 'Windows', syntax: 'DENSE_RANK() OVER (PARTITION BY k ORDER BY v DESC)', note: 'LAG/LEAD/SUM() keep every row' },
      { label: 'Upsert / PG17-18', syntax: 'ON CONFLICT DO UPDATE · MERGE · RETURNING OLD.*, NEW.*', note: 'Atomic writes & audit trails' },
    ],
  },
  {
    id: 'cs-java',
    title: 'Core Java ↔ Full-Stack Fast Bridge',
    track: 'orientation',
    items: [
      { label: 'Record → Interface', syntax: 'record User(...) ↔ interface User { readonly ... }', note: 'Shape-checked at build time' },
      { label: 'Sealed → Union', syntax: 'sealed interface ↔ type State = { kind: ... } | ...', note: 'Exhaustive switch on both' },
      { label: 'Streams → SQL', syntax: '.filter/.map/groupingBy ↔ WHERE / SELECT / GROUP BY', note: 'Push filtering down to Postgres' },
      { label: 'PreparedStatement', syntax: '? placeholders ↔ $1, $2 params array in pg', note: 'Zero SQL injection guarantee' },
      { label: 'HikariCP → pg.Pool', syntax: 'try (var c = ds.getConnection()) ↔ try/finally client.release()', note: 'Never leak pooled connections' },
      { label: 'Bean @Valid → Zod', syntax: '@Valid CreateDTO ↔ CreateSchema.parse(req.body)', note: 'Runtime check + inferred TS type' },
    ],
  },
];
