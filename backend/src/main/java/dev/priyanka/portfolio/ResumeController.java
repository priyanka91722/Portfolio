package dev.priyanka.portfolio;

import java.util.List;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Experience and skills, read with plain SQL. */
@RestController
public class ResumeController {
    public record Experience(int id, String role, String org, String period, String detail) {}
    public record Skill(int id, String category, String items) {}

    public record Stop(int id, String month, String title, String detail, boolean openSource) {}

    private final JdbcClient db;

    public ResumeController(JdbcClient db) {
        this.db = db;
    }

    @GetMapping("/api/experience")
    public List<Experience> experience() {
        return db.sql("select * from experience order by id").query(Experience.class).list();
    }

    @GetMapping("/api/skills")
    public List<Skill> skills() {
        return db.sql("select * from skill order by id").query(Skill.class).list();
    }

    @GetMapping("/api/journey")
    public List<Stop> journey() {
        return db.sql("select * from journey order by id").query(Stop.class).list();
    }
}
