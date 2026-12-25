package dev.priyanka.portfolio;

import org.springframework.data.jpa.repository.JpaRepository;

/** Spring Data writes the SQL for us. */
public interface ProjectRepository extends JpaRepository<Project, Long> {
}
