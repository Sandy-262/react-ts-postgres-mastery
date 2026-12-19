-- AcademyFlow Schema (PostgreSQL 17+)
-- Modern idioms: GENERATED ALWAYS AS IDENTITY, NUMERIC for money, TIMESTAMPTZ, JSONB + GIN

CREATE TABLE IF NOT EXISTS students (
  id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name        TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email            TEXT NOT NULL UNIQUE,
  experience_level TEXT NOT NULL CHECK (experience_level IN ('Beginner', 'Java Dev', 'Intermediate', 'Senior')),
  country          TEXT NOT NULL,
  joined_at        DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS courses (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug           TEXT NOT NULL UNIQUE,
  title          TEXT NOT NULL,
  track          TEXT NOT NULL CHECK (track IN ('TypeScript', 'React', 'PostgreSQL', 'Full-Stack')),
  difficulty     TEXT NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Pro')),
  price          NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  duration_hours INT NOT NULL CHECK (duration_hours > 0),
  metadata       JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS enrollments (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id   BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id    BIGINT NOT NULL REFERENCES courses(id)  ON DELETE RESTRICT,
  progress_pct INT NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  status       TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  score        NUMERIC(5, 2) CHECK (score IS NULL OR score BETWEEN 0 AND 100),
  enrolled_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, course_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  course_id  BIGINT NOT NULL REFERENCES courses(id)  ON DELETE RESTRICT,
  amount     NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  status     TEXT NOT NULL CHECK (status IN ('paid', 'refunded', 'pending')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_log (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id   BIGINT NOT NULL,
  action      TEXT NOT NULL,
  details     JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Production-grade Indexes (FKs are NOT auto-indexed in PostgreSQL!)
CREATE INDEX IF NOT EXISTS idx_enrollments_course     ON enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_orders_status_created  ON orders(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_pending         ON orders(created_at) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_courses_metadata_gin   ON courses USING GIN (metadata);
