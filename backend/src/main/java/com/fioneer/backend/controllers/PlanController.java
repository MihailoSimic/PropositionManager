package com.fioneer.backend.controllers;

import com.fioneer.backend.models.Plan;
import com.fioneer.backend.services.PlanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@Tag(name = "Plans", description = "API for managing insurance plans within propositions")
public class PlanController {

    private final PlanService planService;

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
        List<Plan> plans = planService.getAllPlans();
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
        Plan plan = planService.getPlanById(id);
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
        List<Plan> plans = planService.getPlansByPropositionId(propositionId);
        return new ResponseEntity<>(plans, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a plan", description = "Updates an existing insurance plan with new details")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Plan successfully updated"),
        @ApiResponse(responseCode = "400", description = "Invalid plan data"),
        @ApiResponse(responseCode = "404", description = "Plan not found")
    })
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