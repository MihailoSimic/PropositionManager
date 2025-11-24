package com.fioneer.backend.controllers;

import com.fioneer.backend.dto.AveragePremiumDTO;
import com.fioneer.backend.dto.DailyPropositionCountDTO;
import com.fioneer.backend.services.AnalyticsService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/average-premium-by-status")
    public List<AveragePremiumDTO> getAveragePremiumByStatus() {
        return analyticsService.getAveragePremiumByStatus();
    }

    @GetMapping("/daily-created-propositions")
    public List<DailyPropositionCountDTO> getDailyCreatedPropositions() {
        return analyticsService.getDailyCreatedCount();
    }
}

