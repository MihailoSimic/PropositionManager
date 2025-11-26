package com.fioneer.backend.services;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.models.Plan;
import com.fioneer.backend.repositories.PropositionRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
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

    public Page<Proposition> getPropositionsWithFilters(
            String searchBy,
            String searchValue,
            String status,
            String lineOfBusiness,
            Pageable pageable) {
        
        Specification<Proposition> spec = Specification.where(null);
        
        if (searchBy != null && !searchBy.isEmpty() && searchValue != null && !searchValue.isEmpty()) {
            String lowerSearchValue = searchValue.toLowerCase();
            spec = spec.and((root, query, cb) -> {
                switch (searchBy.toLowerCase()) {
                    case "name":
                        return cb.like(cb.lower(root.get("name")), "%" + lowerSearchValue + "%");
                    case "lineofbusiness":
                    case "line_of_business":
                        return cb.like(cb.lower(root.get("lineOfBusiness")), "%" + lowerSearchValue + "%");
                    case "status":
                        return cb.like(cb.lower(root.get("status")), "%" + lowerSearchValue + "%");
                    default:
                        return cb.or(
                            cb.like(cb.lower(root.get("name")), "%" + lowerSearchValue + "%"),
                            cb.like(cb.lower(root.get("lineOfBusiness")), "%" + lowerSearchValue + "%"),
                            cb.like(cb.lower(root.get("status")), "%" + lowerSearchValue + "%")
                        );
                }
            });
        }
        
        if (status != null && !status.isEmpty()) {
            spec = spec.and((root, query, cb) -> 
                cb.equal(cb.lower(root.get("status")), status.toLowerCase())
            );
        }
        
        if (lineOfBusiness != null && !lineOfBusiness.isEmpty()) {
            spec = spec.and((root, query, cb) -> 
                cb.equal(cb.lower(root.get("lineOfBusiness")), lineOfBusiness.toLowerCase())
            );
        }
        
        return propositionRepository.findAll(spec, pageable);
    }
}
