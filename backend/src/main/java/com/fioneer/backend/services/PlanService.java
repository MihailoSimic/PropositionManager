package com.fioneer.backend.services;

import com.fioneer.backend.models.Plan;
import com.fioneer.backend.models.Proposition;
import com.fioneer.backend.repositories.PlanRepository;
import com.fioneer.backend.repositories.PropositionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PlanService {

    private final PlanRepository planRepository;
    private final PropositionRepository propositionRepository;

    public PlanService(PlanRepository planRepository, PropositionRepository propositionRepository) {
        this.planRepository = planRepository;
        this.propositionRepository = propositionRepository;
    }

    @Transactional
    public Plan createPlan(Long propositionId, Plan plan) {
        Proposition proposition = propositionRepository.findById(propositionId)
                .orElseThrow(() -> new RuntimeException("Proposition not found"));
        plan.setProposition(proposition);
        return planRepository.save(plan);
    }

    @Transactional(readOnly = true)
    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Plan getPlanById(Long id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
    }

    @Transactional(readOnly = true)
    public List<Plan> getPlansByPropositionId(Long propositionId) {
        Proposition proposition = propositionRepository.findById(propositionId)
                .orElseThrow(() -> new RuntimeException("Proposition not found"));
        return proposition.getPlans();
    }

    @Transactional
    public Plan updatePlan(Long id, Plan planDetails) {
        Plan existingPlan = planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        existingPlan.setName(planDetails.getName());
        existingPlan.setBasePremium(planDetails.getBasePremium());
        return planRepository.save(existingPlan);
    }

    @Transactional
    public void deletePlan(Long id) {
        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        planRepository.delete(plan);
    }
}
