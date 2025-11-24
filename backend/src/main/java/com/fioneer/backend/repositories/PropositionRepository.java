package com.fioneer.backend.repositories;

import com.fioneer.backend.models.Proposition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PropositionRepository extends JpaRepository<Proposition, Long> {
    boolean existsByName(String name);
}

