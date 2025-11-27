package com.fioneer.backend.services;

import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.models.Plan;
import com.fioneer.backend.repositories.PropositionRepository;
import com.fioneer.backend.exceptions.DuplicateNameException;
import com.fioneer.backend.exceptions.NotFoundException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PropositionService {

    private final PropositionRepository propositionRepository;

    private static final Logger log = LoggerFactory.getLogger(PropositionService.class);

    public PropositionService(PropositionRepository propositionRepository) {
        this.propositionRepository = propositionRepository;
    }

    // Ensure proposition name is unique, excluding an optional ID
    private void validateUniqueName(String name, Long excludeId) {
        log.debug("Validating unique name='{}' excludeId={}", name, excludeId);
        if (propositionRepository.existsByName(name)) {
            if (excludeId != null) {
                Proposition existing = propositionRepository.findAll().stream()
                    .filter(p -> p.getName().equals(name))
                    .findFirst()
                    .orElse(null);
                
                if (existing != null && !existing.getId().equals(excludeId)) {
                    log.warn("Duplicate proposition name detected: '{}' (existing id={})", name, existing.getId());
                    throw new DuplicateNameException("A proposition with the name '" + name + "' already exists. Please use a different name.");
                }
            } else {
                log.warn("Duplicate proposition name detected: '{}'", name);
                throw new DuplicateNameException("A proposition with the name '" + name + "' already exists. Please use a different name.");
            }
        }
    }

    // Validate there are no duplicate plan names within the same proposition
    private void validateDuplicatePlanNames(List<Plan> plans) {
        log.debug("Validating duplicate plan names, count={}", plans == null ? 0 : plans.size());
        if (plans == null || plans.isEmpty()) {
            return;
        }
        
        long distinctNames = plans.stream()
            .map(p -> p.getName().trim().toLowerCase())
            .distinct()
            .count();
        
        if (distinctNames < plans.size()) {
            log.warn("Duplicate plan names detected in provided plans (distinct={}, total={})", distinctNames, plans.size());
            throw new IllegalArgumentException("Duplicate plan names are not allowed within the same proposition.");
        }
    }

    // Assign the parent proposition reference to each plan
    private void setPropositionForPlans(Proposition proposition, List<Plan> plans) {
        if (plans != null) {
            for (Plan plan : plans) {
                plan.setProposition(proposition);
            }
        }
    }

    // Create a new proposition after validation and cascade plan references
    public Proposition createProposition(Proposition proposition) {
        log.info("Creating proposition name='{}' plansCount={}", proposition.getName(), proposition.getPlans() == null ? 0 : proposition.getPlans().size());
        validateUniqueName(proposition.getName(), null);
        validateDuplicatePlanNames(proposition.getPlans());
        setPropositionForPlans(proposition, proposition.getPlans());

        Proposition saved = propositionRepository.save(proposition);
        log.info("Created proposition id={} name={}", saved.getId(), saved.getName());
        return saved;
    }

    // Retrieve all propositions with their plans eagerly fetched
    public List<Proposition> getAllPropositions() {
        log.info("Retrieving all propositions");
        List<Proposition> list = propositionRepository.findAllWithPlans();
        log.info("Retrieved {} propositions", list == null ? 0 : list.size());
        return list;
    }
    // Return a proposition by id or null if not found
    public Proposition getPropositionById(Long id) {
        log.info("Retrieving proposition by id={}", id);
        Proposition p = propositionRepository.findById(id).orElse(null);
        if (p == null) log.warn("Proposition id={} not found", id);
        else log.info("Found proposition id={} name={}", p.getId(), p.getName());
        return p;
    }

    // Return a proposition by id or throw NotFoundException if missing
    public Proposition getPropositionByIdOrThrow(Long id) {
        log.info("Retrieving proposition (or throw) id={}", id);
        Proposition p = propositionRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Proposition with id " + id + " not found"));
        log.info("Found proposition id={} name={}", p.getId(), p.getName());
        return p;
    }

    // Update an existing proposition and its plans
    public Proposition updateProposition(Long id, Proposition proposition) {
        log.info("Updating proposition id={} with name='{}'", id, proposition.getName());
        log.debug("Update payload: {}", proposition);

        Proposition existingProposition = propositionRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Proposition with id " + id + " not found"));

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

        Proposition updated = propositionRepository.save(existingProposition);
        log.info("Updated proposition id={} name={}", updated.getId(), updated.getName());
        return updated;
    }

    // Delete a proposition by id, throwing if it does not exist
    public void deleteProposition(Long id) {
        log.info("Deleting proposition id={}", id);
        if (!propositionRepository.existsById(id)) {
            log.warn("Attempted to delete non-existing proposition id={}", id);
            throw new NotFoundException("Proposition with id " + id + " not found");
        }
        propositionRepository.deleteById(id);
        log.info("Deleted proposition id={}", id);
    }

    // Search and filter propositions with pagination and sorting
    public Page<Proposition> getPropositionsWithFilters(
            String searchBy,
            String searchValue,
            String status,
            String lineOfBusiness,
            Pageable pageable) {
        
        log.info("Searching propositions searchBy='{}' searchValue='{}' status='{}' lineOfBusiness='{}' page={} size={} sort={}",
            searchBy, searchValue, status, lineOfBusiness, pageable.getPageNumber(), pageable.getPageSize(), pageable.getSort());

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
        
        Page<Proposition> page = propositionRepository.findAll(spec, pageable);
        log.info("Search returned {} totalElements", page.getTotalElements());
        return page;
    }
}
