-- Seed data matching the browser PGlite SQL Lab

INSERT INTO students (full_name, email, experience_level, country, joined_at) VALUES
  ('Ananya Rao',     'ananya@example.com',  'Java Dev',     'India',  '2026-01-10'),
  ('Liam Chen',      'liam@example.com',    'Intermediate', 'Canada', '2026-01-18'),
  ('Maya Patel',     'maya@example.com',    'Beginner',     'UK',     '2026-02-02'),
  ('Carlos Mendez',  'carlos@example.com',  'Java Dev',     'Spain',  '2026-02-14'),
  ('Sora Takahashi', 'sora@example.com',    'Senior',       'Japan',  '2026-03-01'),
  ('Noah Williams',  'noah@example.com',    'Java Dev',     'USA',    '2026-03-11'),
  ('Zara Ahmed',     'zara@example.com',    'Intermediate', 'UAE',    '2026-03-22'),
  ('Vikram Nair',    'vikram@example.com',  'Beginner',     'India',  '2026-04-03')
ON CONFLICT (email) DO NOTHING;

INSERT INTO courses (slug, title, track, difficulty, price, duration_hours, metadata) VALUES
  ('ts-foundations',   'TypeScript for Java Developers',   'TypeScript', 'Beginner',      49.00,  8, '{"tags":["types","generics"],"rating":4.9,"javaBridge":true}'),
  ('ts-type-gym',      'Advanced Unions & Type Gymnastics','TypeScript', 'Pro',           89.00, 14, '{"tags":["unions","infer"],"rating":4.8,"javaBridge":true}'),
  ('react-core',       'React 19 Components & Hooks',      'React',      'Beginner',      59.00, 12, '{"tags":["hooks","jsx"],"rating":4.9,"javaBridge":false}'),
  ('react-pro',        'Pro React Patterns & Performance', 'React',      'Pro',           99.00, 16, '{"tags":["optimistic","suspense"],"rating":4.7,"javaBridge":true}'),
  ('pg-modeling',      'PostgreSQL Schema & Indexing',     'PostgreSQL', 'Intermediate',  69.00, 10, '{"tags":["erd","btree","gin"],"rating":4.9,"javaBridge":true}'),
  ('pg-tuning',        'Window Functions & EXPLAIN Pro',   'PostgreSQL', 'Pro',           95.00, 12, '{"tags":["cte","mvcc","explain"],"rating":4.95,"javaBridge":true}'),
  ('fullstack-bridge', 'End-to-End React + TS + Postgres', 'Full-Stack', 'Intermediate', 119.00, 20, '{"tags":["api","zod","pool"],"rating":4.85,"javaBridge":true}')
ON CONFLICT (slug) DO NOTHING;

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
  (7, 7,  35, 'active',    84.0, '2026-04-10')
ON CONFLICT (student_id, course_id) DO NOTHING;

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
