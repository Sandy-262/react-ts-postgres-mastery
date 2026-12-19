import type { ModuleData } from '../types';

export const capstoneModules: ModuleData[] = [
  {
    id: 'm12-fullstack-capstone',
    number: '12',
    track: 'fullstack',
    level: 'Pro',
    duration: '45 min',
    xp: 100,
    title: 'Capstone: End-to-End React + TS + Postgres',
    subtitle: 'Wire every layer together with zero type drift, zero SQL injection, and clean transactions.',
    summary:
      'Put everything together into a production-style 3-tier full-stack app: PostgreSQL pool (HikariCP twin), parameterized repository queries, Zod runtime validation, Express + TS routes, and React 19 UI.',
    objectives: [
      'Architect clean separation: Routes → Services → Repositories (mirroring Spring Boot!)',
      'Validate untrusted HTTP payloads with Zod and infer TypeScript types from one schema',
      'Run safe multi-statement PostgreSQL transactions with try / catch / finally client.release()',
    ],
    sections: [
      {
        id: 'boundary-validation',
        heading: 'One Zod Schema = Runtime Guard + TypeScript Type',
        paragraphs: [
          'Remember Module 1? TypeScript disappears at runtime! Zod bridges that gap: you define the contract ONCE, get exact runtime error messages for invalid HTTP bodies (like Spring’s `@Valid`), and infer your TypeScript type with `z.infer<typeof ...>`.',
        ],
        code: {
          lang: 'typescript',
          filename: 'backend/src/schemas/enrollmentSchema.ts',
          code: `import { z } from 'zod';

export const CreateEnrollmentSchema = z.object({
  studentId: z.coerce.number().int().positive(),
  courseId: z.coerce.number().int().positive(),
});

// Zero duplication — TS type auto-generated from Zod schema!
export type CreateEnrollmentInput = z.infer<typeof CreateEnrollmentSchema>;`,
        },
      },
      {
        id: 'jdbc-vs-pgpool',
        heading: 'Transactional Repository: Java JDBC ↔ Node `pg.Pool`',
        comparison: {
          title: 'Atomic Course Enrollment + Order + Audit Transaction',
          left: {
            label: 'Java JDBC + HikariCP',
            lang: 'java',
            filename: 'EnrollmentRepo.java',
            code: `try (var conn = dataSource.getConnection()) {
  conn.setAutoCommit(false);
  try (var ps = conn.prepareStatement(
      "INSERT INTO enrollments(student_id, course_id) VALUES (?, ?) RETURNING id")) {
    ps.setLong(1, studentId);
    ps.setLong(2, courseId);
    ps.execute();
    // ... insert order + audit_log ...
    conn.commit();
  } catch (Exception e) {
    conn.rollback();
    throw e;
  }
}`,
          },
          right: {
            label: 'Node TS + pg.Pool',
            lang: 'typescript',
            filename: 'enrollmentRepo.ts',
            code: `const client = await pool.connect(); // checkout from pool
try {
  await client.query('BEGIN');
  const { rows } = await client.query(
    \`INSERT INTO enrollments (student_id, course_id)
     VALUES ($1, $2)
     ON CONFLICT (student_id, course_id) DO NOTHING
     RETURNING id, student_id, course_id, status\`,
    [studentId, courseId],
  );
  // ... insert order + audit_log using SAME client ...
  await client.query('COMMIT');
  return rows[0] ?? null;
} catch (err) {
  await client.query('ROLLBACK');
  throw err;
} finally {
  client.release(); // NEVER forget this — prevents pool leak!
}`,
          },
          takeaway: 'CRITICAL: Inside a transaction, run EVERY query on the checked-out `client` — NOT `pool.query()` (which borrows a random different connection outside your transaction!).',
        },
      },
      {
        id: 'production-checklist',
        heading: 'Ship-Ready Full-Stack Checklist',
        bullets: [
          'Parameterized SQL everywhere (`$1, $2`) — zero string interpolation of user input',
          'Environment secrets loaded from `.env` (never commit DB passwords or API keys to Git!)',
          'Explicit CORS allowlist matching your deployed frontend origin',
          'Zod validation at every HTTP entry point + strict TypeScript `strict: true`',
          'Proper HTTP status codes (`201 Created`, `400 Bad Request`, `404 Not Found`, `409 Conflict`, `500 Internal`)',
          'Graceful `AbortController` cancellation + loading/empty/error states in React UI',
          'Database indexes on foreign keys + `EXPLAIN ANALYZE` checked on hot endpoints',
        ],
        callout: {
          kind: 'tip',
          title: 'Clone & Run This Complete App Locally!',
          body: 'Everything described above is actually built and ready inside this repository’s `sandbox/` directory — complete with `docker-compose.yml`, Express + TS + `pg` backend, React 19 Vite frontend, and matching `.java` reference files!',
        },
      },
    ],
    quiz: [
      {
        id: 'm12-q1',
        question: 'Inside a `BEGIN ... COMMIT` block using `node-postgres` (`pg`), what happens if you forget `finally { client.release(); }`?',
        options: [
          'Postgres automatically increases pool size forever',
          'The connection leaks out of the pool until max connections are exhausted and all future requests hang!',
          'TypeScript refuses to compile',
          'Nothing — garbage collection closes it immediately',
        ],
        correctIndex: 1,
        explanation: 'Just like forgetting to close a JDBC `Connection`, failing to call `client.release()` inside `finally` drains your connection pool and causes production outages.',
      },
      {
        id: 'm12-q2',
        question: 'Why must all queries within a single transaction call `client.query(...)` instead of `pool.query(...)`?',
        options: [
          '`pool.query` may execute on a DIFFERENT connection outside the active `BEGIN` transaction!',
          '`pool.query` does not support `$1` parameters',
          '`client.query` disables foreign keys',
          'There is no difference',
        ],
        correctIndex: 0,
        explanation: 'PostgreSQL transactions are bound to a single connection/session. Using `pool.query()` borrows an arbitrary connection from the pool, breaking atomicity and rollback!',
      },
    ],
    homework: [
      'Run `sandbox/` locally and inspect how `React` calls `/api/courses` → `Zod` → `pg.Pool` → `PostgreSQL 17`.',
      'Add a new `GET /api/students/:id/summary` endpoint using a SQL CTE and display it inside a new React card.',
    ],
  },
];
