package com.smartrisk.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "risk_data")
public class RiskData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "destination_id")
    @JsonIgnore
    private Destination destination;

    private Integer securityScore;
    private Integer crimeScore;
    private Integer weatherScore;
    private Integer healthScore;
    private Integer transportScore;
    private Integer politicalScore;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Destination getDestination() { return destination; }
    public void setDestination(Destination destination) { this.destination = destination; }

    public Integer getSecurityScore() { return securityScore; }
    public void setSecurityScore(Integer securityScore) { this.securityScore = securityScore; }

    public Integer getCrimeScore() { return crimeScore; }
    public void setCrimeScore(Integer crimeScore) { this.crimeScore = crimeScore; }

    public Integer getWeatherScore() { return weatherScore; }
    public void setWeatherScore(Integer weatherScore) { this.weatherScore = weatherScore; }

    public Integer getHealthScore() { return healthScore; }
    public void setHealthScore(Integer healthScore) { this.healthScore = healthScore; }

    public Integer getTransportScore() { return transportScore; }
    public void setTransportScore(Integer transportScore) { this.transportScore = transportScore; }

    public Integer getPoliticalScore() { return politicalScore; }
    public void setPoliticalScore(Integer politicalScore) { this.politicalScore = politicalScore; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
