package com.fioneer.backend.controllers;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.services.PropositionService;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/propositions")
@Tag(name = "Propositions", description = "Managing insurance propositions")
public class PropositionController {

    private final PropositionService propositionService;
    private static final Logger log = LoggerFactory.getLogger(PropositionController.class);

    public PropositionController(PropositionService propositionService) {
        this.propositionService = propositionService;
    }

    @PostMapping
    @Operation(summary = "Create a new proposition", description = "Creates a new insurance proposition with at least one plan")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Proposition created successfully",
            content = @Content(schema = @Schema(implementation = Proposition.class))),
        @ApiResponse(responseCode = "400", description = "Invalid input - duplicate name or missing plans",
            content = @Content)
    })
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "Example payload for creating a proposition",
                required = true,
                content = @Content(mediaType = "application/json",
                        examples = @io.swagger.v3.oas.annotations.media.ExampleObject(value = """
                        {
                            "name": "Test Proposition X",
                            "lineOfBusiness": "AUTO",
                            "status": "DRAFT",
                            "description": "Sample description",
                            "plans": [
                                {
                                    "name": "Default Plan",
                                    "basePremium": 10.00
                                }
                            ]
                        }
                        """))
        )
        public ResponseEntity<Proposition> createProposition(@Valid @org.springframework.web.bind.annotation.RequestBody Proposition proposition) {
        Proposition created = propositionService.createProposition(proposition);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Get all propositions", description = "Retrieves all propositions with their associated plans")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved all propositions")
    public ResponseEntity<List<Proposition>> getAllPropositions() {
        log.info("GET /propositions - retrieving all propositions");
        List<Proposition> propositions = propositionService.getAllPropositions();
        log.info("GET /propositions - returned {} propositions", propositions == null ? 0 : propositions.size());
        return new ResponseEntity<>(propositions, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get proposition by ID", description = "Retrieves a specific proposition by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Proposition found",
            content = @Content(schema = @Schema(implementation = Proposition.class))),
        @ApiResponse(responseCode = "404", description = "Proposition not found", content = @Content)
    })
    public ResponseEntity<Proposition> getPropositionById(
            @Parameter(description = "ID of the proposition to retrieve") @PathVariable Long id) {
        log.info("GET /propositions/{} - retrieving proposition", id);
        Proposition proposition = propositionService.getPropositionByIdOrThrow(id);
        log.info("GET /propositions/{} - found proposition name={}", id, proposition.getName());
        return new ResponseEntity<>(proposition, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update proposition", description = "Updates an existing proposition with new data")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Proposition updated successfully",
            content = @Content(schema = @Schema(implementation = Proposition.class))),
        @ApiResponse(responseCode = "400", description = "Invalid input - duplicate name or missing plans", content = @Content),
        @ApiResponse(responseCode = "404", description = "Proposition not found", content = @Content)
    })
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "Example payload for updating a proposition",
                required = true,
                content = @Content(mediaType = "application/json",
                        examples = @io.swagger.v3.oas.annotations.media.ExampleObject(value = """
                        {
                            "name": "Test Proposition X - Updated",
                            "lineOfBusiness": "AUTO",
                            "status": "ACTIVE",
                            "description": "Updated description",
                            "plans": [
                                {
                                    "name": "Basic Plan",
                                    "basePremium": 34.99
                                }
                            ]
                        }
                        """))
        )
        public ResponseEntity<Proposition> updateProposition(
                @Parameter(description = "ID of the proposition to update") @PathVariable Long id,
                @Valid @org.springframework.web.bind.annotation.RequestBody Proposition proposition) {
            Proposition updated = propositionService.updateProposition(id, proposition);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete proposition", description = "Deletes a proposition by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Proposition deleted successfully"),
        @ApiResponse(responseCode = "404", description = "Proposition not found", content = @Content)
    })
    public ResponseEntity<Void> deleteProposition(
            @Parameter(description = "ID of the proposition to delete") @PathVariable Long id) {
        propositionService.deleteProposition(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/search")
    @Operation(summary = "Search propositions", description = "Search and filter propositions with pagination and sorting")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved paginated propositions")
    public ResponseEntity<Page<Proposition>> searchPropositions(
            @Parameter(description = "Field to search by (name, status, lineOfBusiness)") 
            @RequestParam(required = false) String search_by,
            @Parameter(description = "Value to search for") 
            @RequestParam(required = false) String search_value,
            @Parameter(description = "Filter by status (ACTIVE, INACTIVE, DRAFT)") 
            @RequestParam(required = false) String status,
            @Parameter(description = "Filter by line of business") 
            @RequestParam(required = false) String lineOfBusiness,
            @Parameter(description = "Page number (0-indexed)") 
            @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Number of items per page") 
            @RequestParam(defaultValue = "10") int size,
            @Parameter(description = "Field to sort by") 
            @RequestParam(defaultValue = "id") String sortBy,
            @Parameter(description = "Sort direction (asc or desc)") 
            @RequestParam(defaultValue = "desc") String sortDirection) {
        
        Sort.Direction direction = sortDirection.equalsIgnoreCase("asc") 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        log.info("GET /propositions/search - search_by='{}' search_value='{}' status='{}' lineOfBusiness='{}' page={} size={} sort={} ",
            search_by, search_value, status, lineOfBusiness, page, size, sortBy + " " + sortDirection);
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        
        Page<Proposition> propositions = propositionService.getPropositionsWithFilters(
            search_by, search_value, status, lineOfBusiness, pageable
        );
        
        return new ResponseEntity<>(propositions, HttpStatus.OK);
    }
}
