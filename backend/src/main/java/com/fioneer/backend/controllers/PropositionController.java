package com.fioneer.backend.controllers;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.services.PropositionService;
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
}
