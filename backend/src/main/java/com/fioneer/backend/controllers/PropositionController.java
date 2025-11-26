package com.fioneer.backend.controllers;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.services.PropositionService;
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
public class PropositionController {

    private final PropositionService propositionService;

    public PropositionController(PropositionService propositionService) {
        this.propositionService = propositionService;
    }

    @PostMapping
    public ResponseEntity<Proposition> createProposition(@RequestBody Proposition proposition) {
        Proposition created = propositionService.createProposition(proposition);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Proposition>> getAllPropositions() {
        List<Proposition> propositions = propositionService.getAllPropositions();
        return new ResponseEntity<>(propositions, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Proposition> getPropositionById(@PathVariable Long id) {
        Proposition proposition = propositionService.getPropositionById(id);
        return new ResponseEntity<>(proposition, HttpStatus.OK);
    }
    @PutMapping("/{id}")
    public ResponseEntity<Proposition> updateProposition(@PathVariable Long id, @RequestBody Proposition proposition) {
        Proposition updated = propositionService.updateProposition(id, proposition);
        return new ResponseEntity<>(updated, HttpStatus.OK);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProposition(@PathVariable Long id) {
        propositionService.deleteProposition(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Proposition>> searchPropositions(
            @RequestParam(required = false) String search_by,
            @RequestParam(required = false) String search_value,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String lineOfBusiness,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDirection) {
        
        Sort.Direction direction = sortDirection.equalsIgnoreCase("asc") 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        
        Page<Proposition> propositions = propositionService.getPropositionsWithFilters(
            search_by, search_value, status, lineOfBusiness, pageable
        );
        
        return new ResponseEntity<>(propositions, HttpStatus.OK);
    }
}
