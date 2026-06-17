package com.ilcde.firstproject;

public record LeaderboardEntry(
        String id,
        String subjectId,
        String subjectTitle,
        String name,
        String date,
        int correct,
        int total,
        int percent,
        boolean timeout,
        boolean infinite,
        int elapsedSeconds
) {
}
