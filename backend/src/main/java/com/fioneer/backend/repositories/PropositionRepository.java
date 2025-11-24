package com.fioneer.backend.repositories;

import com.fioneer.backend.models.Proposition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropositionRepository extends JpaRepository<Proposition, Long> {

    boolean existsByName(String name);

    @Query(value = "SELECT p.status, AVG(COALESCE(pl.base_premium, 0)) as avgPremium " +
                   "FROM propositions p LEFT JOIN plans pl ON p.id = pl.proposition_id " +
                   "GROUP BY p.status", nativeQuery = true)
    List<Object[]> findAveragePremiumByStatus();

    @Query(value = "SELECT DATE(p.created_at) as createdDate, COUNT(p.id) as count " +
                   "FROM propositions p " +
                   "GROUP BY DATE(p.created_at) " +
                   "ORDER BY DATE(p.created_at)", nativeQuery = true)
    List<Object[]> findDailyCreatedCount();
}


