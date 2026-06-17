package com.ilcde.firstproject;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class LeaderboardService {
    private final CopyOnWriteArrayList<LeaderboardEntry> entries = new CopyOnWriteArrayList<>();
    private final int maxRows;

    public LeaderboardService(@Value("${app.leaderboard.max-rows:50}") int maxRows) {
        this.maxRows = Math.max(1, Math.min(maxRows, 500));
    }

    public List<LeaderboardEntry> list() {
        return sorted(entries).stream().limit(maxRows).toList();
    }

    public LeaderboardEntry add(Map<String, Object> body) {
        LeaderboardEntry entry = sanitize(body);
        entries.add(entry);

        List<LeaderboardEntry> trimmed = sorted(entries).stream().limit(maxRows).toList();
        entries.clear();
        entries.addAll(trimmed);
        return entry;
    }

    public void clear() {
        entries.clear();
    }

    private LeaderboardEntry sanitize(Map<String, Object> body) {
        if (body == null) {
            throw new IllegalArgumentException("INVALID_SCORE");
        }

        int correct = clampInteger(body.get("correct"), 0, 500);
        int total = clampInteger(body.get("total"), 1, 500);
        if (correct > total) {
            throw new IllegalArgumentException("INVALID_SCORE");
        }

        return new LeaderboardEntry(
                cleanString(body.get("id"), 80, "rank-" + UUID.randomUUID()),
                cleanString(body.get("subjectId"), 40, "csdl"),
                cleanString(body.get("subjectTitle"), 80, "Cơ sở dữ liệu"),
                cleanString(body.get("name"), 32, "Bạn"),
                validDate(body.get("date")),
                correct,
                total,
                Math.round((correct * 100f) / total),
                toBoolean(body.get("timeout")),
                toBoolean(body.get("infinite")),
                clampInteger(body.get("elapsedSeconds"), 1, 86400)
        );
    }

    private List<LeaderboardEntry> sorted(List<LeaderboardEntry> source) {
        List<LeaderboardEntry> copy = new ArrayList<>(source);
        copy.sort(Comparator
                .comparingInt(LeaderboardEntry::percent).reversed()
                .thenComparing(Comparator.comparingInt(LeaderboardEntry::correct).reversed())
                .thenComparing(Comparator.comparingInt(LeaderboardEntry::total).reversed())
                .thenComparingInt(LeaderboardEntry::elapsedSeconds));
        return copy;
    }

    private String cleanString(Object value, int maxLength, String fallback) {
        String text = value == null ? "" : String.valueOf(value);
        text = text.trim().replaceAll("\\s+", " ").replace("<", "").replace(">", "");
        if (text.isBlank()) {
            return fallback;
        }
        return text.length() > maxLength ? text.substring(0, maxLength) : text;
    }

    private String validDate(Object value) {
        try {
            return Instant.parse(String.valueOf(value)).toString();
        } catch (RuntimeException ignored) {
            return Instant.now().toString();
        }
    }

    private int clampInteger(Object value, int min, int max) {
        int parsed;
        if (value instanceof Number number) {
            parsed = number.intValue();
        } else {
            try {
                parsed = Integer.parseInt(String.valueOf(value));
            } catch (RuntimeException ignored) {
                parsed = min;
            }
        }
        return Math.max(min, Math.min(max, parsed));
    }

    private boolean toBoolean(Object value) {
        if (value instanceof Boolean bool) {
            return bool;
        }
        return Boolean.parseBoolean(String.valueOf(value));
    }
}
