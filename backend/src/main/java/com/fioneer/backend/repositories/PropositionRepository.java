package com.fioneer.backend.repositories;

import com.fioneer.backend.models.Proposition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropositionRepository extends JpaRepository<Proposition, Long>, JpaSpecificationExecutor<Proposition> {

    // Check if a proposition with the given name exists
    boolean existsByName(String name);

    // Query to get average premium by proposition status
    @Query(value = "SELECT p.status, AVG(COALESCE(pl.base_premium, 0)) as avgPremium " +
                   "FROM propositions p LEFT JOIN plans pl ON p.id = pl.proposition_id " +
                   "GROUP BY p.status", nativeQuery = true)
    List<Object[]> findAveragePremiumByStatus();

    // Filtered: allow optional status filter (pass null to ignore)
    @Query(value = "SELECT p.status, AVG(COALESCE(pl.base_premium, 0)) as avgPremium " +
                   "FROM propositions p LEFT JOIN plans pl ON p.id = pl.proposition_id " +
                   "WHERE (:status IS NULL OR p.status = :status) " +
                   "GROUP BY p.status", nativeQuery = true)
    List<Object[]> findAveragePremiumByStatusFiltered(String status);

    // Query to get daily created proposition counts
    @Query(value = "SELECT DATE(created_at/1000, 'unixepoch') as createdDate, COUNT(id) as count " +
                   "FROM propositions " +
                   "GROUP BY DATE(created_at/1000, 'unixepoch') " +
                   "ORDER BY DATE(created_at/1000, 'unixepoch')", 
           nativeQuery = true)
    List<Object[]> findDailyCreatedCount();

    // Filtered by optional start/end dates (ISO yyyy-MM-dd). Pass null to ignore a bound.
    @Query(value = "SELECT DATE(created_at/1000, 'unixepoch') as createdDate, COUNT(id) as count " +
                   "FROM propositions p " +
                   "WHERE (:startDate IS NULL OR DATE(created_at/1000, 'unixepoch') >= :startDate) " +
                   "AND (:endDate IS NULL OR DATE(created_at/1000, 'unixepoch') <= :endDate) " +
                   "GROUP BY DATE(created_at/1000, 'unixepoch') " +
                   "ORDER BY DATE(created_at/1000, 'unixepoch')", nativeQuery = true)
    List<Object[]> findDailyCreatedCountFiltered(String startDate, String endDate);

    @Query("SELECT DISTINCT p FROM Proposition p LEFT JOIN FETCH p.plans")
    List<Proposition> findAllWithPlans();
}


