import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Core Java Bridge: pg.Pool === HikariCP DataSource!
export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ?? 'postgres://postgres:password123@localhost:5432/academyflow',
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 3_000,
});
