package com.fioneer.backend.services;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.models.Plan;
import com.fioneer.backend.repositories.PropositionRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PropositionService {

    private final PropositionRepository propositionRepository;

    public PropositionService(PropositionRepository propositionRepository) {
        this.propositionRepository = propositionRepository;
    }

    public Proposition createProposition(Proposition proposition) {
        if (propositionRepository.existsByName(proposition.getName())) {
            throw new RuntimeException("Proposition with this name already exists");
        }

        if (proposition.getPlans() != null) {
            for (Plan plan : proposition.getPlans()) {
                plan.setProposition(proposition);
            }
        }

        return propositionRepository.save(proposition);
    }

    @PersistenceContext
    private EntityManager entityManager;

    public List<Proposition> getAllPropositions() {
        List<Proposition> propositions = entityManager.createQuery(
            "SELECT DISTINCT p FROM Proposition p LEFT JOIN FETCH p.plans", 
            Proposition.class
        ).getResultList();

        return propositions;
    }

    public Proposition getPropositionById(Long id) {
        return propositionRepository.findById(id).orElse(null);
    }
    public Proposition updateProposition(Long id, Proposition proposition) {
        Proposition existingProposition = propositionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Proposition not found"));

        existingProposition.setName(proposition.getName());
        existingProposition.setDescription(proposition.getDescription());
        existingProposition.setLineOfBusiness(proposition.getLineOfBusiness());
        existingProposition.setStatus(proposition.getStatus());

        if (proposition.getPlans() != null) {
            existingProposition.getPlans().clear();
            
            for (Plan plan : proposition.getPlans()) {
                plan.setProposition(existingProposition);
                existingProposition.getPlans().add(plan);
            }
        }

        return propositionRepository.save(existingProposition);
    }


    public void deleteProposition(Long id) {
        if (!propositionRepository.existsById(id)) {
            throw new RuntimeException("Proposition not found");
        }
        propositionRepository.deleteById(id);
    }
}
