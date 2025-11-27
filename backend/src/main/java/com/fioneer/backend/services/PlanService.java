package com.fioneer.backend.services;

import com.fioneer.backend.models.Plan;
import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.repositories.PlanRepository;
import com.fioneer.backend.exceptions.NotFoundException;
import com.fioneer.backend.repositories.PropositionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class PlanService {

    private final PlanRepository planRepository;
    private final PropositionRepository propositionRepository;

    private static final Logger log = LoggerFactory.getLogger(PlanService.class);

    public PlanService(PlanRepository planRepository, PropositionRepository propositionRepository) {
        this.planRepository = planRepository;
        this.propositionRepository = propositionRepository;
    }

    @Transactional
    // Create a new plan attached to the given proposition
    public Plan createPlan(Long propositionId, Plan plan) {
        log.info("Creating plan name='{}' for propositionId={}", plan.getName(), propositionId);
        Proposition proposition = propositionRepository.findById(propositionId)
            .orElseThrow(() -> new NotFoundException("Proposition with id " + propositionId + " not found"));
        plan.setProposition(proposition);
        Plan saved = planRepository.save(plan);
        log.info("Created plan id={} name='{}' for propositionId={}", saved.getId(), saved.getName(), propositionId);
        return saved;
    }

    @Transactional(readOnly = true)
    // Retrieve all plans
    public List<Plan> getAllPlans() {
        log.info("Retrieving all plans");
        List<Plan> list = planRepository.findAll();
        log.info("Retrieved {} plans", list == null ? 0 : list.size());
        return list;
    }

    @Transactional(readOnly = true)
    // Get a single plan by id or throw 404
    public Plan getPlanById(Long id) {
        log.info("Retrieving plan by id={}", id);
        Plan p = planRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Plan with id " + id + " not found"));
        log.info("Found plan id={} name={}", p.getId(), p.getName());
        return p;
    }

    @Transactional(readOnly = true)
    public List<Plan> getPlansByPropositionId(Long propositionId) {
        log.info("Retrieving plans for proposition id={}", propositionId);
        Proposition proposition = propositionRepository.findById(propositionId)
            .orElseThrow(() -> new NotFoundException("Proposition with id " + propositionId + " not found"));
        List<Plan> list = proposition.getPlans();
        log.info("Retrieved {} plans for proposition id={}", list == null ? 0 : list.size(), propositionId);
        return list;
    }

    @Transactional
    // Update a plan's properties
    public Plan updatePlan(Long id, Plan planDetails) {
        log.info("Updating plan id={} with name='{}'", id, planDetails.getName());
        Plan existingPlan = planRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Plan with id " + id + " not found"));
        existingPlan.setName(planDetails.getName());
        existingPlan.setBasePremium(planDetails.getBasePremium());
        Plan updated = planRepository.save(existingPlan);
        log.info("Updated plan id={} name={}", updated.getId(), updated.getName());
        return updated;
    }

    @Transactional
    // Delete a plan by id
    public void deletePlan(Long id) {
        log.info("Deleting plan id={}", id);
        Plan plan = planRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Plan with id " + id + " not found"));
        planRepository.delete(plan);
        log.info("Deleted plan id={}", id);
    }
}
