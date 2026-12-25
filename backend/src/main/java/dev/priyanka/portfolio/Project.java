package dev.priyanka.portfolio;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

/** One row of the "project" table. */
@Entity
public class Project {
    @Id
    private Long id;
    private String title;
    private String summary;
    private String stack;
    private String period;

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getSummary() { return summary; }
    public String getStack() { return stack; }
    public String getPeriod() { return period; }
}
