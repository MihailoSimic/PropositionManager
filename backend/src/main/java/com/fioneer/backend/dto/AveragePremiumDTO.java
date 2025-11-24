package com.fioneer.backend.dto;

import com.fioneer.backend.models.Status;

public class AveragePremiumDTO {

    private Status status;
    private Double avgPremium;

    public AveragePremiumDTO() {}

    public AveragePremiumDTO(Status status, Double avgPremium) {
        this.status = status;
        this.avgPremium = avgPremium;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public Double getAvgPremium() {
        return avgPremium;
    }

    public void setAvgPremium(Double avgPremium) {
        this.avgPremium = avgPremium;
    }
}

