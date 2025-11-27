package com.fioneer.backend.controllers;

import com.fioneer.backend.models.Plan;
import com.fioneer.backend.services.PlanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@Tag(name = "Plans", description = "Managing insurance plans within propositions")
public class PlanController {

    private final PlanService planService;
    private static final Logger log = LoggerFactory.getLogger(PlanController.class);

    public PlanController(PlanService planService) {
        this.planService = planService;
    }

    @PostMapping("/proposition/{propositionId}")
    @Operation(summary = "Create a new plan", description = "Creates a new insurance plan and associates it with a proposition")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Plan successfully created"),
        @ApiResponse(responseCode = "400", description = "Invalid plan data"),
        @ApiResponse(responseCode = "404", description = "Proposition not found")
    })
    // Create a new plan attached to a proposition (example payload shown)
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "Example payload for creating a plan",
        required = true,
        content = @Content(mediaType = "application/json",
            schema = @Schema(implementation = Plan.class),
            examples = @ExampleObject(value = """
            {
                "name": "Default Plan",
                "basePremium": 10.0
            }
            """)))
    public ResponseEntity<Plan> createPlan(
        @Parameter(description = "ID of the proposition to associate the plan with") @PathVariable Long propositionId,
        @RequestBody Plan plan) {
        Plan createdPlan = planService.createPlan(propositionId, plan);
        return new ResponseEntity<>(createdPlan, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Get all plans", description = "Retrieves all insurance plans across all propositions")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved all plans")
    public ResponseEntity<List<Plan>> getAllPlans() {
        log.info("GET /api/plans - retrieving all plans");
        List<Plan> plans = planService.getAllPlans();
        log.info("GET /api/plans - returned {} plans", plans == null ? 0 : plans.size());
        return new ResponseEntity<>(plans, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get plan by ID", description = "Retrieves a specific insurance plan by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved the plan"),
        @ApiResponse(responseCode = "404", description = "Plan not found")
    })
    public ResponseEntity<Plan> getPlanById(
        @Parameter(description = "ID of the plan to retrieve") @PathVariable Long id) {
        log.info("GET /api/plans/{} - retrieving plan", id);
        Plan plan = planService.getPlanById(id);
        log.info("GET /api/plans/{} - found plan name={}", id, plan.getName());
        return new ResponseEntity<>(plan, HttpStatus.OK);
    }

    @GetMapping("/proposition/{propositionId}")
    @Operation(summary = "Get plans by proposition", description = "Retrieves all insurance plans associated with a specific proposition")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved plans for the proposition"),
        @ApiResponse(responseCode = "404", description = "Proposition not found")
    })
    public ResponseEntity<List<Plan>> getPlansByProposition(
        @Parameter(description = "ID of the proposition to get plans for") @PathVariable Long propositionId) {
        log.info("GET /api/plans/proposition/{} - retrieving plans for proposition", propositionId);
        List<Plan> plans = planService.getPlansByPropositionId(propositionId);
        log.info("GET /api/plans/proposition/{} - returned {} plans", propositionId, plans == null ? 0 : plans.size());
        return new ResponseEntity<>(plans, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a plan", description = "Updates an existing insurance plan with new details")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Plan successfully updated"),
        @ApiResponse(responseCode = "400", description = "Invalid plan data"),
        @ApiResponse(responseCode = "404", description = "Plan not found")
    })
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "Example payload for updating a plan",
        required = true,
        content = @Content(mediaType = "application/json",
            schema = @Schema(implementation = Plan.class),
            examples = @ExampleObject(value = """
            {
                "name": "Basic Plan",
                "basePremium": 34.99
            }
            """)))
    public ResponseEntity<Plan> updatePlan(
        @Parameter(description = "ID of the plan to update") @PathVariable Long id,
        @RequestBody Plan planDetails) {
        Plan updatedPlan = planService.updatePlan(id, planDetails);
        return new ResponseEntity<>(updatedPlan, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a plan", description = "Deletes an insurance plan by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Plan successfully deleted"),
        @ApiResponse(responseCode = "404", description = "Plan not found")
    })
    public ResponseEntity<Void> deletePlan(
        @Parameter(description = "ID of the plan to delete") @PathVariable Long id) {
        planService.deletePlan(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}