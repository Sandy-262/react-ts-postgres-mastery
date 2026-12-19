import express from 'express';
import cors from 'cors';
import { pool } from './db.js';
import { CreateEnrollmentSchema } from './schemas.js';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: process.env.ALLOWED_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json());

// Health Check
app.get('/api/health', async (_req, res) => {
  try {
    const result = await pool.query<{ now: string }>('SELECT NOW() AS now');
    res.json({ status: 'ok', databaseTime: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err instanceof Error ? err.message : 'DB unreachable' });
  }
});

// List courses with enrollment counts (single query — ZERO N+1!)
app.get('/api/courses', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT
         c.id,
         c.slug,
         c.title,
         c.track,
         c.difficulty,
         c.price::float AS price,
         c.duration_hours,
         c.metadata,
         COUNT(e.id)::int AS enrolled_count
       FROM courses c
       LEFT JOIN enrollments e ON e.course_id = c.id
       GROUP BY c.id
       ORDER BY c.id ASC`,
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Query failed' });
  }
});

// Atomic Enrollment + Order + Audit Log Transaction (JDBC try-with-resources equivalent!)
app.post('/api/enrollments', async (req, res) => {
  const parsed = CreateEnrollmentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid payload', details: parsed.error.flatten() });
    return;
  }

  const { studentId, courseId } = parsed.data;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Look up course price using parameterized query ($1 — NEVER string concat!)
    const courseRes = await client.query<{ price: string }>(
      'SELECT price FROM courses WHERE id = $1',
      [courseId],
    );
    if (courseRes.rowCount === 0) {
      await client.query('ROLLBACK');
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    const enrollRes = await client.query(
      `INSERT INTO enrollments (student_id, course_id, progress_pct, status)
       VALUES ($1, $2, 0, 'active')
       ON CONFLICT (student_id, course_id) DO NOTHING
       RETURNING id, student_id, course_id, status, enrolled_at`,
      [studentId, courseId],
    );

    if (enrollRes.rowCount === 0) {
      await client.query('ROLLBACK');
      res.status(409).json({ error: 'Student is already enrolled in this course' });
      return;
    }

    const enrollment = enrollRes.rows[0];

    await client.query(
      `INSERT INTO orders (student_id, course_id, amount, status)
       VALUES ($1, $2, $3, 'paid')`,
      [studentId, courseId, courseRes.rows[0].price],
    );

    await client.query(
      `INSERT INTO audit_log (entity_type, entity_id, action, details)
       VALUES ('enrollment', $1, 'ENROLLED', $2::jsonb)`,
      [enrollment.id, JSON.stringify({ studentId, courseId })],
    );

    await client.query('COMMIT');
    res.status(201).json(enrollment);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err instanceof Error ? err.message : 'Transaction failed' });
  } finally {
    client.release(); // ALWAYS release back to pool!
  }
});

app.listen(PORT, () => {
  console.log(`AcademyFlow API listening on http://localhost:${PORT}`);
});
