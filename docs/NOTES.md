# Interview notes (stage 1)

Request path: browser, nginx, ProjectController, ProjectRepository, PostgreSQL.

- `PortfolioApplication`: starts Spring Boot.
- `Project`: a JPA entity, one Java object per table row.
- `ProjectRepository`: extends JpaRepository, so common queries need no SQL.
- `ProjectController`: serves `GET /api/projects` as JSON. The repository arrives through constructor injection.
- `V1__projects.sql`: a Flyway migration that creates and fills the table once.
- Docker Compose: runs database, backend and frontend together.

Likely question: why Flyway instead of letting Hibernate create tables? Schema changes are versioned and repeatable.

## Stage 2
- `V2__resume.sql`: a new migration. Applied migrations are never edited, so changes get a new version.
- `ResumeController`: uses `JdbcClient` with plain SQL and maps rows to Java records.
- Why both JPA and JdbcClient? JPA avoids boilerplate; JdbcClient shows exactly which SQL runs.
- The skill filter runs in React, so it needs no new request.

## Stage 3
- Search: PostgreSQL turns text into a `tsvector`, matches it with a `tsquery` and orders by `ts_rank`. The input is cleaned and passed as a parameter, which prevents SQL injection.
- No search index yet: with four rows it is unnecessary. A GIN index is the next step as data grows.
- GitHub feed: the backend calls GitHub and caches the answer for 10 minutes.
- Ctrl+K and animations: React state and Framer Motion.
