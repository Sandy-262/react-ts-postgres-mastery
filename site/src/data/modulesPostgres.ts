import type { ModuleData } from '../types';

export const postgresModules: ModuleData[] = [
  {
    id: 'm8-pg-modeling',
    number: '08',
    track: 'postgres',
    level: 'Beginner',
    duration: '30 min',
    xp: 100,
    title: 'PostgreSQL Modeling, Types & Constraints',
    subtitle: 'Let the database enforce your invariants — stronger than any Java `if` check.',
    summary:
      'Design rock-solid relational schemas using modern PostgreSQL types (`GENERATED ALWAYS AS IDENTITY`, `NUMERIC`, `TIMESTAMPTZ`, `JSONB`), constraints, foreign keys, and our AcademyFlow ERD.',
    objectives: [
      'Pick exact PostgreSQL column types (and NEVER use FLOAT/DOUBLE for money!)',
      'Model 1:N and N:M relationships with junction tables and ON DELETE strategies',
      'Translate Java Entity/Record models into clean normalized SQL tables',
    ],
    sections: [
      {
        id: 'academy-erd',
        heading: 'Meet Our Sandbox Schema: AcademyFlow',
        paragraphs: [
          'Every SQL lesson and live query in this guide uses **AcademyFlow** — a realistic online academy database with students, courses, a many-to-many `enrollments` junction table, `orders`, and a JSONB `audit_log`.',
        ],
        diagram: 'erd',
      },
      {
        id: 'pg-types',
        heading: 'PostgreSQL Data Types (With Core Java Matches)',
        table: {
          headers: ['PostgreSQL Type', 'Core Java Match', 'Best-Practice Rule'],
          rows: [
            ['BIGINT GENERATED ALWAYS AS IDENTITY', 'long id', 'Modern SQL-standard PK (prefer over legacy SERIAL!)'],
            ['UUID', 'java.util.UUID', 'Great for public IDs & distributed systems (PG18 adds uuidv7()!)'],
            ['TEXT', 'String', 'In Postgres, TEXT has identical speed to VARCHAR(255)! Use CHECK for length limits'],
            ['NUMERIC(10, 2)', 'BigDecimal', 'ALWAYS use NUMERIC (or integer cents) for money — never DOUBLE PRECISION'],
            ['TIMESTAMPTZ', 'java.time.Instant', 'Always store UTC timestamps WITH time zone — never bare TIMESTAMP!'],
            ['JSONB', 'Map<String, Object>', 'Binary indexed JSON for flexible metadata — best of SQL + NoSQL!'],
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Two Classic Money & Time Bugs',
          body: '1) Using `DOUBLE PRECISION` for prices turns `0.1 + 0.2` into `0.30000000000000004` — Java devs know to use `BigDecimal`; in Postgres use `NUMERIC(10,2)`. 2) Always use `TIMESTAMPTZ` (never `TIMESTAMP`) so daylight saving shifts never corrupt audit logs!',
        },
      },
      {
        id: 'constraints-ddl',
        heading: 'Constraints = Always-On Runtime Guards',
        paragraphs: [
          'Java validation annotations (`@NotNull`, `@Min(0)`) only protect ONE app instance. PostgreSQL constraints (`UNIQUE`, `CHECK`, `FOREIGN KEY`, `NOT NULL`) guard your data against every service, cron job, migration, and manual SQL edit forever!',
        ],
        code: {
          lang: 'sql',
          filename: '01_enrollments.sql',
          code: `CREATE TABLE enrollments (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id   BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id    BIGINT NOT NULL REFERENCES courses(id)  ON DELETE RESTRICT,
  progress_pct INT    NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  status       TEXT   NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active', 'completed', 'paused')),
  score        NUMERIC(5, 2) CHECK (score IS NULL OR score BETWEEN 0 AND 100),
  enrolled_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, course_id) -- Prevents double-enrollment atomically!
);`,
        },
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        question: 'Which PostgreSQL type corresponds directly to Java’s `java.math.BigDecimal` for storing currency safely?',
        options: ['REAL', 'DOUBLE PRECISION', 'NUMERIC(10, 2)', 'MONEY'],
        correctIndex: 2,
        explanation: '`NUMERIC(precision, scale)` stores exact decimal arithmetic with zero binary floating-point rounding errors — the exact match to Java’s `BigDecimal`.',
      },
      {
        id: 'm8-q2',
        question: 'Why do experienced PostgreSQL engineers choose `ON DELETE RESTRICT` on `orders.course_id` instead of `ON DELETE CASCADE`?',
        options: [
          'RESTRICT runs slower so it is safer',
          'To prevent accidentally wiping historical financial order rows if someone deletes a course',
          'CASCADE is not supported in PostgreSQL',
          'RESTRICT automatically backs up orders to JSONB',
        ],
        correctIndex: 1,
        explanation: 'Never let deleting a catalog item silently erase paid invoices! `RESTRICT` blocks deletion until orders are archived or reassigned.',
      },
    ],
  },
  {
    id: 'm9-pg-joins-agg',
    number: '09',
    track: 'postgres',
    level: 'Intermediate',
    duration: '35 min',
    xp: 100,
    title: 'Core SQL, Joins & The Java Streams Bridge',
    subtitle: 'Think of SQL as Java Streams running directly inside your database engine.',
    summary:
      'Master all join types, anti-joins (`LEFT JOIN ... WHERE NULL`), `GROUP BY` vs `HAVING`, PostgreSQL’s killer `FILTER (WHERE ...)` clause, and SQL’s exact logical execution order.',
    objectives: [
      'Translate Java Stream pipelines directly into declarative PostgreSQL queries',
      'Choose INNER vs LEFT vs FULL joins accurately (and spot anti-joins instantly)',
      'Know the TRUE SQL execution order (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY)',
    ],
    sections: [
      {
        id: 'streams-bridge',
        heading: 'Java Streams ↔ PostgreSQL Logical Pipeline',
        comparison: {
          title: 'Revenue per Track — In Java Memory vs. Inside PostgreSQL',
          left: {
            label: 'Java Streams',
            lang: 'java',
            filename: 'RevenueReport.java',
            code: `Map<String, BigDecimal> byTrack = orders.stream()
  .filter(o -> o.status().equals("paid"))      // WHERE
  .collect(Collectors.groupingBy(              // GROUP BY
    Order::track,
    Collectors.reducing(BigDecimal.ZERO,
      Order::amount, BigDecimal::add)          // SUM()
  ));`,
          },
          right: {
            label: 'PostgreSQL',
            lang: 'sql',
            filename: 'revenue_report.sql',
            code: `SELECT
  c.track,
  COUNT(*) FILTER (WHERE o.status = 'paid') AS paid_count,
  COALESCE(SUM(o.amount) FILTER (WHERE o.status = 'paid'), 0)
    AS total_revenue
FROM courses c
LEFT JOIN orders o ON o.course_id = c.id
GROUP BY c.track
HAVING COUNT(o.id) > 0
ORDER BY total_revenue DESC;`,
          },
          takeaway: 'Notice the golden rule: filter & aggregate inside PostgreSQL (close to disk & indexes) — NEVER pull 500,000 rows into Java/Node RAM just to run `.stream().filter()`!',
        },
      },
      {
        id: 'join-visual',
        heading: 'Visual Join Guide',
        paragraphs: [
          'Remember: in SQL, `FROM` and `JOIN` execute FIRST (even before `SELECT`!), which is why you cannot reference a `SELECT` alias inside a `WHERE` clause.',
        ],
        diagram: 'joins',
        callout: {
          kind: 'tip',
          title: 'The #1 Interview Join Trick: Anti-Join',
          body: 'To find "students with ZERO enrollments", use `LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.id IS NULL` (or `WHERE NOT EXISTS (...)`). Be cautious with `NOT IN (subquery)` — if ANY row in the subquery is NULL, `NOT IN` silently returns 0 rows!',
        },
      },
      {
        id: 'try-sql-inline',
        heading: 'Practice Now: Open the Full PostgreSQL Lab',
        paragraphs: ['Run a quick query right here — or jump to the full **Playgrounds → SQL Lab** tab for all 13 guided challenges!'],
        sandbox: 'sql',
      },
    ],
    quiz: [
      {
        id: 'm9-q1',
        question: 'Which clause filters aggregated groups AFTER `GROUP BY` has run?',
        options: ['WHERE', 'HAVING', 'DISTINCT', 'LIMIT'],
        correctIndex: 1,
        explanation: '`WHERE` filters individual rows before grouping; `HAVING` filters groups after `GROUP BY` and aggregates (`COUNT`, `SUM`, `AVG`) are calculated.',
      },
      {
        id: 'm9-q2',
        question: 'What happens if you run `SELECT name FROM students WHERE id NOT IN (1, 2, NULL);`?',
        options: [
          'Returns every student except 1 and 2',
          'Returns ZERO rows because SQL three-valued logic evaluates `x != NULL` as UNKNOWN!',
          'Throws a syntax error',
          'Only excludes NULL',
        ],
        correctIndex: 1,
        explanation: 'In SQL, `x != NULL` is UNKNOWN, not TRUE! Always prefer `NOT EXISTS` or `LEFT JOIN ... WHERE key IS NULL` over `NOT IN` on nullable columns.',
      },
    ],
  },
  {
    id: 'm10-pg-pro-sql',
    number: '10',
    track: 'postgres',
    level: 'Pro',
    duration: '45 min',
    xp: 100,
    title: 'Pro SQL: CTEs, Windows, MVCC & PG 17/18',
    subtitle: 'Write analytics queries in 12 lines of SQL that would take 120 lines of app code.',
    summary:
      'Level up to senior PostgreSQL mastery: CTEs & recursive trees, Window Functions (`RANK`, `DENSE_RANK`, `LAG`, running totals), modern Postgres 17/18 features (`JSON_TABLE`, `MERGE ... RETURNING`, `OLD/NEW`), and ACID + MVCC concurrency.',
    objectives: [
      'Use Window Functions to compute rankings, running totals, and deltas without collapsing rows',
      'Leverage atomic `ON CONFLICT`, PG 17 `MERGE ... RETURNING`, and PG 17 `JSON_TABLE()`',
      'Understand PostgreSQL MVCC (readers never block writers) and `SELECT ... FOR UPDATE`',
    ],
    sections: [
      {
        id: 'window-functions',
        heading: 'Window Functions: The SQL Superpower',
        paragraphs: [
          '`GROUP BY` collapses 20 rows into 4 summary rows. **Window functions** (`OVER (PARTITION BY ... ORDER BY ...)`) compute group rankings, rolling averages, or previous-row deltas while **keeping every individual row intact!**',
        ],
        code: {
          lang: 'sql',
          filename: 'window_analytics.sql',
          code: `WITH ranked AS (
  SELECT
    c.title,
    s.full_name,
    e.score,
    DENSE_RANK() OVER (PARTITION BY e.course_id ORDER BY e.score DESC) AS rnk,
    ROUND(e.score - AVG(e.score) OVER (PARTITION BY e.course_id), 1) AS vs_course_avg
  FROM enrollments e
  JOIN courses c ON c.id = e.course_id
  JOIN students s ON s.id = e.student_id
  WHERE e.score IS NOT NULL
)
SELECT * FROM ranked WHERE rnk <= 2 ORDER BY title, rnk;`,
          caption: 'ROW_NUMBER() = 1,2,3,4 · RANK() = 1,1,3,4 (gaps) · DENSE_RANK() = 1,1,2,3 (no gaps).',
        },
      },
      {
        id: 'pg-17-18',
        heading: 'Modern PostgreSQL 17 & 18 Power Features',
        paragraphs: [
          'Recent PostgreSQL releases closed major ergonomics gaps with Oracle/SQL Server while staying 100% open source:',
        ],
        code: {
          lang: 'sql',
          filename: 'postgres_17_18.sql',
          code: `-- 1) PG 17: JSON_TABLE() projects nested JSONB directly into SQL rows!
SELECT c.title, jt.tag_name
FROM courses c,
     JSON_TABLE(c.metadata, '$.tags[*]'
       COLUMNS (tag_name TEXT PATH '$')
     ) AS jt;

-- 2) PG 17: MERGE ... RETURNING merge_action() (tells you INSERT vs UPDATE!)
MERGE INTO enrollments e
USING (VALUES (8, 1, 50)) AS src(student_id, course_id, pct)
ON e.student_id = src.student_id AND e.course_id = src.course_id
WHEN MATCHED THEN UPDATE SET progress_pct = src.pct
WHEN NOT MATCHED THEN INSERT (student_id, course_id, progress_pct)
  VALUES (src.student_id, src.course_id, src.pct)
RETURNING merge_action(), e.id, e.progress_pct;

-- 3) PG 18: RETURNING OLD.* and NEW.* for instant zero-trigger audit trails!
UPDATE orders
SET status = 'refunded'
WHERE id = 14
RETURNING OLD.status AS prev_status, NEW.status AS next_status;`,
        },
      },
      {
        id: 'mvcc-diagram',
        heading: 'MVCC & Transactions: Why Postgres Scales Under Concurrency',
        paragraphs: [
          'Instead of overwriting a row in place and blocking readers with locks, PostgreSQL writes a brand-new row version (tuple) tagged with transaction IDs (`xmin`, `xmax`). Readers see a consistent snapshot while writers proceed concurrently!',
        ],
        diagram: 'mvcc',
        callout: {
          kind: 'java-bridge',
          title: 'Lost Update Prevention: `SELECT ... FOR UPDATE`',
          body: 'When decrementing wallet balance or course seats inside a transaction, reading then writing can still race under default `READ COMMITTED`. Wrap it in `BEGIN; SELECT seats FROM cohorts WHERE id = $1 FOR UPDATE; ... COMMIT;` — exact database equivalent of a per-row Java lock!',
        },
      },
    ],
    quiz: [
      {
        id: 'm10-q1',
        question: 'If two students tie with score `98.0`, what ranks does `DENSE_RANK()` assign to scores `[98, 98, 95]`?',
        options: ['1, 2, 3', '1, 1, 3', '1, 1, 2', '2, 2, 1'],
        correctIndex: 2,
        explanation: '`DENSE_RANK()` gives tied rows the same rank and does NOT skip the next rank (`1, 1, 2`). `RANK()` skips (`1, 1, 3`).',
      },
      {
        id: 'm10-q2',
        question: 'What new capability did PostgreSQL 18 add to the `RETURNING` clause on DML statements like `UPDATE`?',
        options: [
          'Returning rows as PDF files',
          'Explicit `OLD` and `NEW` aliases to read both pre-update and post-update values in one query',
          'Disabling foreign keys',
          'Running React components inside SQL',
        ],
        correctIndex: 1,
        explanation: 'PostgreSQL 18 introduced `OLD` and `NEW` aliases in `RETURNING`, making audit logging and state-change detection effortless without extra triggers.',
      },
    ],
  },
  {
    id: 'm11-pg-indexing',
    number: '11',
    track: 'postgres',
    level: 'Pro',
    duration: '35 min',
    xp: 100,
    title: 'Indexing, EXPLAIN ANALYZE & N+1 Fixes',
    subtitle: 'Turn 4-second table scans into 0.4ms surgical index hits.',
    summary:
      'Master B-Tree, GIN, Partial, and Covering (`INCLUDE`) indexes, read `EXPLAIN (ANALYZE, BUFFERS)` like a database reliability engineer, and permanently cure the #1 ORM/backend killer: N+1 queries.',
    objectives: [
      'Choose the right index type: B-Tree (equality/range) vs GIN (JSONB/arrays/full-text)',
      'Design composite indexes respecting the leftmost-prefix rule',
      'Spot Seq Scan bottlenecks and N+1 loops using EXPLAIN (ANALYZE, BUFFERS)',
    ],
    sections: [
      {
        id: 'btree-visual',
        heading: 'How B-Tree Indexes Find 1 Row Among 10 Million in ~4 Hops',
        paragraphs: [
          'Without an index, PostgreSQL performs a Seq Scan (reading every disk page linearly — O(N)). A B-Tree index keeps keys sorted in a balanced tree so lookups take O(log N) — usually just 3 to 4 page hops even on tens of millions of rows!',
        ],
        diagram: 'btree',
      },
      {
        id: 'index-recipes',
        heading: 'Production PostgreSQL Index Recipes',
        code: {
          lang: 'sql',
          filename: 'indexes.sql',
          code: `-- 1) Foreign key index! (Postgres does NOT auto-index FKs!)
CREATE INDEX idx_enrollments_course ON enrollments(course_id);

-- 2) Composite index (equality column FIRST, range/sort column SECOND)
CREATE INDEX idx_orders_status_created ON orders(status, created_at DESC);

-- 3) Partial index — tiny, blazing fast (indexes ONLY pending orders!)
CREATE INDEX idx_orders_pending ON orders(created_at)
WHERE status = 'pending';

-- 4) Covering index (enables Index-Only Scan without touching heap table!)
CREATE INDEX idx_students_email_cover ON students(email)
INCLUDE (full_name, experience_level);

-- 5) GIN index for JSONB containment (@>) queries!
CREATE INDEX idx_courses_metadata_gin ON courses USING GIN (metadata);`,
        },
        callout: {
          kind: 'under-hood',
          title: 'Beware: Indexes Speed Up Reads, Slow Down Writes',
          body: 'Every `INSERT`, `UPDATE`, and `DELETE` must update EVERY index on that table. Never blindly index every column — verify with `EXPLAIN (ANALYZE, BUFFERS)`! Also remember: wrapping a column in a function like `WHERE LOWER(email) = ...` bypasses a plain B-Tree index unless you create an expression index on `LOWER(email)`.',
        },
      },
      {
        id: 'n-plus-one',
        heading: 'Killing the N+1 Query Problem',
        paragraphs: [
          'Whether in Java Hibernate (lazy-loading `@OneToMany` in a loop) or Node.js (`for (const s of students) await pool.query(...)`), N+1 turns 1 query into 1,001 network round trips. Always batch with a `JOIN` or `WHERE student_id = ANY($1::bigint[])`!',
        ],
      },
    ],
    quiz: [
      {
        id: 'm11-q1',
        question: 'Which index type should you create in PostgreSQL to accelerate JSONB containment queries like `metadata @> \'{"javaBridge": true}\'`?',
        options: ['Hash', 'GIN (Generalized Inverted Index)', 'Unique B-Tree', 'No index supports JSONB'],
        correctIndex: 1,
        explanation: 'GIN indexes break composite values (JSONB keys/values, arrays, full-text tsvectors) into searchable inverted entries for blazing-fast `@>` containment checks.',
      },
      {
        id: 'm11-q2',
        question: 'You created a composite index on `(status, created_at)`. Which query uses it LEAST efficiently?',
        options: [
          "WHERE status = 'paid' AND created_at > '2026-01-01'",
          "WHERE status = 'paid'",
          "WHERE created_at > '2026-01-01' (without filtering on status)",
          'ORDER BY status, created_at',
        ],
        correctIndex: 2,
        explanation: 'Because B-Tree composite indexes follow the leftmost-prefix rule, filtering only on the second column (`created_at`) cannot seek cleanly from the root on `status`.',
      },
    ],
  },
];
