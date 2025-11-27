package com.fioneer.backend.controllers;

import com.fioneer.backend.dto.AveragePremiumDTO;
import com.fioneer.backend.dto.DailyPropositionCountDTO;
import com.fioneer.backend.services.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics", description = "Proposition analytics and statistics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private static final Logger log = LoggerFactory.getLogger(AnalyticsController.class);

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/average-premium-by-status")
    @Operation(summary = "Get average premium by status", description = "Returns the average premium amount grouped by proposition status")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved average premium statistics")
    public List<AveragePremiumDTO> getAveragePremiumByStatus(
            @Parameter(description = "Optional status to filter by (e.g. ACTIVE, INACTIVE, DRAFT)", schema = @Schema(type = "string", example = "ACTIVE"))
            @RequestParam(required = false) String status) {
        log.info("GET /api/analytics/average-premium-by-status - retrieving average premium by status (filter={})", status);
        List<AveragePremiumDTO> dtos = analyticsService.getAveragePremiumByStatus(status);
        log.info("GET /api/analytics/average-premium-by-status - returned {} rows", dtos == null ? 0 : dtos.size());
        return dtos;
    }

    @GetMapping("/daily-created-propositions")
    @Operation(summary = "Get daily proposition counts", description = "Returns the number of propositions created per day")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved daily creation statistics")
    public List<DailyPropositionCountDTO> getDailyCreatedPropositions(
            @Parameter(description = "Optional start date (inclusive) in ISO format yyyy-MM-dd", schema = @Schema(type = "string", example = "2025-11-01"))
            @RequestParam(required = false) String startDate,
            @Parameter(description = "Optional end date (inclusive) in ISO format yyyy-MM-dd", schema = @Schema(type = "string", example = "2025-11-27"))
            @RequestParam(required = false) String endDate
    ) {
        log.info("GET /api/analytics/daily-created-propositions - retrieving daily counts (start={}, end={})", startDate, endDate);
        List<DailyPropositionCountDTO> dtos = analyticsService.getDailyCreatedCount(startDate, endDate);
        log.info("GET /api/analytics/daily-created-propositions - returned {} rows", dtos == null ? 0 : dtos.size());
        return dtos;
    }
}

