package com.fioneer.backend.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "plans")
public class Plan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Plan name cannot be empty")
    @Column(nullable = false)
    private String name;

    @NotNull(message = "Base premium is required")
    @DecimalMin(value = "0.01", message = "Base premium must be greater than zero")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal basePremium;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "proposition_id", nullable = false)
    @JsonBackReference
    private Proposition proposition;

    // Constructors
    public Plan() {}

    public Plan(String name, BigDecimal basePremium, Proposition proposition) {
        this.name = name;
        this.basePremium = basePremium;
        this.proposition = proposition;
    }

    // Getteri i setteri
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public BigDecimal getBasePremium() { return basePremium; }
    public void setBasePremium(BigDecimal basePremium) { this.basePremium = basePremium; }

    public Proposition getProposition() { return proposition; }
    public void setProposition(Proposition proposition) { this.proposition = proposition; }
}