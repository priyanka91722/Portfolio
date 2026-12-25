package dev.priyanka.portfolio;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Ranked full-text search over projects. */
@RestController
public class SearchController {
    public record Hit(int id, String title, double score, String snippet) {}
    public record Result(List<Hit> hits, double dbMs, String sql) {}

    private static final String SQL = """
        select id, title, ts_rank(doc, query) as score,
               ts_headline('english', summary || ' ' || stack, query, 'StartSel=[,StopSel=]') as snippet
        from (select *, to_tsvector('english', title || ' ' || summary || ' ' || stack) as doc from project) p,
             to_tsquery('english', :q) query
        where doc @@ query
        order by score desc, id""";

    private final JdbcClient db;

    public SearchController(JdbcClient db) {
        this.db = db;
    }

    /** "spring bo" becomes "spring:* & bo:*", so partly typed words match. */
    static String toQuery(String text) {
        return Arrays.stream(text.split("[^A-Za-z0-9]+"))
                .filter(w -> !w.isEmpty())
                .map(w -> w + ":*")
                .collect(Collectors.joining(" & "));
    }

    @GetMapping("/api/search")
    public Result search(@RequestParam(defaultValue = "") String q) {
        String query = toQuery(q.length() > 80 ? q.substring(0, 80) : q);
        if (query.isEmpty()) return new Result(List.of(), 0, SQL);
        long start = System.nanoTime();
        List<Hit> hits = db.sql(SQL).param("q", query).query(Hit.class).list();
        return new Result(hits, (System.nanoTime() - start) / 1_000_000.0, SQL);
    }
}
