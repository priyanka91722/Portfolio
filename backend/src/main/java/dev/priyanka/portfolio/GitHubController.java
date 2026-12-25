package dev.priyanka.portfolio;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

/** Latest public repositories, cached for 10 minutes to respect GitHub's rate limit. */
@RestController
public class GitHubController {
    public record Repo(String name, String html_url, String language, String pushed_at) {}

    private final RestClient http = RestClient.create("https://api.github.com");
    private List<Repo> cache = List.of();
    private Instant expires = Instant.EPOCH;

    @GetMapping("/api/github")
    public synchronized List<Repo> repos() {
        if (Instant.now().isAfter(expires)) {
            try {
                Repo[] found = http.get().uri("/users/priyanka91722/repos?sort=pushed&per_page=4")
                        .header("User-Agent", "portfolio").retrieve().body(Repo[].class);
                if (found != null) cache = List.of(found);
            } catch (RestClientException e) {
                // keep the last good answer
            }
            expires = Instant.now().plus(Duration.ofMinutes(10));
        }
        return cache;
    }
}
