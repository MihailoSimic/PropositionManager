package com.fioneer.backend.services;

import com.fioneer.backend.dto.AveragePremiumDTO;
import com.fioneer.backend.dto.DailyPropositionCountDTO;
import com.fioneer.backend.models.Status;
import com.fioneer.backend.repositories.PropositionRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class AnalyticsService {

    private final PropositionRepository propositionRepository;
    private static final Logger log = LoggerFactory.getLogger(AnalyticsService.class);

    public AnalyticsService(PropositionRepository propositionRepository) {
        this.propositionRepository = propositionRepository;
    }

    // Get average premium grouped by proposition status
    public List<AveragePremiumDTO> getAveragePremiumByStatus() {
        log.info("Calculating average premium grouped by proposition status");
        List<Object[]> results = propositionRepository.findAveragePremiumByStatus();
        log.debug("Raw avg-premium rows: {}", results == null ? 0 : results.size());
        List<AveragePremiumDTO> dtos = results.stream()
            .map(row -> new AveragePremiumDTO(
                Status.valueOf((String) row[0]),
                row[1] != null ? ((Number) row[1]).doubleValue() : 0.0
            ))
            .collect(Collectors.toList());
        log.info("Calculated average premium for {} statuses", dtos.size());
        return dtos;
    }
    
    // Get average premium grouped by proposition status, optionally filtered by a specific status
    public List<AveragePremiumDTO> getAveragePremiumByStatus(String statusFilter) {
        log.info("Calculating average premium grouped by proposition status (statusFilter={})", statusFilter);
        List<Object[]> results = propositionRepository.findAveragePremiumByStatusFiltered(statusFilter);
        log.debug("Raw avg-premium rows: {}", results == null ? 0 : results.size());
        List<AveragePremiumDTO> dtos = results.stream()
            .map(row -> new AveragePremiumDTO(
                Status.valueOf((String) row[0]),
                row[1] != null ? ((Number) row[1]).doubleValue() : 0.0
            ))
            .collect(Collectors.toList());
        log.info("Calculated average premium for {} statuses (filtered)", dtos.size());
        return dtos;
    }
    
    // Get daily count of created propositions
    public List<DailyPropositionCountDTO> getDailyCreatedCount() {
        log.info("Retrieving daily created proposition counts");
        List<Object[]> results = propositionRepository.findDailyCreatedCount();
        log.debug("Raw daily count rows: {}", results == null ? 0 : results.size());
        List<DailyPropositionCountDTO> dtos = results.stream()
            .filter(row -> row[0] != null)
            .map(row -> {
                String dateString = (String) row[0];
                LocalDate date = LocalDate.parse(dateString);

                return new DailyPropositionCountDTO(
                    date,
                    ((Number) row[1]).longValue()
                );
            })
            .collect(Collectors.toList());
        log.info("Retrieved {} daily counts", dtos.size());
        return dtos;
    }

    // Get daily created counts, optionally filtered by a date range (ISO yyyy-MM-dd)
    public List<DailyPropositionCountDTO> getDailyCreatedCount(String startDate, String endDate) {
        log.info("Retrieving daily created proposition counts (startDate={} endDate={})", startDate, endDate);
        List<Object[]> results = propositionRepository.findDailyCreatedCountFiltered(startDate, endDate);
        log.debug("Raw daily count rows: {}", results == null ? 0 : results.size());
        List<DailyPropositionCountDTO> dtos = results.stream()
            .filter(row -> row[0] != null)
            .map(row -> {
                String dateString = (String) row[0];
                LocalDate date = LocalDate.parse(dateString);

                return new DailyPropositionCountDTO(
                    date,
                    ((Number) row[1]).longValue()
                );
            })
            .collect(Collectors.toList());
        log.info("Retrieved {} daily counts (filtered)", dtos.size());
        return dtos;
    }
}