package com.fioneer.backend.repositories;

import com.fioneer.backend.models.Plan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlanRepository extends JpaRepository<Plan, Long> {

    // Check if a plan with the given name exists
    boolean existsByName(String name);
    
}