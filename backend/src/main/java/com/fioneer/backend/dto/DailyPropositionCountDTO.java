package com.fioneer.backend.dto;

import java.time.LocalDate;

public class DailyPropositionCountDTO {
    private LocalDate date;
    private Long count;

    public DailyPropositionCountDTO(LocalDate date, Long count) {
        this.date = date;
        this.count = count;
    }

    public LocalDate getDate() { return date; }
    public Long getCount() { return count; }
}
