package com.ilcde.firstproject;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/leaderboard")
public class LeaderboardController {
    private final LeaderboardService leaderboardService;
    private final String adminToken;

    public LeaderboardController(
            LeaderboardService leaderboardService,
            @Value("${app.leaderboard.admin-token:}") String adminToken
    ) {
        this.leaderboardService = leaderboardService;
        this.adminToken = adminToken == null ? "" : adminToken;
    }

    @GetMapping
    public Map<String, Object> list() {
        return Map.of("leaderboard", leaderboardService.list(), "online", true);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> save(@RequestBody Map<String, Object> body) {
        try {
            leaderboardService.add(body);
            return ResponseEntity.ok(Map.of("leaderboard", leaderboardService.list(), "online", true));
        } catch (IllegalArgumentException error) {
            return ResponseEntity.badRequest().body(Map.of("error", "INVALID_SCORE"));
        }
    }

    @DeleteMapping
    public ResponseEntity<Map<String, Object>> clear(
            @RequestHeader(value = "X-Admin-Token", required = false) String requestToken
    ) {
        if (adminToken.isBlank() || !adminToken.equals(requestToken)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "ADMIN_TOKEN_REQUIRED"));
        }

        leaderboardService.clear();
        return ResponseEntity.ok(Map.of("leaderboard", leaderboardService.list(), "online", true));
    }
}
