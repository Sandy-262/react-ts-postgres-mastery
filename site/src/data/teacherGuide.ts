import type { InterviewQA, SessionPlan } from '../types';

export const SESSION_PLANS: SessionPlan[] = [
  {
    session: 1, week: 1, title: 'Orientation: The Java-to-Full-Stack Mental Model', track: 'orientation', duration: '90 min', moduleId: 'm0-rosetta',
    objectives: ['Map Spring/JDBC/Swing onto React/TS/Postgres', 'Run first query in PGlite browser lab'],
    hookAnalogy: 'Learning Italian when you already speak Spanish — leverage cognates, catch false friends.',
    timeline: [
      { time: '0–15 min', activity: 'Icebreaker & Stack Map', notes: 'Ask students what Java layers they already know; draw the 4-box bridge diagram.' },
      { time: '15–45 min', activity: 'Guided Rosetta Walkthrough', notes: 'Demo Record ↔ Interface, Optional ↔ ?., CompletableFuture ↔ Promise.' },
      { time: '45–75 min', activity: 'Hands-on Zero-Setup SQL Test', notes: 'Have every student run SELECT * FROM courses; in PGlite browser lab.' },
      { time: '75–90 min', activity: 'Quiz + Local Setup Preview', notes: 'Complete Module 0 quiz together and share repo clone instructions.' },
    ],
    commonQuestions: [
      { q: 'Do I have to forget Java OOP?', a: 'Never! TypeScript supports classes too, and your domain modeling instincts transfer directly. We simply prefer plain data objects + functions for React and API payloads.' },
    ],
    homework: 'Read Module 1 before Session 2 and write down 3 Java classes you want to translate to TS.',
  },
  {
    session: 2, week: 1, title: 'TypeScript Foundations & Strict Null Safety', track: 'typescript', duration: '90 min', moduleId: 'm1-ts-foundations',
    objectives: ['Contrast structural vs nominal typing', 'Master unknown, readonly, ?., and ??'],
    hookAnalogy: 'Airport security check: Java asks for your passport name (nominal); TS checks what is inside your bag (structural).',
    timeline: [
      { time: '0–20 min', activity: 'Live Demo: Nominal vs Structural', notes: 'Show `greet({ id: 1, name: "Ananya" })` working without `implements`.' },
      { time: '20–50 min', activity: 'Type Erasure Reveal', notes: 'Show compiled `.js` output side-by-side with `.ts` so students see types disappear!' },
      { time: '50–75 min', activity: 'Workshop: Convert 2 Java POJOs', notes: 'Eliminate `any`, replace `||` bugs with `??`, swap `enum` for literal unions.' },
      { time: '75–90 min', activity: 'Module 1 Quiz & Debrief', notes: 'Review `0 ?? 3` trap carefully.' },
    ],
    commonQuestions: [
      { q: 'When should I use `interface` vs `type`?', a: 'Use `interface` for extendable object shapes/props; use `type` for unions, intersections, tuples, and utility transformations. Be consistent!' },
    ],
    homework: 'Convert an Order domain model (with OrderStatus and optional Discount) to strict TypeScript.',
  },
  {
    session: 3, week: 2, title: 'Discriminated Unions & State Machines', track: 'typescript', duration: '90 min', moduleId: 'm2-unions-narrowing',
    objectives: ['Replace boolean soup with tagged unions', 'Enforce exhaustiveness using never'],
    hookAnalogy: 'A traffic light cannot be simultaneously green, yellow, and red — why let your API state booleans do that?',
    timeline: [
      { time: '0–25 min', activity: 'Boolean Soup Autopsy', notes: 'Count 8 combinations of `isLoading/hasError/data` on the whiteboard.' },
      { time: '25–55 min', activity: 'Java 21 Sealed Interface Bridge', notes: 'Compare `sealed interface` side-by-side with TS Discriminated Union Lab.' },
      { time: '55–80 min', activity: 'Add a 5th State Exercise', notes: 'Add `retrying` and watch the `never` guard catch every missed switch.' },
      { time: '80–90 min', activity: 'Checkpoint Quiz', notes: 'Reinforce custom type predicates (`err is ApiError`).' },
    ],
    commonQuestions: [
      { q: 'Why does TS complain about `r.data` before the `switch`?', a: 'Because `r` might be `loading` or `error`! Narrowing proves `data` exists before access.' },
    ],
    homework: 'Write a discriminated union modeling a multi-step checkout wizard (Cart → Shipping → Payment → Confirmed).',
  },
  {
    session: 4, week: 2, title: 'Generics, Utility Types & Async Event Loop', track: 'typescript', duration: '90 min', moduleId: 'm3-generics-async',
    objectives: ['Use Partial/Pick/Omit/Record', 'Trace Microtasks vs Macrotasks accurately'],
    hookAnalogy: 'A single-chef restaurant who never stares at boiling water — sets a timer and serves the next table!',
    timeline: [
      { time: '0–30 min', activity: 'DTO Derivation Lab', notes: 'Generate Create/Update/Card DTOs from one `Course` interface.' },
      { time: '30–60 min', activity: 'Event Loop Interactive Stepper', notes: 'Have students predict output order BEFORE stepping through the simulator.' },
      { time: '60–80 min', activity: 'Waterfall vs Promise.all()', notes: 'Show a live timing difference: 200+300ms vs max(200,300)ms.' },
      { time: '80–90 min', activity: 'Module 3 Quiz', notes: 'Review `Partial<Omit<...>>`.' },
    ],
    commonQuestions: [
      { q: 'If JS is single-threaded, how does Node handle 10,000 users?', a: 'I/O waits (DB, network, disk) run asynchronously in OS/libuv without blocking the JS thread. CPU-heavy tasks should be offloaded to worker threads or queues.' },
    ],
    homework: 'Build a typed `fetchJson<T>()` helper using generics and `Promise.all()`.',
  },
  {
    session: 5, week: 3, title: 'React 19 Foundations: Thinking Declaratively', track: 'react', duration: '90 min', moduleId: 'm4-react-jsx',
    objectives: ['Write typed functional components', 'Master composition and stable list keys'],
    hookAnalogy: 'Like a spreadsheet formula `=SUM(A1:A5)` — change A1, the result updates automatically. You never manually overwrite the total cell!',
    timeline: [
      { time: '0–20 min', activity: 'Swing vs React Showdown', notes: 'Compare imperative label setters vs pure `UI = f(state)`.' },
      { time: '20–50 min', activity: 'Live Props Builder Lab', notes: 'Demo required vs optional vs union props and `children`.' },
      { time: '50–75 min', activity: 'The `key={index}` Bug Demo', notes: 'Demonstrate inputs jumping to wrong rows when deleting item #0.' },
      { time: '75–90 min', activity: 'Module 4 Quiz', notes: 'Highlight the `{count && <Badge />}` "0" rendering trap!' },
    ],
    commonQuestions: [
      { q: 'Why does React return only one root element?', a: 'JSX compiles to `jsx(...)` function calls, and a function returns one value. Wrap siblings in `<>...</>` (Fragment) with zero extra DOM wrapper!' },
    ],
    homework: 'Create a reusable `<CourseGrid />` and `<CourseCard />` using composition.',
  },
  {
    session: 6, week: 3, title: 'State, Immutability & Snapshot Batching', track: 'react', duration: '90 min', moduleId: 'm5-state-immutability',
    objectives: ['Fix batching bugs with updater functions', 'Practice immutable array/object updates'],
    hookAnalogy: 'State in a render is a photograph, NOT a live video feed — updating state queues a brand-new photo.',
    timeline: [
      { time: '0–35 min', activity: 'Visualizer Live Demo', notes: 'Run `+3 (Buggy)` and `list.push()` live — watch students say "WHOA!"' },
      { time: '35–70 min', activity: 'Hands-on Todo / Course Filter', notes: 'Compute filtered list as derived state (NO duplicate `useState`!).' },
      { time: '70–90 min', activity: 'Module 5 Quiz & Q&A', notes: 'Contrast spread immutability with Java `ArrayList`.' },
    ],
    commonQuestions: [
      { q: 'Isn’t copying arrays slow?', a: 'For UI lists (tens to thousands of items), shallow copying object pointers takes microseconds and makes change detection O(1) via `Object.is`!' },
    ],
    homework: 'Add edit, toggle, and delete actions immutably to your Course tracker.',
  },
  {
    session: 7, week: 4, title: 'Effects, AbortController & Custom Hooks', track: 'react', duration: '90 min', moduleId: 'm6-effects-hooks',
    objectives: ['Prevent stale fetch races', 'Extract reusable `useDebounce<T>` hook'],
    hookAnalogy: '`useEffect` cleanup is React’s `try-with-resources` — always close the tap before opening the next one.',
    timeline: [
      { time: '0–30 min', activity: 'Race Condition Simulator', notes: 'Click Course 1 → 3 quickly with cleanup OFF, then ON!' },
      { time: '30–65 min', activity: 'Build `useDebounce` Live', notes: 'Type rapidly in a search box and watch API calls drop by 90%.' },
      { time: '65–90 min', activity: 'useRef vs useState + Quiz', notes: 'Clarify why React 19 Strict Mode double-invokes effects in dev.' },
    ],
    commonQuestions: [
      { q: 'Why did my `useEffect` run twice in dev mode?', a: 'Strict Mode intentionally runs mount → cleanup → mount to catch missing cleanup logic early. Production runs once!' },
    ],
    homework: 'Build a typed `useLocalStorage<T>(key, initial)` custom hook.',
  },
  {
    session: 8, week: 4, title: 'Pro React 19: Actions, Optimistic UI & Perf', track: 'react', duration: '90 min', moduleId: 'm7-react19-pro',
    objectives: ['Use `useActionState` & `useOptimistic`', 'Apply measure-first memoization'],
    hookAnalogy: 'Optimistic UI is like a waiter smiling "Coming right up!" immediately while the kitchen verifies stock.',
    timeline: [
      { time: '0–30 min', activity: 'Refactor Form to `useActionState`', notes: 'Delete 3 redundant `useState` hooks right before students’ eyes.' },
      { time: '30–60 min', activity: 'Optimistic Rollback Lab', notes: 'Toggle Server 500 and observe instant rollback!' },
      { time: '60–90 min', activity: '`use()` + Perf Anti-Patterns + Quiz', notes: 'Debunk "wrap everything in `useMemo`" myth.' },
    ],
    commonQuestions: [
      { q: 'Do I still need React Query / TanStack Query with React 19?', a: 'For complex server caching, background refetching, pagination, and retries, TanStack Query is still fantastic alongside React 19!' },
    ],
    homework: 'Add optimistic toggle + rollback simulation to your frontend sandbox.',
  },
  {
    session: 9, week: 5, title: 'PostgreSQL Schema Design & Data Types', track: 'postgres', duration: '90 min', moduleId: 'm8-pg-modeling',
    objectives: ['Design normalized AcademyFlow ERD', 'Enforce integrity with CHECK/UNIQUE/FK'],
    hookAnalogy: 'Your database is the final vault — app validation is polite signage, DB constraints are steel locks.',
    timeline: [
      { time: '0–25 min', activity: 'ERD Design Exercise', notes: 'Whiteboard `students`, `courses`, `enrollments`, `orders`.' },
      { time: '25–55 min', activity: 'Data Type Traps', notes: 'Demo `0.1 + 0.2` float bug vs `NUMERIC(10,2)`, and `TIMESTAMP` vs `TIMESTAMPTZ`.' },
      { time: '55–80 min', activity: 'Test Constraints in PGlite', notes: 'Intentionally trigger a duplicate enrollment error and negative price CHECK error.' },
      { time: '80–90 min', activity: 'Module 8 Quiz', notes: 'Reinforce `ON DELETE RESTRICT` for financial tables.' },
    ],
    commonQuestions: [
      { q: 'TEXT vs VARCHAR(255) in Postgres?', a: 'In PostgreSQL they have identical storage & speed! Prefer `TEXT` plus an explicit `CHECK (length(col) <= 255)` if business rules require a cap.' },
    ],
    homework: 'Complete SQL Lab Challenges #1–#4.',
  },
  {
    session: 10, week: 5, title: 'Joins, Aggregations & Java Streams Bridge', track: 'postgres', duration: '90 min', moduleId: 'm9-pg-joins-agg',
    objectives: ['Master INNER/LEFT/Anti-joins', 'Use `GROUP BY`, `HAVING`, and `FILTER (WHERE ...)`'],
    hookAnalogy: 'SQL is declarative Java Streams running next to the disk with an AI-grade query optimizer built in.',
    timeline: [
      { time: '0–25 min', activity: 'Streams ↔ SQL Side-by-Side', notes: 'Walk through the Revenue Report translation line by line.' },
      { time: '25–65 min', activity: 'SQL Lab Sprint (#3–#7)', notes: 'Pair-program anti-join, HAVING, and JSONB `@>` queries.' },
      { time: '65–90 min', activity: 'Three-Valued Logic (`NOT IN NULL`)', notes: 'Show the shocking 0-row bug live in PGlite + Quiz.' },
    ],
    commonQuestions: [
      { q: 'Why can’t I use my SELECT alias inside WHERE?', a: 'Because Postgres evaluates `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`!' },
    ],
    homework: 'Complete SQL Lab Challenges #5–#8.',
  },
  {
    session: 11, week: 6, title: 'Pro SQL: Windows, PG 17/18 & Indexing', track: 'postgres', duration: '90 min', moduleId: 'm10-pg-pro-sql',
    objectives: ['Write CTE + Window queries', 'Inspect plans with `EXPLAIN (ANALYZE, BUFFERS)`'],
    hookAnalogy: 'A B-Tree index is the thumb-indexed dictionary tab — flip straight to "M" instead of reading from page 1.',
    timeline: [
      { time: '0–35 min', activity: 'Window Functions Sprint', notes: 'Compare `GROUP BY` vs `OVER (PARTITION BY ...)` on Challenge #9–#11.' },
      { time: '35–55 min', activity: 'PG 17/18 Spotlight', notes: 'Demo `JSON_TABLE`, `MERGE ... RETURNING`, and `OLD/NEW` aliases.' },
      { time: '55–80 min', activity: 'MVCC + EXPLAIN Lab', notes: 'Run Challenge #13 and discuss Seq Scan vs Index Scan + N+1 fixes.' },
      { time: '80–90 min', activity: 'Modules 10 & 11 Quizzes', notes: 'Highlight GIN indexes for JSONB.' },
    ],
    commonQuestions: [
      { q: 'Does Postgres auto-index foreign keys?', a: 'NO! Primary keys & UNIQUE constraints get indexes automatically; FOREIGN KEY columns do NOT. Index them explicitly to speed up JOINs and deletes!' },
    ],
    homework: 'Complete remaining SQL Lab Challenges #9–#13.',
  },
  {
    session: 12, week: 6, title: 'Capstone: Ship Full-Stack React + TS + Postgres', track: 'fullstack', duration: '120 min', moduleId: 'm12-fullstack-capstone',
    objectives: ['Wire frontend → Express/Zod → pg.Pool → Postgres', 'Review security & deployment checklist'],
    hookAnalogy: 'Graduation flight check: every layer talks cleanly, types match end-to-end, and SQL injection is locked out.',
    timeline: [
      { time: '0–30 min', activity: 'Clone & Boot Local Docker Sandbox', notes: 'Run Postgres 17 + Express API + React 19 UI.' },
      { time: '30–75 min', activity: 'Live Feature Build', notes: 'Add a transactional `POST /api/enrollments` route with Zod + `client.release()`.' },
      { time: '75–105 min', activity: 'Security & Mock Interview Blitz', notes: 'Drill SQLi, pool leaks, race conditions, and N+1 queries.' },
      { time: '105–120 min', activity: 'Retrospective & Next Steps', notes: 'Share graduation project ideas & GitHub portfolio tips.' },
    ],
    commonQuestions: [
      { q: 'Should I use raw `pg`, Prisma, Drizzle, or Kysely in real projects?', a: 'Learn raw SQL + `pg` FIRST so you truly understand plans and transactions! Then Drizzle/Kysely give wonderful SQL-first type safety; Prisma excels at rapid CRUD.' },
    ],
    homework: 'Deploy your own twist on AcademyFlow (e.g., Book Tracker or Expense Split App) to your GitHub!',
  },
];

