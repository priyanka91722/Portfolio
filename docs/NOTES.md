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
