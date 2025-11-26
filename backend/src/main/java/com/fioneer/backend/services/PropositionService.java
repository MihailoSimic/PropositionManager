package com.fioneer.backend.services;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.models.Plan;
import com.fioneer.backend.repositories.PropositionRepository;
import com.fioneer.backend.exceptions.DuplicateNameException;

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

    private void validateUniqueName(String name, Long excludeId) {
        if (propositionRepository.existsByName(name)) {
            if (excludeId != null) {
                Proposition existing = propositionRepository.findAll().stream()
                    .filter(p -> p.getName().equals(name))
                    .findFirst()
                    .orElse(null);
                
                if (existing != null && !existing.getId().equals(excludeId)) {
                    throw new DuplicateNameException("A proposition with the name '" + name + "' already exists. Please use a different name.");
                }
            } else {
                throw new DuplicateNameException("A proposition with the name '" + name + "' already exists. Please use a different name.");
            }
        }
    }

    private void validateDuplicatePlanNames(List<Plan> plans) {
        if (plans == null || plans.isEmpty()) {
            return;
        }
        
        long distinctNames = plans.stream()
            .map(p -> p.getName().trim().toLowerCase())
            .distinct()
            .count();
        
        if (distinctNames < plans.size()) {
            throw new IllegalArgumentException("Duplicate plan names are not allowed within the same proposition.");
        }
    }

    private void setPropositionForPlans(Proposition proposition, List<Plan> plans) {
        if (plans != null) {
            for (Plan plan : plans) {
                plan.setProposition(proposition);
            }
        }
    }

    public Proposition createProposition(Proposition proposition) {
        validateUniqueName(proposition.getName(), null);
        validateDuplicatePlanNames(proposition.getPlans());
        setPropositionForPlans(proposition, proposition.getPlans());

        return propositionRepository.save(proposition);
    }

    public List<Proposition> getAllPropositions() {
        return propositionRepository.findAllWithPlans();
    }

    public Proposition getPropositionById(Long id) {
        return propositionRepository.findById(id).orElse(null);
    }
    public Proposition updateProposition(Long id, Proposition proposition) {
        Proposition existingProposition = propositionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Proposition not found"));

        validateUniqueName(proposition.getName(), id);
        validateDuplicatePlanNames(proposition.getPlans());

        existingProposition.setName(proposition.getName());
        existingProposition.setDescription(proposition.getDescription());
        existingProposition.setLineOfBusiness(proposition.getLineOfBusiness());
        existingProposition.setStatus(proposition.getStatus());

        existingProposition.getPlans().clear();
        setPropositionForPlans(existingProposition, proposition.getPlans());
        for (Plan plan : proposition.getPlans()) {
            existingProposition.getPlans().add(plan);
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
