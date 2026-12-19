import type { SqlChallenge } from '../types';

export const ACADEMY_SCHEMA_SQL = `
DROP TABLE IF EXISTS audit_log CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS enrollments CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS students CASCADE;

CREATE TABLE students (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  experience_level TEXT NOT NULL CHECK (experience_level IN ('Beginner', 'Java Dev', 'Intermediate', 'Senior')),
  country TEXT NOT NULL,
  joined_at DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE courses (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  track TEXT NOT NULL CHECK (track IN ('TypeScript', 'React', 'PostgreSQL', 'Full-Stack')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Pro')),
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  duration_hours INT NOT NULL CHECK (duration_hours > 0),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE enrollments (
  id BIGSERIAL PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  progress_pct INT NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  score NUMERIC(5, 2),
  enrolled_at DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (student_id, course_id)
);

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  status TEXT NOT NULL CHECK (status IN ('paid', 'refunded', 'pending')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id BIGINT NOT NULL,
  action TEXT NOT NULL,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO students (full_name, email, experience_level, country, joined_at) VALUES
  ('Ananya Rao',     'ananya@example.com',  'Java Dev',     'India',     '2026-01-10'),
  ('Liam Chen',      'liam@example.com',    'Intermediate', 'Canada',    '2026-01-18'),
  ('Maya Patel',     'maya@example.com',    'Beginner',     'UK',        '2026-02-02'),
  ('Carlos Mendez',  'carlos@example.com',  'Java Dev',     'Spain',     '2026-02-14'),
  ('Sora Takahashi', 'sora@example.com',    'Senior',       'Japan',     '2026-03-01'),
  ('Noah Williams',  'noah@example.com',    'Java Dev',     'USA',       '2026-03-11'),
  ('Zara Ahmed',     'zara@example.com',    'Intermediate', 'UAE',       '2026-03-22'),
  ('Vikram Nair',    'vikram@example.com',  'Beginner',     'India',     '2026-04-03');

INSERT INTO courses (slug, title, track, difficulty, price, duration_hours, metadata) VALUES
  ('ts-foundations',   'TypeScript for Java Developers',   'TypeScript', 'Beginner',     49.00,  8, '{"tags":["types","generics"],"rating":4.9,"javaBridge":true}'),
  ('ts-type-gym',      'Advanced Unions & Type Gymnastics','TypeScript', 'Pro',          89.00, 14, '{"tags":["unions","infer"],"rating":4.8,"javaBridge":true}'),
  ('react-core',       'React 19 Components & Hooks',      'React',      'Beginner',     59.00, 12, '{"tags":["hooks","jsx"],"rating":4.9,"javaBridge":false}'),
  ('react-pro',        'Pro React Patterns & Performance', 'React',      'Pro',          99.00, 16, '{"tags":["optimistic","suspense"],"rating":4.7,"javaBridge":true}'),
  ('pg-modeling',      'PostgreSQL Schema & Indexing',     'PostgreSQL', 'Intermediate', 69.00, 10, '{"tags":["erd","btree","gin"],"rating":4.9,"javaBridge":true}'),
  ('pg-tuning',        'Window Functions & EXPLAIN Pro',   'PostgreSQL', 'Pro',          95.00, 12, '{"tags":["cte","mvcc","explain"],"rating":4.95,"javaBridge":true}'),
  ('fullstack-bridge', 'End-to-End React + TS + Postgres', 'Full-Stack', 'Intermediate', 119.00,20, '{"tags":["api","zod","pool"],"rating":4.85,"javaBridge":true}');

INSERT INTO enrollments (student_id, course_id, progress_pct, status, score, enrolled_at) VALUES
  (1, 1, 100, 'completed', 96.5, '2026-01-12'),
  (1, 3,  85, 'active',    88.0, '2026-02-01'),
  (1, 5, 100, 'completed', 94.0, '2026-02-15'),
  (2, 1, 100, 'completed', 82.0, '2026-01-20'),
  (2, 2,  45, 'active',    76.5, '2026-03-04'),
  (3, 3,  60, 'active',    91.0, '2026-02-06'),
  (4, 1, 100, 'completed', 98.0, '2026-02-18'),
  (4, 5, 100, 'completed', 92.5, '2026-03-02'),
  (4, 6,  70, 'active',    89.0, '2026-03-20'),
  (5, 2, 100, 'completed', 99.0, '2026-03-03'),
  (5, 4, 100, 'completed', 95.0, '2026-03-18'),
  (5, 6, 100, 'completed', 97.0, '2026-04-01'),
  (5, 7,  80, 'active',    93.0, '2026-04-12'),
  (6, 1,  40, 'paused',    74.0, '2026-03-14'),
  (6, 5,  55, 'active',    85.0, '2026-03-25'),
  (7, 3, 100, 'completed', 90.0, '2026-03-24'),
  (7, 7,  35, 'active',    84.0, '2026-04-10');

INSERT INTO orders (student_id, course_id, amount, status, created_at) VALUES
  (1, 1,  49.00, 'paid',     '2026-01-12 09:15:00+00'),
  (1, 3,  59.00, 'paid',     '2026-02-01 11:30:00+00'),
  (1, 5,  69.00, 'paid',     '2026-02-15 14:20:00+00'),
  (2, 1,  49.00, 'paid',     '2026-01-20 08:45:00+00'),
  (2, 2,  89.00, 'paid',     '2026-03-04 16:05:00+00'),
  (3, 3,  59.00, 'paid',     '2026-02-06 10:12:00+00'),
  (4, 1,  49.00, 'paid',     '2026-02-18 13:00:00+00'),
  (4, 5,  69.00, 'paid',     '2026-03-02 17:45:00+00'),
  (4, 6,  95.00, 'paid',     '2026-03-20 12:10:00+00'),
  (5, 2,  89.00, 'paid',     '2026-03-03 07:30:00+00'),
  (5, 4,  99.00, 'paid',     '2026-03-18 09:50:00+00'),
  (5, 6,  95.00, 'paid',     '2026-04-01 15:15:00+00'),
  (5, 7, 119.00, 'paid',     '2026-04-12 18:00:00+00'),
  (6, 1,  49.00, 'refunded', '2026-03-14 08:00:00+00'),
  (6, 5,  69.00, 'paid',     '2026-03-25 11:20:00+00'),
  (7, 3,  59.00, 'paid',     '2026-03-24 14:40:00+00'),
  (7, 7, 119.00, 'pending',  '2026-04-10 10:05:00+00');

INSERT INTO audit_log (entity_type, entity_id, action, details) VALUES
  ('order', 14, 'REFUND_ISSUED', '{"reason":"switched cohort","amount":49.00}'),
  ('student', 5, 'BADGE_EARNED', '{"badge":"Full-Stack Trailblazer"}');
`;

