-- Reference Solutions for 03_exercises.sql

-- 1. Java Developers
SELECT full_name, email, country
FROM students
WHERE experience_level = 'Java Dev'
ORDER BY full_name;

-- 2. Anti-Join (Zero enrollments)
SELECT s.id, s.full_name, s.email
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.id IS NULL;

-- 3. Revenue per Track
SELECT
  c.track,
  COUNT(*) FILTER (WHERE o.status = 'paid') AS paid_orders,
  COALESCE(SUM(o.amount) FILTER (WHERE o.status = 'paid'), 0) AS total_revenue
FROM courses c
LEFT JOIN orders o ON o.course_id = c.id
GROUP BY c.track
ORDER BY total_revenue DESC;

-- 4. JSONB Containment
SELECT title, (metadata->>'rating')::numeric AS rating, metadata->'tags' AS tags
FROM courses
WHERE metadata @> '{"javaBridge": true}'
ORDER BY rating DESC;

-- 5. Top Scorer per Course
WITH ranked AS (
  SELECT
    c.title,
    s.full_name,
    e.score,
    DENSE_RANK() OVER (PARTITION BY e.course_id ORDER BY e.score DESC) AS rnk
  FROM enrollments e
  JOIN courses c ON c.id = e.course_id
  JOIN students s ON s.id = e.student_id
  WHERE e.score IS NOT NULL
)
SELECT title, full_name, score
FROM ranked
WHERE rnk = 1
ORDER BY title;

-- 6. Cumulative Daily Revenue
WITH daily AS (
  SELECT created_at::date AS order_day, SUM(amount) AS daily_total
  FROM orders
  WHERE status = 'paid'
  GROUP BY created_at::date
)
SELECT
  order_day,
  daily_total,
  SUM(daily_total) OVER (ORDER BY order_day) AS cumulative_revenue
FROM daily
ORDER BY order_day;

-- 7. PostgreSQL 17 JSON_TABLE()
SELECT c.title, jt.tag
FROM courses c,
     JSON_TABLE(c.metadata, '$.tags[*]' COLUMNS (tag TEXT PATH '$')) AS jt
ORDER BY c.title, jt.tag;

-- 8. PostgreSQL 17 MERGE ... RETURNING merge_action()
MERGE INTO enrollments e
USING (VALUES (8, 1, 35)) AS src(student_id, course_id, pct)
ON e.student_id = src.student_id AND e.course_id = src.course_id
WHEN MATCHED THEN UPDATE SET progress_pct = src.pct
WHEN NOT MATCHED THEN INSERT (student_id, course_id, progress_pct)
  VALUES (src.student_id, src.course_id, src.pct)
RETURNING merge_action(), e.id, e.student_id, e.course_id, e.progress_pct;

-- 9. EXPLAIN ANALYZE
EXPLAIN (ANALYZE, BUFFERS)
SELECT s.full_name, c.title, e.score
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
WHERE e.status = 'completed';
