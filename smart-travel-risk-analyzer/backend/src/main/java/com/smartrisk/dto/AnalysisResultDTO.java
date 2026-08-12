package com.smartrisk.dto;

import java.util.List;

public class AnalysisResultDTO {
    private Long id;
    private String destination;
    private String country;
    
    private Integer overallScore;
    private String riskLevel;
    
    private Integer security;
    private Integer crime;
    private Integer weather;
    private Integer health;
    private Integer transportation;
    private Integer political;
    
    private List<String> contributingFactors;
    private List<String> recommendations;
    
    // Additional info for UI
    private String bestTravelSeason;
    private String currency;
    private String languages;
    private String emergencyPolice;
    private String emergencyAmbulance;
    private String emergencyFire;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    
    public Integer getOverallScore() { return overallScore; }
    public void setOverallScore(Integer overallScore) { this.overallScore = overallScore; }
    
    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }
    
    public Integer getSecurity() { return security; }
    public void setSecurity(Integer security) { this.security = security; }
    
    public Integer getCrime() { return crime; }
    public void setCrime(Integer crime) { this.crime = crime; }
    
    public Integer getWeather() { return weather; }
    public void setWeather(Integer weather) { this.weather = weather; }
    
    public Integer getHealth() { return health; }
    public void setHealth(Integer health) { this.health = health; }
    
    public Integer getTransportation() { return transportation; }
    public void setTransportation(Integer transportation) { this.transportation = transportation; }
    
    public Integer getPolitical() { return political; }
    public void setPolitical(Integer political) { this.political = political; }
    
    public List<String> getContributingFactors() { return contributingFactors; }
    public void setContributingFactors(List<String> contributingFactors) { this.contributingFactors = contributingFactors; }
    
    public List<String> getRecommendations() { return recommendations; }
    public void setRecommendations(List<String> recommendations) { this.recommendations = recommendations; }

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
}
