package com.smartrisk.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "destinations")
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String country;
    
    private Double latitude;
    private Double longitude;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String bestTravelSeason;
    private String currency;
    private String languages;
    
    private String emergencyPolice;
    private String emergencyAmbulance;
    private String emergencyFire;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @OneToOne(mappedBy = "destination", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private RiskData riskData;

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

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getBestTravelSeason() { return bestTravelSeason; }
    public void setBestTravelSeason(String bestTravelSeason) { this.bestTravelSeason = bestTravelSeason; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getLanguages() { return languages; }
    public void setLanguages(String languages) { this.languages = languages; }

    public String getEmergencyPolice() { return emergencyPolice; }
    public void setEmergencyPolice(String emergencyPolice) { this.emergencyPolice = emergencyPolice; }

    public String getEmergencyAmbulance() { return emergencyAmbulance; }
    public void setEmergencyAmbulance(String emergencyAmbulance) { this.emergencyAmbulance = emergencyAmbulance; }

    public String getEmergencyFire() { return emergencyFire; }
    public void setEmergencyFire(String emergencyFire) { this.emergencyFire = emergencyFire; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public RiskData getRiskData() { return riskData; }
    public void setRiskData(RiskData riskData) { this.riskData = riskData; }
}
