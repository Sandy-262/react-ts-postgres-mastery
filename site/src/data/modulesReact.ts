import type { ModuleData } from '../types';

export const reactModules: ModuleData[] = [
  {
    id: 'm4-react-jsx',
    number: '04',
    track: 'react',
    level: 'Beginner',
    duration: '25 min',
    xp: 100,
    title: 'React Fundamentals: UI = f(state)',
    subtitle: 'Forget imperatively mutating Swing widgets — describe WHAT the UI should look like.',
    summary:
      'Learn JSX, typed props, component composition over inheritance, conditional rendering, and why list `key` props act just like `equals/hashCode` identity.',
    objectives: [
      'Think declaratively: write pure functions returning typed JSX',
      'Type component props including optional flags, unions, and `children: React.ReactNode`',
      'Choose stable database IDs as React `key` props (never array indices for reorderable lists!)',
    ],
    sections: [
      {
        id: 'imperative-vs-declarative',
        heading: 'Declarative React vs. Imperative Java UI',
        paragraphs: [
          'In Swing or vanilla DOM scripting, you keep pointers to buttons and manually mutate them: `label.setText("3 items"); badge.setVisible(true);`. That works until 12 different event handlers update the same screen and UI falls out of sync.',
          'React flips the paradigm: `UI = f(state)`. You pass current data into pure component functions; React computes the minimal DOM diff automatically.',
        ],
        comparison: {
          title: 'Imperative Mutation vs. Declarative Component',
          left: {
            label: 'Java Swing Mindset',
            lang: 'java',
            filename: 'CartBadge.java',
            code: `// Manually hunting & mutating UI widgets
void onItemAdded(List<Item> cart) {
  countLabel.setText(String.valueOf(cart.size()));
  countLabel.setVisible(!cart.isEmpty());
  checkoutBtn.setEnabled(!cart.isEmpty());
  // Forget one line -> stale, buggy UI!
}`,
          },
          right: {
            label: 'React 19 + TS',
            lang: 'tsx',
            filename: 'CartBadge.tsx',
            code: `interface CartBadgeProps {
  readonly items: readonly Item[];
}

export function CartBadge({ items }: CartBadgeProps) {
  const hasItems = items.length > 0;
  return (
    <div>
      {hasItems && <span className="badge">{items.length}</span>}
      <button disabled={!hasItems}>Checkout</button>
    </div>
  );
}`,
          },
          takeaway: 'Every visual fact (visibility, badge text, disabled state) is derived cleanly from `items` in ONE place. Stale UI becomes structurally impossible!',
        },
      },
      {
        id: 'composition',
        heading: 'Composition Over Inheritance (The React Way)',
        paragraphs: [
          'Coming from Java OOP, your first instinct might be: `class PrimaryIconButton extends BaseButton`. React NEVER uses class inheritance between components. Instead, it composes components using `props.children` — just like Java’s Decorator/Wrapper pattern!',
        ],
        code: {
          lang: 'tsx',
          filename: 'Card.tsx',
          code: `interface CardProps {
  title: string;
  children: React.ReactNode; // Anything renderable: JSX, text, fragments
}

export function Card({ title, children }: CardProps) {
  return (
    <section className="card">
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}`,
        },
      },
      {
        id: 'props-lab',
        heading: 'Interactive Lab: Build a Typed Component Live',
        paragraphs: ['Tweak the props below and watch the rendered component, TypeScript interface, and JSX stay synchronized:'],
        sandbox: 'props',
      },
      {
        id: 'keys-rule',
        heading: 'The Golden Rule of `key` Props',
        paragraphs: [
          'When rendering arrays with `.map()`, React demands a unique `key` on each sibling so its reconciliation algorithm (Fiber) knows which DOM node moved, stayed, or got deleted.',
        ],
        callout: {
          kind: 'warning',
          title: 'Never Use Array Index as `key` for Dynamic Lists!',
          body: 'Using `key={index}` when a user sorts, deletes, or inserts at the top shifts every index — causing React to reuse the wrong `<input>` values or CSS state on the wrong row. Always use a stable primary key from PostgreSQL like `key={course.id}`!',
        },
      },
    ],
    quiz: [
      {
        id: 'm4-q1',
        question: 'In React with TypeScript, what is the recommended type for a `children` prop that can accept JSX, strings, numbers, or fragments?',
        options: ['JSX.Element', 'string', 'React.ReactNode', 'HTMLElement'],
        correctIndex: 2,
        explanation: '`React.ReactNode` covers every valid thing React can render (elements, text, numbers, arrays, null, booleans).',
      },
      {
        id: 'm4-q2',
        question: 'Watch out for `{count && <Badge />}` when `count` is `0`! What does React render?',
        options: ['Nothing', 'The literal character "0" on screen!', 'An empty span', 'A TypeScript error'],
        correctIndex: 1,
        explanation: 'Classic React gotcha! `0 && <Badge />` evaluates to `0`, which React renders as text. Always write `{count > 0 && <Badge />}`!',
      },
    ],
  },
  {
    id: 'm5-state-immutability',
    number: '05',
    track: 'react',
    level: 'Intermediate',
    duration: '35 min',
    xp: 100,
    title: 'State, Immutability & Re-Rendering',
    subtitle: 'Why `list.push(x)` silently fails in React — and how snapshots & batching actually work.',
    summary:
      'Master `useState<T>`, functional updater queues, immutable updates, render snapshots, derived state, and typed event handlers.',
    objectives: [
      'Understand React’s 4-phase render cycle: Trigger → Render → Diff → Commit',
      'Update arrays and objects immutably so `Object.is` triggers re-renders cleanly',
      'Avoid redundant state by computing derived values during render',
    ],
    sections: [
      {
        id: 'render-cycle',
        heading: 'How a React Re-Render Actually Works',
        paragraphs: [
          'Every time state changes, React calls your component function again from top to bottom with the NEW state snapshot. It does NOT wipe the real browser DOM — it builds a lightweight Virtual tree, diffs it against the previous one, and patches only the changed attributes.',
        ],
        diagram: 'render-cycle',
      },
      {
        id: 'mutation-trap',
        heading: 'Why Mutating Objects Breaks React (Object.is)',
        paragraphs: [
          'In Java, calling `list.add(item)` mutates the heap object directly. In React, calling `items.push(item); setItems(items);` passes the EXACT same memory reference back to React. React compares `Object.is(oldState, newState)` → `true` → skips rendering!',
        ],
        code: {
          lang: 'tsx',
          filename: 'immutablePatterns.ts',
          code: `// ADD to array (never .push!)
setItems((prev) => [...prev, newItem]);

// REMOVE from array (never .splice!)
setItems((prev) => prev.filter((item) => item.id !== idToRemove));

// UPDATE one item in array
setItems((prev) =>
  prev.map((item) => (item.id === targetId ? { ...item, done: true } : item)),
);

// UPDATE nested object property
setUser((prev) => ({
  ...prev,
  preferences: { ...prev.preferences, theme: 'dark' },
}));`,
        },
        callout: {
          kind: 'tip',
          title: 'Do NOT Mirror Props or Computable Values in `useState`!',
          body: 'If you already have `items` in state, NEVER create a second `useState` for `totalPrice` or `filteredItems` and try to sync it with `useEffect`. Just compute `const totalPrice = items.reduce(...)` directly during render — zero extra renders, zero desync bugs!',
        },
      },
      {
        id: 'react-viz-1',
        heading: 'Interactive Lab: Trigger Batching & Mutation Traps',
        paragraphs: ['Test `+3 (Buggy Snapshot)` vs `+3 (Updater fn)` and watch `list.push()` silently freeze the UI below:'],
        sandbox: 'react',
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        question: 'If `count` starts at 0 and an onClick handler calls `setCount(count + 1); setCount(count + 1);`, what is `count` after the click?',
        options: ['2', '1', '0', 'NaN'],
        correctIndex: 1,
        explanation: 'Both calls read `count === 0` from the current render snapshot, so both queue `setCount(1)`. Use `setCount(prev => prev + 1)` to chain updates to `2`.',
      },
    ],
  },
  {
    id: 'm6-effects-hooks',
    number: '06',
    track: 'react',
    level: 'Intermediate',
    duration: '35 min',
    xp: 100,
    title: 'Effects, Refs & Reusable Custom Hooks',
    subtitle: 'Stop thinking of `useEffect` as lifecycle methods — think synchronization & cleanup.',
    summary:
      'Use `useEffect` safely with AbortController cleanup (mapped to Java try-with-resources), store mutable non-UI values in `useRef`, and package logic into typed Custom Hooks.',
    objectives: [
      'Explain why `useEffect` cleanup prevents race conditions and memory leaks',
      'Distinguish `useRef` (no re-render) from `useState` (triggers re-render)',
      'Build strongly-typed custom hooks like `useDebounce<T>` and `useLocalStorage<T>`',
    ],
    sections: [
      {
        id: 'effect-sync',
        heading: 'The Java Bridge for `useEffect` Cleanup',
        paragraphs: [
          'Every `useEffect` connects React to an **external system**: a network API, a timer, a WebSocket, or a browser event listener. Returning a cleanup function is React’s equivalent of Java’s `AutoCloseable.close()` in `try-with-resources` — React automatically cleans up the old subscription before running the next effect or unmounting.',
        ],
        code: {
          lang: 'tsx',
          filename: 'useCourseFetch.ts',
          code: `useEffect(() => {
  const controller = new AbortController(); // Like canceling a Future!

  async function load() {
    try {
      const res = await fetch(\`/api/courses/\${courseId}\`, {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      setCourse(await res.json());
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Failed to load');
    }
  }

  void load();
  return () => controller.abort(); // Cleanup BEFORE next courseId runs!
}, [courseId]);`,
          caption: 'In React 19 Strict Mode (dev), React intentionally runs mount → cleanup → mount to prove your cleanup function works!',
        },
      },
      {
        id: 'custom-hooks',
        heading: 'Custom Hooks: Extract & Reuse Stateful Logic',
        paragraphs: [
          'Any function starting with `use` can call other hooks. Custom hooks replace Java mixins / base classes for sharing stateful behavior cleanly.',
        ],
        code: {
          lang: 'tsx',
          filename: 'useDebounce.ts',
          code: `export function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(id); // Reset timer if user keeps typing
  }, [value, delayMs]);

  return debounced;
}`,
        },
        callout: {
          kind: 'java-bridge',
          title: 'useRef = AtomicReference Without Re-Renders',
          body: 'Need to hold a DOM element (`inputRef.current?.focus()`), a timer ID, or a previous value without causing the screen to repaint? Use `useRef<T>(initial)`. Changing `.current` mutates immediately and triggers ZERO re-renders.',
        },
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        question: 'When does React execute the cleanup function returned by `useEffect(() => { ...; return cleanup; }, [courseId])`?',
        options: [
          'Only when the browser tab closes',
          'Before the effect re-runs for a new `courseId`, AND when the component unmounts',
          'Every time any unrelated component renders',
          'Never in React 19',
        ],
        correctIndex: 1,
        explanation: 'Cleanup runs right before each re-execution triggered by dependency changes, and once more when the component unmounts — preventing stale subscriptions and race conditions.',
      },
    ],
  },
  {
    id: 'm7-react19-pro',
    number: '07',
    track: 'react',
    level: 'Pro',
    duration: '40 min',
    xp: 100,
    title: 'Pro React 19: Reducers, Actions & Optimistic UI',
    subtitle: 'Master `useReducer`, `useActionState`, `useOptimistic`, `use()`, and smart performance tuning.',
    summary:
      'Step up to senior React engineering: model complex state transitions with typed reducers, eliminate form boilerplate with React 19 Actions, delight users with instant optimistic updates, and know when NOT to memoize.',
    objectives: [
      'Architect complex state machines using `useReducer` + discriminated union actions',
      'Apply React 19 primitives: `useActionState`, `useOptimistic`, and `use()` + `<Suspense>`',
      'Diagnose real performance bottlenecks before reaching for `useMemo`/`useCallback`',
    ],
    sections: [
      {
        id: 'react19-actions',
        heading: 'React 19 Actions: Goodbye Manual Loading/Error Boilerplate',
        paragraphs: [
          'Historically, every form needed three `useState` hooks (`isPending`, `error`, `data`) plus `e.preventDefault()`. React 19 turns `<form action={fn}>` into a first-class async transition primitive!',
        ],
        code: {
          lang: 'tsx',
          filename: 'EnrollForm.tsx',
          code: `import { useActionState } from 'react';

type FormState = { status: 'idle' | 'ok' | 'error'; message: string };

async function enrollAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim();
  if (!email.includes('@')) return { status: 'error', message: 'Enter a valid email' };
  const res = await fetch('/api/enroll', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return res.ok
    ? { status: 'ok', message: 'Enrolled! Check your inbox.' }
    : { status: 'error', message: 'Enrollment failed — please retry.' };
}

export function EnrollForm() {
  const [state, formAction, isPending] = useActionState(enrollAction, {
    status: 'idle',
    message: '',
  });
  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Enrolling...' : 'Enroll Now'}
      </button>
      {state.message && <p>{state.message}</p>}
    </form>
  );
}`,
        },
      },
      {
        id: 'use-optimistic-use',
        heading: '`useOptimistic` & the Conditional `use()` Hook',
        paragraphs: [
          '`useOptimistic` lets you update the screen immediately while a PostgreSQL write travels over the network — and automatically rolls back if the request fails!',
          'The new `use(promiseOrContext)` API suspends rendering until a Promise resolves (paired with `<Suspense fallback={...}>`). Uniquely among React hooks, `use()` CAN be called inside `if` branches and loops!',
        ],
        callout: {
          kind: 'tip',
          title: 'Pro Performance Rule: Measure First, Memoize Second',
          body: 'Don’t blindly wrap every function in `useCallback` or every math expression in `useMemo` — memoization adds allocation & comparison overhead. Reach for `useMemo`/`React.memo` only when profiling proves a slow re-render, OR when passing an object/callback into a memoized child / `useEffect` dependency.',
        },
      },
      {
        id: 'optimistic-try',
        heading: 'Try It: Switch to the "Optimistic UI Rollback" Tab',
        paragraphs: ['Click the Optimistic UI tab inside the visualizer, toggle "Simulate Server 500", and watch automatic rollback in real time:'],
        sandbox: 'react',
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        question: 'Which React 19 API is specifically allowed to be called conditionally inside an `if` block?',
        options: ['useState', 'useEffect', 'use()', 'useOptimistic'],
        correctIndex: 2,
        explanation: 'Unlike traditional Hooks (`use*`), the React 19 `use()` API can read Promises or Context inside conditionals and loops!',
      },
      {
        id: 'm7-q2',
        question: 'What happens automatically in `useOptimistic` if the underlying async server action fails without updating real state?',
        options: [
          'The fake optimistic row stays stuck forever',
          'React automatically reverts the displayed UI back to the real committed state',
          'The entire browser page refreshes',
          'Postgres rolls back the browser memory',
        ],
        correctIndex: 1,
        explanation: 'Optimistic state lives only for the duration of the pending transition; when the transition ends without committing new real state, React seamlessly rolls back to the source of truth.',
      },
    ],
  },
];
