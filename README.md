# StackBridge — React 19, TypeScript & PostgreSQL Mastery (for Java Developers)

> **Beginner -> Pro interactive study guide, zero-setup browser sandboxes (including real PostgreSQL WASM), Core Java Rosetta Stone, instructor session plans, and a complete runnable full-stack sandbox.**

### Live Interactive Study Guide
**[Open StackBridge Study Guide →](https://sandy-262.github.io/react-ts-postgres-mastery/)**

*(No installation required — run real PostgreSQL queries, trigger React 19 re-renders, step through the JS Event Loop, and test yourself with mastery quizzes directly in your browser!)*

---

## What's Inside This Repository

| Folder | Purpose |
| --- | --- |
| `site/` | Interactive aesthetic HTML study guide built with React 19 + TypeScript + Vite (deployed automatically to GitHub Pages) |
| `sandbox/database/` | Dockerized **PostgreSQL 17** (`docker-compose.yml`), `01_schema.sql`, `02_seed.sql`, `03_exercises.sql`, and `04_solutions.sql` |
| `sandbox/backend/` | Clean **Express + TypeScript + `pg.Pool` + Zod** API demonstrating `$1/$2` parameterized queries and atomic transactions |
| `sandbox/frontend/` | Standalone **React 19 + TypeScript + Vite** frontend with `AbortController` cleanup and mock fallback mode |
| `sandbox/java-bridges/` | Side-by-side Core Java reference classes (`FetchResult.java`, `EnrollmentRepoBridge.java`, `StreamsVsSql.java`) |
| `study-guide/` | Markdown companion index |

---

## Highlights for Learners & Instructors

- **13 Structured Modules (Beginner → Pro)** across TypeScript, React 19, PostgreSQL 17/18, and Full-Stack Architecture
- **Core Java Bridge** callouts + side-by-side code comparisons (`sealed interface` ↔ Discriminated Unions, `CompletableFuture` ↔ `Promise`, `Streams` ↔ SQL, `HikariCP` ↔ `pg.Pool`, `PreparedStatement` ↔ `$1/$2`)
- **Live Browser PostgreSQL Lab (PGlite WASM)** pre-seeded with the **AcademyFlow** schema + **13 guided SQL challenges**
- **4 Additional Interactive Labs:** React 19 Batching/Immutability/Race/Optimistic UI Visualizer, JS Event Loop Stepper, Discriminated Union Explorer, and Props Card Builder
- **Award-Winning Teacher Toolkit:** 6-Week / 12-Session Workshop Plan with timing, analogies, common student questions, homework, and 16 interview Q&As
- **Print-Friendly Cheat Sheets** (save cleanly as PDF)

---

## Run the Full-Stack Sandbox Locally

```bash
# 1. Start PostgreSQL 17 with AcademyFlow schema & seed data
cd sandbox/database
docker compose up -d

# 2. Start Express + TypeScript + pg API (http://localhost:4000)
cd ../backend
cp .env.example .env
npm install
npm run dev

# 3. Start React 19 + Vite UI (http://localhost:5173)
cd ../frontend
npm install
npm run dev
```

*(Note: To edit or run the interactive study guide site locally, run `cd site && npm install && npm run dev`.)*
