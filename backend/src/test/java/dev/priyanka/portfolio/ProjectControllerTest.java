package dev.priyanka.portfolio;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;

import org.junit.jupiter.api.Test;

class ProjectControllerTest {
    @Test
    void returnsNothingWhenThereAreNoProjects() {
        assertTrue(new ProjectController(mock(ProjectRepository.class)).all().isEmpty());
    }
}
