package com.smartrisk.dto;

import java.time.LocalDate;

public class TravelAnalysisRequest {
    private Long destinationId;
    private LocalDate travelDate;
    private Integer duration;
    private String travelType;
    private String travelerProfile;

    // Getters and Setters
    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }

    public LocalDate getTravelDate() { return travelDate; }
    public void setTravelDate(LocalDate travelDate) { this.travelDate = travelDate; }

    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }

    public String getTravelType() { return travelType; }
    public void setTravelType(String travelType) { this.travelType = travelType; }

    public String getTravelerProfile() { return travelerProfile; }
    public void setTravelerProfile(String travelerProfile) { this.travelerProfile = travelerProfile; }
}
