package com.smartrisk.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "travel_analyses",
    indexes = {
        @Index(name = "idx_travel_analysis_dest_id", columnList = "destination_id"),
        @Index(name = "idx_travel_analysis_created_at", columnList = "createdAt"),
        @Index(name = "idx_travel_analysis_risk_level", columnList = "riskLevel"),
        @Index(name = "idx_travel_analysis_composite", columnList = "destination_id, createdAt")
    }
)
public class TravelAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "destination_id")
    private Destination destination;

    private LocalDate travelDate;
    private Integer duration;
    private String travelType;
    private String travelerProfile;

    private Integer overallScore;
    private String riskLevel;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Destination getDestination() { return destination; }
    public void setDestination(Destination destination) { this.destination = destination; }

    public LocalDate getTravelDate() { return travelDate; }
    public void setTravelDate(LocalDate travelDate) { this.travelDate = travelDate; }

    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }

    public String getTravelType() { return travelType; }
    public void setTravelType(String travelType) { this.travelType = travelType; }

    public String getTravelerProfile() { return travelerProfile; }
    public void setTravelerProfile(String travelerProfile) { this.travelerProfile = travelerProfile; }

    public Integer getOverallScore() { return overallScore; }
    public void setOverallScore(Integer overallScore) { this.overallScore = overallScore; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
