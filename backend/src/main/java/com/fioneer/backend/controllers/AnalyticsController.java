package com.fioneer.backend.controllers;

import com.fioneer.backend.dto.AveragePremiumDTO;
import com.fioneer.backend.dto.DailyPropositionCountDTO;
import com.fioneer.backend.services.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics", description = "API for proposition analytics and statistics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/average-premium-by-status")
    @Operation(summary = "Get average premium by status", description = "Returns the average premium amount grouped by proposition status")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved average premium statistics")
    public List<AveragePremiumDTO> getAveragePremiumByStatus() {
        return analyticsService.getAveragePremiumByStatus();
    }

    @GetMapping("/daily-created-propositions")
    @Operation(summary = "Get daily proposition counts", description = "Returns the number of propositions created per day")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved daily creation statistics")
    public List<DailyPropositionCountDTO> getDailyCreatedPropositions() {
        return analyticsService.getDailyCreatedCount();
    }
}