export const INTERVIEW_QAS: InterviewQA[] = [
  {
    id: 'qa1', topic: 'TypeScript', level: 'Beginner',
    question: 'Explain the difference between `any`, `unknown`, and `never` in TypeScript.',
    answer: '`any` disables type checking completely (unsafe). `unknown` accepts any value safely but requires narrowing before use. `never` represents impossible values — used for functions that always throw and exhaustiveness checks in `switch`.',
    javaBridge: '`unknown` ≈ `Object` · `never` ≈ unreachable / always-throws path.',
  },
  {
    id: 'qa2', topic: 'TypeScript', level: 'Intermediate',
    question: 'How does structural typing differ from Java’s nominal typing, and why does it help web apps?',
    answer: 'Java checks explicit class/interface names (`implements`). TypeScript checks object *shape* at compile time, so plain JSON returned by `fetch()` or `pg` satisfies interfaces immediately without writing wrapper classes.',
    javaBridge: 'Similar to Go interfaces, except checked purely at compile time.',
  },
  {
    id: 'qa3', topic: 'TypeScript', level: 'Intermediate',
    question: 'Why does `const x = res.json() as User` NOT protect you from malformed API responses?',
    answer: 'Type assertions (`as`) are completely erased at compile time and perform zero runtime checks. If the API changes a field name, the app crashes at runtime. Always validate external data with Zod or Valibot.',
    javaBridge: 'Unlike Jackson deserialization throwing an exception on type mismatch.',
  },
  {
    id: 'qa4', topic: 'TypeScript', level: 'Pro',
    question: 'Explain how a discriminated union prevents impossible states and enables exhaustive checking.',
    answer: 'Each union branch shares a literal discriminant tag (e.g. `status: "loading" | "ok" | "error"`). Checking `status` narrows available properties, and assigning the default branch to `never` guarantees compile errors when new variants are added.',
    javaBridge: 'Exact twin of Java 21 `sealed interface` + `record` + exhaustive `switch`.',
  },
  {
    id: 'qa5', topic: 'TypeScript', level: 'Pro',
    question: 'In what order do `sync`, `Promise.then()`, and `setTimeout(..., 0)` execute?',
    answer: '1) All synchronous code on the Call Stack, 2) ALL Microtasks (`Promise.then`, `await` continuations), 3) ONE Macrotask (`setTimeout`, I/O). So Promise callbacks always beat `setTimeout(0)`.',
    javaBridge: 'No JVM threads competing — deterministic single-threaded Event Loop scheduling.',
  },
  {
    id: 'qa6', topic: 'React', level: 'Beginner',
    question: 'Why should you avoid using the array index as a React `key` prop?',
    answer: 'If items are reordered, inserted, or deleted, array indices shift — causing React to match old DOM nodes/internal state (like text inputs) with the wrong data item. Use stable IDs (like Postgres primary keys).',
    javaBridge: 'Similar to mutable `hashCode()` breaking HashMap lookups.',
  },
  {
    id: 'qa7', topic: 'React', level: 'Intermediate',
    question: 'Why does mutating an array with `items.push(x); setItems(items);` fail to re-render?',
    answer: 'React compares previous and next state using `Object.is()` (reference equality). Mutating in place keeps the same object reference, so React assumes nothing changed and skips rendering.',
    javaBridge: 'Always return a new copy (like immutable Java records / `List.copyOf`).',
  },
  {
    id: 'qa8', topic: 'React', level: 'Intermediate',
    question: 'How do you fix a race condition when fetching data inside `useEffect`?',
    answer: 'Return a cleanup function that aborts the previous `fetch` with `AbortController` (or flips a `let cancelled = true` flag) so out-of-order stale responses never overwrite fresh UI state.',
    javaBridge: 'Matches cancelling a stale `CompletableFuture` + `try-with-resources`.',
  },
  {
    id: 'qa9', topic: 'React', level: 'Pro',
    question: 'What problem do React 19’s `useActionState` and `useOptimistic` solve?',
    answer: '`useActionState` unifies async form submission state (`state`, `action`, `isPending`) without manual `useState` boilerplate. `useOptimistic` renders expected updates instantly during a transition and automatically rolls back if the request fails.',
    javaBridge: 'Think built-in command transition + automatic UI compensation rollback.',
  },
  {
    id: 'qa10', topic: 'React', level: 'Pro',
    question: 'When should you NOT use `useMemo` or `useCallback`?',
    answer: 'Avoid wrapping cheap calculations or callbacks in components that rarely re-render — memoization carries memory allocation and dependency comparison costs. Profile first, or use when referential stability is actually required.',
    javaBridge: 'Classic "avoid premature micro-optimization" — profile with React DevTools like JFR!',
  },
  {
    id: 'qa11', topic: 'PostgreSQL', level: 'Beginner',
    question: 'Why should money be stored as `NUMERIC(10,2)` or integer cents instead of `DOUBLE PRECISION`?',
    answer: 'Binary floating point cannot accurately represent decimals like `0.1` or `0.2`, leading to silent rounding discrepancies. `NUMERIC` performs exact base-10 arithmetic.',
    javaBridge: 'Exact equivalent of `BigDecimal` vs `double`.',
  },
  {
    id: 'qa12', topic: 'PostgreSQL', level: 'Intermediate',
    question: 'Explain the difference between `WHERE` and `HAVING`, and why `SELECT` aliases fail in `WHERE`.',
    answer: 'Logical SQL execution runs `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`. `WHERE` filters individual rows before grouping (and before `SELECT` aliases exist!); `HAVING` filters groups after aggregation.',
    javaBridge: '`.filter()` before `groupingBy()` = WHERE; `.filter()` on map entries after = HAVING.',
  },
  {
    id: 'qa13', topic: 'PostgreSQL', level: 'Intermediate',
    question: 'How do `RANK()`, `DENSE_RANK()`, and `ROW_NUMBER()` differ on ties `[100, 100, 90]`?',
    answer: '`ROW_NUMBER()` produces `[1, 2, 3]` (arbitrary tie-break). `RANK()` produces `[1, 1, 3]` (gaps). `DENSE_RANK()` produces `[1, 1, 2]` (no gaps).',
    javaBridge: 'Window functions keep every row while calculating rankings across partitions.',
  },
  {
    id: 'qa14', topic: 'PostgreSQL', level: 'Pro',
    question: 'How does PostgreSQL MVCC work, and what role does `VACUUM` play?',
    answer: 'MVCC keeps multiple row versions (`xmin`/`xmax`) so readers view a consistent snapshot without blocking writers (and vice versa). `AUTOVACUUM` later reclaims obsolete "dead tuples" once no active transaction needs them.',
    javaBridge: 'Similar conceptually to Java’s `CopyOnWriteArrayList` snapshots + GC reclaiming old copies.',
  },
  {
    id: 'qa15', topic: 'PostgreSQL', level: 'Pro',
    question: 'What is the difference between a B-Tree, Partial, Covering (`INCLUDE`), and GIN index?',
    answer: 'B-Tree handles equality/range sorting. Partial indexes only a filtered subset (`WHERE status = \'pending\'`). Covering adds extra columns (`INCLUDE`) for Index-Only Scans. GIN accelerates composite JSONB/array/full-text lookups.',
    javaBridge: 'Pick data structures by access pattern — just like `TreeMap` vs inverted index!',
  },
  {
    id: 'qa16', topic: 'Full-Stack', level: 'Pro',
    question: 'What are the two biggest bugs Java/Node developers hit with PostgreSQL connection pools?',
    answer: '1) Forgetting `client.release()` in a `finally` block (exhausting the pool!). 2) Mixing `pool.query()` inside a `BEGIN...COMMIT` block that was started on a checked-out `client` (breaking atomicity!).',
    javaBridge: 'Exact twin of leaking a HikariCP `Connection` outside `try-with-resources`.',
  },
];
