package com.fioneer.backend.services;

import com.fioneer.backend.dto.AveragePremiumDTO;
import com.fioneer.backend.dto.DailyPropositionCountDTO;
import com.fioneer.backend.models.Status;
import com.fioneer.backend.repositories.PropositionRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final PropositionRepository propositionRepository;

    public AnalyticsService(PropositionRepository propositionRepository) {
        this.propositionRepository = propositionRepository;
    }

    public List<AveragePremiumDTO> getAveragePremiumByStatus() {
        List<Object[]> results = propositionRepository.findAveragePremiumByStatus();
        return results.stream()
                .map(row -> new AveragePremiumDTO(
                        Status.valueOf((String) row[0]),
                        row[1] != null ? ((Number) row[1]).doubleValue() : 0.0
                ))
                .collect(Collectors.toList());
    }

    public List<DailyPropositionCountDTO> getDailyCreatedCount() {
        List<Object[]> results = propositionRepository.findDailyCreatedCount();
        return results.stream()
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
    }
}