export const SCHEMA_TABLES = [
  { name: 'students', columns: ['id BIGINT PK', 'full_name TEXT', 'email TEXT UQ', 'experience_level TEXT', 'country TEXT', 'joined_at DATE'] },
  { name: 'courses', columns: ['id BIGINT PK', 'slug TEXT UQ', 'title TEXT', 'track TEXT', 'difficulty TEXT', 'price NUMERIC(10,2)', 'duration_hours INT', 'metadata JSONB'] },
  { name: 'enrollments', columns: ['id BIGINT PK', 'student_id FK', 'course_id FK', 'progress_pct INT', 'status TEXT', 'score NUMERIC(5,2)', 'enrolled_at DATE'] },
  { name: 'orders', columns: ['id BIGINT PK', 'student_id FK', 'course_id FK', 'amount NUMERIC(10,2)', 'status TEXT', 'created_at TIMESTAMPTZ'] },
  { name: 'audit_log', columns: ['id BIGINT PK', 'entity_type TEXT', 'entity_id BIGINT', 'action TEXT', 'details JSONB', 'created_at TIMESTAMPTZ'] },
];

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'sql-1',
    level: 'Beginner',
    category: 'SELECT & WHERE',
    title: 'Find All Java Developers',
    prompt: 'List full_name, email, and country of students whose experience_level is "Java Dev", ordered alphabetically by full_name.',
    javaHint: 'students.stream().filter(s -> s.level().equals("Java Dev")).sorted(comparing(Student::fullName))',
    hint: 'Use WHERE experience_level = \'Java Dev\' and ORDER BY full_name ASC.',
    solution: `SELECT full_name, email, country
FROM students
WHERE experience_level = 'Java Dev'
ORDER BY full_name ASC;`,
    expectedColumns: ['full_name', 'email', 'country'],
    minRows: 3,
  },
  {
    id: 'sql-2',
    level: 'Beginner',
    category: 'ILIKE & Sorting',
    title: 'Top Affordable Pro Courses',
    prompt: 'Show title, track, and price of all courses costing $100 or less, sorted by highest price first.',
    javaHint: 'courses.stream().filter(c -> c.price().compareTo(new BigDecimal("100")) <= 0).sorted(...)',
    hint: 'Filter with WHERE price <= 100 and sort with ORDER BY price DESC.',
    solution: `SELECT title, track, price
FROM courses
WHERE price <= 100
ORDER BY price DESC;`,
    expectedColumns: ['title', 'track', 'price'],
    minRows: 5,
  },
  {
    id: 'sql-3',
    level: 'Beginner',
    category: 'INNER JOIN',
    title: 'Student Course Roster',
    prompt: 'Return each enrolled student’s full_name, the course title, progress_pct, and enrollment status.',
    javaHint: 'Instead of nested Java loops calling map.get(id), let Postgres join tables using foreign keys.',
    hint: 'Join enrollments e to students s ON s.id = e.student_id and to courses c ON c.id = e.course_id.',
    solution: `SELECT s.full_name, c.title, e.progress_pct, e.status
FROM enrollments e
INNER JOIN students s ON s.id = e.student_id
INNER JOIN courses c ON c.id = e.course_id
ORDER BY s.full_name, c.title;`,
    minRows: 10,
  },
  {
    id: 'sql-4',
    level: 'Beginner',
    category: 'LEFT JOIN (Anti-Join)',
    title: 'Students With Zero Enrollments',
    prompt: 'Find every student who has NOT enrolled in any course yet. (Classic anti-join pattern!)',
    javaHint: 'Like students.stream().filter(s -> !enrolledIds.contains(s.id))',
    hint: 'LEFT JOIN enrollments e ON e.student_id = s.id and check WHERE e.id IS NULL.',
    solution: `SELECT s.id, s.full_name, s.email, s.country
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.id IS NULL;`,
    minRows: 1,
  },
  {
    id: 'sql-5',
    level: 'Intermediate',
    category: 'GROUP BY & FILTER',
    title: 'Revenue & Paid Orders per Track',
    prompt: 'For each course track, compute paid_orders count and total_revenue (only counting status = \'paid\').',
    javaHint: 'Collectors.groupingBy(Order::track, Collectors.summingDouble(...)) — Postgres does this with FILTER (WHERE ...)!',
    hint: 'Join orders o to courses c, group by c.track, and use COUNT(*) FILTER (WHERE o.status = \'paid\').',
    solution: `SELECT
  c.track,
  COUNT(*) FILTER (WHERE o.status = 'paid') AS paid_orders,
  COALESCE(SUM(o.amount) FILTER (WHERE o.status = 'paid'), 0) AS total_revenue
FROM courses c
LEFT JOIN orders o ON o.course_id = c.id
GROUP BY c.track
ORDER BY total_revenue DESC;`,
    minRows: 4,
  },
  {
    id: 'sql-6',
    level: 'Intermediate',
    category: 'HAVING',
    title: 'Power Learners (3+ Courses)',
    prompt: 'Find students enrolled in 3 or more courses, showing full_name, course_count, and rounded avg_score.',
    javaHint: 'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER Collectors.groupingBy().',
    hint: 'Use GROUP BY s.id, s.full_name and HAVING COUNT(*) >= 3.',
    solution: `SELECT
  s.full_name,
  COUNT(*) AS course_count,
  ROUND(AVG(e.score), 1) AS avg_score
FROM students s
JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.full_name
HAVING COUNT(*) >= 3
ORDER BY avg_score DESC;`,
    minRows: 3,
  },
  {
    id: 'sql-7',
    level: 'Intermediate',
    category: 'JSONB Querying',
    title: 'Query Semi-Structured JSONB Tags',
    prompt: 'Find all courses whose metadata JSONB contains the tag "javaBridge": true and extract their numeric rating.',
    javaHint: 'Unlike parsing a JSON String with Jackson in Java, Postgres indexes and queries JSONB natively!',
    hint: 'Use metadata @> \'{"javaBridge": true}\' or (metadata->>\'javaBridge\')::boolean = true.',
    solution: `SELECT
  title,
  (metadata->>'rating')::numeric AS rating,
  metadata->'tags' AS tags
FROM courses
WHERE metadata @> '{"javaBridge": true}'
ORDER BY rating DESC;`,
    minRows: 5,
  },
  {
    id: 'sql-8',
    level: 'Intermediate',
    category: 'CTE (WITH)',
    title: 'Above-Average Priced Courses',
    prompt: 'Use a CTE named pricing_stats to compute the average course price, then list courses priced above average with their delta.',
    javaHint: 'A CTE is like a clean local variable `final var stats = ...;` inside a Java method.',
    hint: 'Define WITH pricing_stats AS (SELECT AVG(price) AS avg_price FROM courses) and CROSS JOIN it.',
    solution: `WITH pricing_stats AS (
  SELECT ROUND(AVG(price), 2) AS avg_price
  FROM courses
)
SELECT
  c.title,
  c.price,
  ps.avg_price,
  ROUND(c.price - ps.avg_price, 2) AS diff_from_avg
FROM courses c
CROSS JOIN pricing_stats ps
WHERE c.price > ps.avg_price
ORDER BY diff_from_avg DESC;`,
    minRows: 3,
  },
  {
    id: 'sql-9',
    level: 'Pro',
    category: 'Window Functions',
    title: 'Top Scorer per Course (RANK)',
    prompt: 'Rank students inside each course by score descending using DENSE_RANK(), and return the top performer(s) per course.',
    javaHint: 'Window functions keep every row (unlike GROUP BY collapsing rows!) — like attaching a stream summary to each element.',
    hint: 'Wrap DENSE_RANK() OVER (PARTITION BY e.course_id ORDER BY e.score DESC) in a CTE and filter WHERE rnk = 1.',
    solution: `WITH ranked AS (
  SELECT
    c.title AS course,
    s.full_name,
    e.score,
    DENSE_RANK() OVER (PARTITION BY e.course_id ORDER BY e.score DESC) AS rnk
  FROM enrollments e
  JOIN courses c ON c.id = e.course_id
  JOIN students s ON s.id = e.student_id
  WHERE e.score IS NOT NULL
)
SELECT course, full_name, score
FROM ranked
WHERE rnk = 1
ORDER BY course;`,
    minRows: 5,
  },
  {
    id: 'sql-10',
    level: 'Pro',
    category: 'Running Total (OVER)',
    title: 'Cumulative Revenue Over Time',
    prompt: 'Calculate a daily running total of paid order revenue sorted chronologically.',
    javaHint: 'Think of a stateful accumulator across ordered rows — done declaratively in one pass by Postgres!',
    hint: 'Aggregate daily revenue in a CTE, then apply SUM(daily_total) OVER (ORDER BY order_day).',
    solution: `WITH daily AS (
  SELECT
    created_at::date AS order_day,
    SUM(amount) AS daily_total
  FROM orders
  WHERE status = 'paid'
  GROUP BY created_at::date
)
SELECT
  order_day,
  daily_total,
  SUM(daily_total) OVER (ORDER BY order_day) AS cumulative_revenue
FROM daily
ORDER BY order_day;`,
    minRows: 8,
  },
  {
    id: 'sql-11',
    level: 'Pro',
    category: 'LAG() Analytics',
    title: 'Compare Each Paid Order to Previous',
    prompt: 'For every paid order, display created_at, amount, the previous paid order amount (prev_amount), and the difference.',
    javaHint: 'No manual index `i - 1` or `ListIterator` juggling — LAG() peeks at the prior row cleanly.',
    hint: 'Use LAG(amount) OVER (ORDER BY created_at, id).',
    solution: `SELECT
  id,
  created_at::date AS order_date,
  amount,
  LAG(amount) OVER (ORDER BY created_at, id) AS prev_amount,
  amount - LAG(amount) OVER (ORDER BY created_at, id) AS delta
FROM orders
WHERE status = 'paid'
ORDER BY created_at, id;`,
    minRows: 10,
  },
  {
    id: 'sql-12',
    level: 'Pro',
    category: 'UPSERT & RETURNING',
    title: 'Atomic Insert or Update Enrollment',
    prompt: 'Insert or update Vikram (id=8) in TypeScript Foundations (id=1) with progress 25% using ON CONFLICT ... DO UPDATE ... RETURNING.',
    javaHint: 'Eliminates the classic SELECT-then-INSERT race condition in Java services — 100% atomic in Postgres!',
    hint: 'Use ON CONFLICT (student_id, course_id) DO UPDATE SET progress_pct = EXCLUDED.progress_pct RETURNING *;',
    solution: `INSERT INTO enrollments (student_id, course_id, progress_pct, status)
VALUES (8, 1, 25, 'active')
ON CONFLICT (student_id, course_id)
DO UPDATE SET
  progress_pct = EXCLUDED.progress_pct,
  status = EXCLUDED.status
RETURNING *;`,
    minRows: 1,
  },
  {
    id: 'sql-13',
    level: 'Pro',
    category: 'Query Plans',
    title: 'Inspect Execution Plan with EXPLAIN ANALYZE',
    prompt: 'Run EXPLAIN (ANALYZE, BUFFERS) on a JOIN query to inspect how Postgres plans and executes it.',
    javaHint: 'Like profiling a Java hot loop with JFR — never guess performance, always inspect the query plan!',
    hint: 'Prefix any SELECT query with EXPLAIN (ANALYZE, BUFFERS).',
    solution: `EXPLAIN (ANALYZE, BUFFERS)
SELECT s.full_name, c.title, e.score
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
WHERE e.status = 'completed';`,
    minRows: 1,
  },
];
