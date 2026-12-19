import type { ModuleData } from '../types';

export const foundationModules: ModuleData[] = [
  {
    id: 'm0-rosetta',
    number: '00',
    track: 'orientation',
    level: 'Beginner',
    duration: '15 min',
    xp: 100,
    title: 'Welcome & The Core Java Rosetta Stone',
    subtitle: 'Your unfair advantage: turning everything you already know in Java into instant full-stack intuition.',
    summary:
      'Rather than memorizing three unrelated technologies from scratch, you will anchor React, TypeScript, and PostgreSQL directly onto familiar Core Java mental models — OOP, generics, Streams, JDBC, and CompletableFuture.',
    objectives: [
      'Map each layer of a modern React + TS + Postgres app to its Core Java / Spring Boot counterpart',
      'Understand the difference between compile-time type erasure and runtime validation',
      'Know how to use both the zero-setup browser labs and the local Docker sandbox',
    ],
    javaPrerequisite: 'Basic Core Java (classes, interfaces, generics, collections, exceptions)',
    sections: [
      {
        id: 'big-picture',
        heading: 'How the Whole Stack Connects',
        paragraphs: [
          'If you have ever built a Java app with Swing/Thymeleaf, Spring Boot, and JDBC/Hibernate, congratulations: you already know the architecture of a modern full-stack application. Only the syntax, runtime, and browser-side rendering model have changed.',
          'Think of TypeScript as Java’s strict compiler guarding your JavaScript, React as a declarative UI engine where screens are pure functions of state, and PostgreSQL as the rock-solid ACID database you trust with real money and real users.',
        ],
        diagram: 'stack-map',
        callout: {
          kind: 'analogy',
          title: 'Learning a Second Language vs. Learning Grammar From Scratch',
          body: 'Imagine a fluent Spanish speaker learning Italian. You don’t re-learn what a verb is — you learn the false friends! Throughout this guide, orange "Core Java Bridge" boxes flag exact matches and dangerous false friends.',
        },
      },
      {
        id: 'quick-map',
        heading: 'Your First 60-Second Cheat Map',
        paragraphs: ['Bookmark this table — it unlocks 80% of the friction Java developers feel during Week 1:'],
        table: {
          headers: ['Concept', 'Core Java', 'React / TS / PostgreSQL'],
          rows: [
            ['Immutable data carrier', 'record User(long id, String name) {}', 'interface User { readonly id: number; readonly name: string }'],
            ['Null safety', 'Optional<User>', 'User | null | undefined + ?. and ??'],
            ['Sealed variants', 'sealed interface Result permits Ok, Err', "type Result = { ok: true; data: T } | { ok: false; err: string }"],
            ['Async computation', 'CompletableFuture<Response>', 'Promise<Response> + async / await'],
            ['Collection pipeline', '.stream().filter().map().collect()', 'Array .filter().map() or SQL WHERE / SELECT / GROUP BY'],
            ['Safe SQL parameters', 'PreparedStatement ps = conn.prepareStatement("? ")', "pool.query('SELECT * FROM users WHERE id = $1', [id])"],
            ['Connection pooling', 'HikariCP DataSource', 'pg.Pool (node-postgres)'],
          ],
        },
      },
      {
        id: 'two-ways-to-learn',
        heading: 'Two Ways to Practice in This Guide',
        paragraphs: [
          'Zero-Setup Mode (right here in your browser): Every lesson includes live sandboxes — including a real WebAssembly PostgreSQL database (PGlite) — so you can execute real SQL, trigger React re-renders, and trace the Event Loop without installing a thing.',
          'Local Pro Mode (in this GitHub repo): When you are ready for VS Code, terminals, and real network calls, clone the repository and inspect the sandbox/ folder containing Dockerized PostgreSQL 17, an Express + TypeScript + pg API, a React 19 Vite app, and matching .java bridge files.',
        ],
        code: {
          lang: 'bash',
          filename: 'Terminal — Local Sandbox Quickstart',
          code: `git clone https://github.com/Sandy-262/react-ts-postgres-mastery.git
cd react-ts-postgres-mastery/sandbox/database
docker compose up -d          # Starts real PostgreSQL 17 with schema + seed data

cd ../backend && npm install && npm run dev   # Starts Express + TS + pg API on :4000
cd ../frontend && npm install && npm run dev  # Starts React 19 + Vite UI on :5173`,
        },
      },
    ],
    quiz: [
      {
        id: 'm0-q1',
        question: 'In a modern Node + PostgreSQL backend, what is the direct security equivalent of Java’s PreparedStatement?',
        options: [
          'Concatenating strings with template literals (`SELECT ... ${id}`)',
          'Parameterized queries using $1, $2 placeholders with a params array',
          'Converting numbers with JSON.stringify()',
          'Running SQL inside React useEffect',
        ],
        correctIndex: 1,
        explanation: 'Parameterized queries ($1, $2) send SQL structure and user data separately to PostgreSQL, eliminating SQL injection just like Java’s PreparedStatement.',
      },
      {
        id: 'm0-q2',
        question: 'Which statement accurately describes TypeScript types vs. Java types at runtime?',
        options: [
          'TypeScript generates bytecode that validates JSON shapes at runtime',
          'TypeScript types are completely erased during compilation to JavaScript',
          'TypeScript enforces reflection with .getClass() just like the JVM',
          'TypeScript only runs inside PostgreSQL',
        ],
        correctIndex: 1,
        explanation: 'Unlike Java (which retains class metadata on the JVM), TypeScript performs static type checking at build time and erases all types when emitting JS. That is why we validate API payloads at runtime with libraries like Zod.',
      },
    ],
    homework: [
      'Explore the Rosetta Stone page and star/bookmark the 3 Java concepts you want to compare most.',
      'Open the Live SQL Lab and run SELECT * FROM courses; to verify your in-browser PostgreSQL engine.',
    ],
  },
  {
    id: 'm1-ts-foundations',
    number: '01',
    track: 'typescript',
    level: 'Beginner',
    duration: '30 min',
    xp: 100,
    title: 'TypeScript Foundations: Structural Typing',
    subtitle: 'Why "if it walks like a duck and has an id: number, it IS a User" — compile-time Edition.',
    summary:
      'Master primitives, interfaces, type aliases, readonly immutability, unknown vs any, and the #1 mind shift from Java: structural typing vs nominal typing.',
    objectives: [
      'Distinguish nominal typing (Java) from structural typing (TypeScript)',
      'Choose confidently between interface, type, unknown, any, and literal unions',
      'Model nullability safely using strictNullChecks, ?., and ??',
    ],
    sections: [
      {
        id: 'structural-vs-nominal',
        heading: 'The #1 Mind Shift: Structural vs. Nominal Typing',
        paragraphs: [
          'In Java, types are nominal (name-based). Even if class Cat and class Dog both have String name(), you cannot pass a Cat to a method expecting Dog unless they share an explicit interface or superclass.',
          'TypeScript is structural (shape-based). It asks only one question: "Does this object have the properties and types required?" You do NOT need `implements User` for an object literal parsed from JSON or PostgreSQL to satisfy `interface User`.',
        ],
        comparison: {
          title: 'Java Nominal Class vs. TypeScript Structural Interface',
          left: {
            label: 'Core Java',
            lang: 'java',
            filename: 'UserGreeting.java',
            code: `public interface Named {
  String name();
}

// MUST explicitly declare "implements Named"
public record Student(long id, String name)
    implements Named {}

public String greet(Named entity) {
  return "Hello, " + entity.name();
}`,
          },
          right: {
            label: 'TypeScript',
            lang: 'typescript',
            filename: 'userGreeting.ts',
            code: `interface Named {
  readonly name: string;
}

// NO "implements Named" required!
const student = { id: 1, name: 'Ananya' };

function greet(entity: Named): string {
  return \`Hello, \${entity.name}\`;
}

greet(student); // Compiles! Same shape.`,
          },
          takeaway: 'When JSON arrives from a REST API or Postgres row, it is just a plain JS object — no constructor called. Structural typing makes working with API payloads effortless.',
        },
        callout: {
          kind: 'under-hood',
          title: 'Type Erasure Strikes Twice',
          body: 'Because TypeScript erases types to emit plain JS, NEVER trust `const user = await res.json() as User;`. The `as User` assertion silences the compiler without checking runtime bytes! At system boundaries (HTTP APIs, env vars, localStorage), always validate with a schema library like Zod.',
        },
      },
      {
        id: 'types-you-need',
        heading: 'Everyday TypeScript Types (With Java Equivalents)',
        paragraphs: [
          'In TypeScript, notice there is no int vs long vs double vs float — there is only `number` (IEEE-754 64-bit double) and `bigint`. For money, always store integer cents (`amountCents`) or strings from Postgres `NUMERIC(10,2)`.',
        ],
        table: {
          headers: ['TypeScript Type', 'Java Closest Match', 'When To Use It'],
          rows: [
            ['string / number / boolean', 'String / double / boolean', 'Core primitives (lowercase in TS — never String!)'],
            ['readonly string[]', 'List.of(...) / unmodifiable', 'Arrays that must not be mutated (huge for React state!)'],
            ['unknown', 'Object (safe!)', 'Untrusted input (catch blocks, JSON.parse) — forces type checking before use'],
            ['any', 'Turns compiler OFF', 'Avoid! Escape hatch that disables all type safety'],
            ['never', 'Impossible / throws', 'Exhaustiveness checks & functions that never return'],
            ["'paid' | 'pending' | 'refunded'", 'enum OrderStatus', 'String literal unions — lighter & cleaner than TS enum!'],
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Prefer String Literal Unions Over TS `enum`',
          body: 'Unlike Java enums (which are full-featured classes), TypeScript `enum` emits extra runtime wrapper objects and has subtle numeric quirks. Most senior React/TS teams prefer `type Status = "paid" | "pending" | "refunded";` or `as const` objects.',
        },
      },
      {
        id: 'null-safety',
        heading: 'Killing NullPointerException With Strict Null Checks',
        paragraphs: [
          'In modern TS (`"strict": true` in tsconfig.json), `string` cannot hold `null` or `undefined`. You must explicitly widen it to `string | null` or mark a property optional (`bio?: string`).',
        ],
        code: {
          lang: 'typescript',
          filename: 'nullSafety.ts',
          code: `interface StudentProfile {
  name: string;
  mentor?: { email: string } | null; // optional AND nullable
}

function getMentorEmail(s: StudentProfile): string {
  // Optional chaining (?.) + Nullish coalescing (??)
  // NOTE: ?? only falls back on null/undefined — NOT 0 or ""!
  return s.mentor?.email ?? 'unassigned@academy.dev';
}

// Danger trap: || treats 0 and "" as falsy!
const score = 0;
const bad  = score || 100; // 100  <-- BUG!
const good = score ?? 100; // 0    <-- CORRECT!`,
          caption: 'Always reach for ?? (nullish coalescing) instead of || when 0, false, or empty string are valid values.',
        },
      },
    ],
    quiz: [
      {
        id: 'm1-q1',
        question: 'You catch an error in TypeScript (`catch (err)`). Why is `unknown` strictly better than `any`?',
        options: [
          '`unknown` runs faster in the V8 JavaScript engine',
          '`unknown` forces you to narrow (e.g., `err instanceof Error`) before accessing `.message`',
          '`any` is only allowed inside React components',
          '`unknown` automatically logs stack traces to PostgreSQL',
        ],
        correctIndex: 1,
        explanation: 'Just like Java’s `Object`, `unknown` accepts any value safely but forbids calling arbitrary methods until you prove the runtime type via narrowing.',
      },
      {
        id: 'm1-q2',
        question: 'What does `const retries = 0 ?? 3;` evaluate to in TypeScript?',
        options: ['3', '0', 'undefined', 'Compile error'],
        correctIndex: 1,
        explanation: 'The nullish coalescing operator `??` only substitutes the right-hand value for `null` or `undefined`. Since `0` is defined and non-null, it keeps `0`!',
      },
    ],
    homework: [
      'Enable "strict": true in tsconfig.json mentally and check why `readonly` matters before learning React.',
      'Rewrite a small Java POJO (`Order` with status enum and optional discount) as a TypeScript `interface` + literal union.',
    ],
  },
  {
    id: 'm2-unions-narrowing',
    number: '02',
    track: 'typescript',
    level: 'Intermediate',
    duration: '35 min',
    xp: 100,
    title: 'Unions, Narrowing & Discriminated Unions',
    subtitle: 'Make illegal application states completely unrepresentable at compile time.',
    summary:
      'Learn TypeScript’s single greatest superpower — algebraic sum types mapped 1:1 to Java 21 sealed interfaces + pattern-matching switch.',
    objectives: [
      'Eliminate "boolean soup" bugs (isLoading + hasError + data) using discriminated unions',
      'Narrow union types safely with typeof, in, instanceof, and custom type predicates',
      'Guarantee exhaustive switch handling using the `never` type',
    ],
    sections: [
      {
        id: 'boolean-soup-bug',
        heading: 'Death to Boolean Soup!',
        paragraphs: [
          'Every beginner models API state like this: `{ isLoading: boolean; error: string | null; data: Course | null }`. How many possible combinations exist? 2 × 2 × 2 = 8 states — yet only 4 are valid! Can you be loading AND have an error AND show stale data?',
          'Discriminated unions (tagged unions) lock those states into exact, mutually exclusive variants sharing a literal tag property like `status`.',
        ],
        comparison: {
          title: 'Java 21 Sealed Interface vs. TS Discriminated Union',
          left: {
            label: 'Java 21',
            lang: 'java',
            filename: 'FetchResult.java',
            code: `sealed interface FetchResult<T>
    permits Idle, Loading, Ok, Fail {}

record Idle<T>() implements FetchResult<T> {}
record Loading<T>() implements FetchResult<T> {}
record Ok<T>(T data) implements FetchResult<T> {}
record Fail<T>(String message) implements FetchResult<T> {}

String render(FetchResult<String> r) {
  return switch (r) {
    case Idle<?> i    -> "Ready";
    case Loading<?> l -> "Loading...";
    case Ok<String> o -> o.data();
    case Fail<?> f    -> "Error: " + f.message();
  }; // Exhaustive!
}`,
          },
          right: {
            label: 'TypeScript',
            lang: 'typescript',
            filename: 'fetchResult.ts',
            code: `type FetchResult<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ok'; data: T }
  | { status: 'fail'; message: string };

function render(r: FetchResult<string>): string {
  switch (r.status) {
    case 'idle':    return 'Ready';
    case 'loading': return 'Loading...';
    case 'ok':      return r.data;    // narrowed!
    case 'fail':    return \`Error: \${r.message}\`;
    default: {
      const _exhaustive: never = r; // compiler guard!
      return _exhaustive;
    }
  }
}`,
          },
          takeaway: 'Add a 5th state (e.g., `status: "retrying"`) and TypeScript immediately highlights every `switch` statement you forgot to update via the `never` assignment!',
        },
      },
      {
        id: 'union-lab',
        heading: 'Interactive Lab: Play With Impossible-State-Free UI',
        paragraphs: ['Click through all four states below and notice how TypeScript and Java 21 mirror each other line for line:'],
        sandbox: 'unions',
      },
      {
        id: 'type-guards',
        heading: 'Narrowing Tools & Custom Type Predicates',
        paragraphs: [
          'TypeScript uses control-flow analysis: inside an `if` branch, it remembers what you checked and narrows the type automatically.',
        ],
        code: {
          lang: 'typescript',
          filename: 'narrowing.ts',
          code: `type ApiError = { code: number; message: string };

// Custom Type Predicate ("x is ApiError")
function isApiError(err: unknown): err is ApiError {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    'message' in err &&
    typeof (err as ApiError).message === 'string'
  );
}

function formatError(err: unknown): string {
  if (isApiError(err)) return \`HTTP \${err.code}: \${err.message}\`;
  if (err instanceof Error) return err.message;
  return 'Unexpected error';
}`,
        },
      },
    ],
    quiz: [
      {
        id: 'm2-q1',
        question: 'What happens if you add `{ status: "cancelled" }` to `FetchResult<T>` while keeping `const _exhaustive: never = r;` in the default branch?',
        options: [
          'Nothing — default silently catches it at runtime',
          'TypeScript emits a compile-time error because `{ status: "cancelled" }` is not assignable to `never`',
          'Java throws a MatchException',
          'It compiles only if `strictNullChecks` is false',
        ],
        correctIndex: 1,
        explanation: 'Assigning the unhandled union member to `never` turns missing switch branches into instant compile-time errors.',
      },
    ],
  },
  {
    id: 'm3-generics-async',
    number: '03',
    track: 'typescript',
    level: 'Pro',
    duration: '40 min',
    xp: 100,
    title: 'Generics, Utility Types & Async Event Loop',
    subtitle: 'Type transformations at compile time + mastering JS Promises without threads.',
    summary:
      'Go Pro in TypeScript with generic constraints, built-in utility types (Partial, Pick, Omit, Record), and visualize how JS achieves massive concurrency on a single thread via the Event Loop.',
    objectives: [
      'Write constrained generic functions using `<T extends object, K extends keyof T>`',
      'Derive DTOs automatically with Partial<T>, Pick<T, K>, Omit<T, K>, and Record<K, V>',
      'Explain Microtasks vs Macrotasks and run parallel requests with Promise.all()',
    ],
    sections: [
      {
        id: 'generics-utility',
        heading: 'Generics & Zero-Boilerplate Utility Types',
        paragraphs: [
          'In Java, creating CreateUserDTO, UpdateUserDTO, and PublicUserDTO often means repeating field declarations across three separate classes or records. In TypeScript, you derive them mathematically from one single source of truth!',
        ],
        code: {
          lang: 'typescript',
          filename: 'utilityTypes.ts',
          code: `interface Course {
  id: number;
  title: string;
  priceCents: number;
  internalNotes: string;
}

// Derive DTOs automatically — change Course once, ALL DTOs stay in sync!
type CreateCourseDto = Omit<Course, 'id'>;
type UpdateCourseDto = Partial<Omit<Course, 'id'>>;
type PublicCourseCard = Pick<Course, 'id' | 'title' | 'priceCents'>;
type CourseLookup = Record<number, PublicCourseCard>;

// Generic constraint with keyof (guaranteed valid property name!)
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const titles = pluck(courses, 'title'); // inferred as string[]
// pluck(courses, 'typo');              // COMPILE ERROR!`,
        },
        callout: {
          kind: 'java-bridge',
          title: 'Single-Threaded Concurrency vs. JVM Threads',
          body: 'In Java you think of OS threads (or Java 21 virtual threads), `ExecutorService`, and `synchronized` locks. In browser JS & Node.js, your JS code runs on ONE thread — no mutexes or deadlocks on shared variables! I/O (fetch, SQL queries, timers) is delegated to the browser/OS kernel and resumes via Promises on the Event Loop.',
        },
      },
      {
        id: 'promises-vs-cf',
        heading: 'CompletableFuture<T> ↔ Promise<T> & async/await',
        comparison: {
          title: 'Parallel Async Requests',
          left: {
            label: 'Core Java',
            lang: 'java',
            filename: 'DashboardLoader.java',
            code: `var userF = CompletableFuture.supplyAsync(() -> fetchUser(id));
var coursesF = CompletableFuture.supplyAsync(() -> fetchCourses(id));

CompletableFuture.allOf(userF, coursesF).join();
return new Dashboard(userF.join(), coursesF.join());`,
          },
          right: {
            label: 'TypeScript',
            lang: 'typescript',
            filename: 'dashboardLoader.ts',
            code: `// Run BOTH in parallel (don't accidentally await sequentially!)
const [user, courses] = await Promise.all([
  fetchUser(id),
  fetchCourses(id),
]);

return { user, courses };`,
          },
          takeaway: 'Classic rookie bug: putting two independent `await` statements back-to-back doubles latency (waterfall). Use `Promise.all([...])` or `Promise.allSettled([...])` whenever calls don’t depend on each other!',
        },
      },
      {
        id: 'event-loop-section',
        heading: 'Visualize the Event Loop Step by Step',
        paragraphs: ['Step through this classic senior interview puzzle — why does `Promise.then()` ALWAYS execute before `setTimeout(..., 0)`?'],
        diagram: 'event-loop',
        sandbox: 'eventloop',
      },
    ],
    quiz: [
      {
        id: 'm3-q1',
        question: 'Which TypeScript utility type gives you a Course DTO where `id` is removed and every remaining field is optional (perfect for HTTP PATCH)?',
        options: [
          'Pick<Course, "id">',
          'Partial<Omit<Course, "id">>',
          'Record<"id", Course>',
          'Readonly<Course>',
        ],
        correctIndex: 1,
        explanation: 'First `Omit<Course, "id">` removes `id`, then `Partial<...>` marks the remaining fields optional (`?`).',
      },
      {
        id: 'm3-q2',
        question: 'You have two independent fetches: `getUser()` (200ms) and `getCourses()` (300ms). How long does `await Promise.all([getUser(), getCourses()])` take?',
        options: ['500ms', '~300ms', '200ms', '0ms'],
        correctIndex: 1,
        explanation: '`Promise.all` fires both requests concurrently, so total wall-clock time is bounded by the slowest request (~300ms), not their sum.',
      },
    ],
  },
];
