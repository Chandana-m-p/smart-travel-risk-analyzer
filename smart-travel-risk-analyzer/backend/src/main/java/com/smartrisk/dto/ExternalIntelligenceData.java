package com.smartrisk.dto;

import java.util.ArrayList;
import java.util.List;

public class ExternalIntelligenceData {
    private String liveTemperature;
    private String weatherCondition;
    private String weatherAlert;
    private String diplomaticAdvisoryLevel;
    private String diplomaticWarning;
    private List<String> activeDisasterAlerts = new ArrayList<>();
    private int dynamicWeatherScore;
    private int dynamicSecurityScore;

    public ExternalIntelligenceData() {}

    public String getLiveTemperature() {
        return liveTemperature;
    }

    public void setLiveTemperature(String liveTemperature) {
        this.liveTemperature = liveTemperature;
    }

    public String getWeatherCondition() {
        return weatherCondition;
    }

    public void setWeatherCondition(String weatherCondition) {
        this.weatherCondition = weatherCondition;
    }

    public String getWeatherAlert() {
        return weatherAlert;
    }

    public void setWeatherAlert(String weatherAlert) {
        this.weatherAlert = weatherAlert;
    }

    public String getDiplomaticAdvisoryLevel() {
        return diplomaticAdvisoryLevel;
    }

    public void setDiplomaticAdvisoryLevel(String diplomaticAdvisoryLevel) {
        this.diplomaticAdvisoryLevel = diplomaticAdvisoryLevel;
    }

    public String getDiplomaticWarning() {
        return diplomaticWarning;
    }

    public void setDiplomaticWarning(String diplomaticWarning) {
        this.diplomaticWarning = diplomaticWarning;
    }

    public List<String> getActiveDisasterAlerts() {
        return activeDisasterAlerts;
    }

    public void setActiveDisasterAlerts(List<String> activeDisasterAlerts) {
        this.activeDisasterAlerts = activeDisasterAlerts;
    }

    public int getDynamicWeatherScore() {
        return dynamicWeatherScore;
    }

    public void setDynamicWeatherScore(int dynamicWeatherScore) {
        this.dynamicWeatherScore = dynamicWeatherScore;
    }

    public int getDynamicSecurityScore() {
        return dynamicSecurityScore;
    }

    public void setDynamicSecurityScore(int dynamicSecurityScore) {
        this.dynamicSecurityScore = dynamicSecurityScore;
    }
}
