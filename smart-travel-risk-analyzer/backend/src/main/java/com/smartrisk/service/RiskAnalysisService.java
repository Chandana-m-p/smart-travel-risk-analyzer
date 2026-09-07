package com.smartrisk.service;

import com.smartrisk.dto.AnalysisResultDTO;
import com.smartrisk.exception.ResourceNotFoundException;

import com.smartrisk.dto.ExternalIntelligenceData;
import com.smartrisk.dto.TravelAnalysisRequest;
import com.smartrisk.entity.Destination;
import com.smartrisk.entity.RiskData;
import com.smartrisk.entity.TravelAnalysis;
import com.smartrisk.repository.DestinationRepository;
import com.smartrisk.repository.TravelAnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class RiskAnalysisService {

    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private TravelAnalysisRepository travelAnalysisRepository;

    @Autowired
    private ExternalIntelligenceService externalIntelligenceService;

    @Transactional
    public AnalysisResultDTO analyzeTrip(TravelAnalysisRequest request) {
        Destination destination = destinationRepository.findById(request.getDestinationId())
                .orElseThrow(() -> new ResourceNotFoundException("Destination not found with ID: " + request.getDestinationId()));

        RiskData riskData = destination.getRiskData();
        if (riskData == null) {
            throw new ResourceNotFoundException("Risk data not available for destination ID: " + request.getDestinationId());
        }

        // Fetch Live External Intelligence (OpenWeatherMap, Diplomatic Advisories, GDACS Feeds)
        ExternalIntelligenceData liveIntel = externalIntelligenceService.fetchLiveIntelligence(destination);

        // Dynamically correlate static DB risk scores with live weather & security scores
        int finalWeatherScore = Math.max(riskData.getWeatherScore(), liveIntel.getDynamicWeatherScore());
        int finalSecurityScore = Math.max(riskData.getSecurityScore(), liveIntel.getDynamicSecurityScore());

        // Determine Dynamic Risk Vector Weights based on Traveler Profile & Season
        DynamicWeights weights = determineWeights(request, liveIntel);

        // Calculate overall score using dynamic weights
        double score = finalSecurityScore * weights.security +
                riskData.getCrimeScore() * weights.crime +
                finalWeatherScore * weights.weather +
                riskData.getHealthScore() * weights.health +
                riskData.getTransportScore() * weights.transport +
                riskData.getPoliticalScore() * weights.political;

        int overallScore = (int) Math.round(score);
        String riskLevel = determineRiskLevel(overallScore);

        // Save analysis record
        TravelAnalysis analysis = new TravelAnalysis();
        analysis.setDestination(destination);
        analysis.setTravelDate(request.getTravelDate());
        analysis.setDuration(request.getDuration());
        analysis.setTravelType(request.getTravelType());
        analysis.setTravelerProfile(request.getTravelerProfile());
        analysis.setOverallScore(overallScore);
        analysis.setRiskLevel(riskLevel);
        
        analysis = travelAnalysisRepository.save(analysis);

        return buildResultDTO(analysis, destination, riskData, liveIntel, finalSecurityScore, finalWeatherScore, weights);
    }
    
    public static class DynamicWeights {
        public double security = 0.25;
        public double crime = 0.20;
        public double weather = 0.15;
        public double health = 0.15;
        public double transport = 0.15;
        public double political = 0.10;
        public String profileName = "Standard Baseline";
        public String breakdownText = "Security 25%, Crime 20%, Weather 15%, Health 15%, Transport 15%, Political 10%";
    }

    private DynamicWeights determineWeights(TravelAnalysisRequest request, ExternalIntelligenceData liveIntel) {
        DynamicWeights weights = new DynamicWeights();
        if (request == null) return weights;

        String profile = request.getTravelerProfile() != null ? request.getTravelerProfile().toLowerCase() : "";
        String type = request.getTravelType() != null ? request.getTravelType().toLowerCase() : "";
        
        boolean isSoloOrNight = profile.contains("solo") || type.contains("solo") || type.contains("night");
        boolean isFamilyOrSenior = profile.contains("family") || profile.contains("senior") || type.contains("family") || profile.contains("first-time");
        
        boolean isMonsoonOrWinter = false;
        if (request.getTravelDate() != null) {
            int month = request.getTravelDate().getMonthValue();
            isMonsoonOrWinter = (month >= 6 && month <= 9) || (month == 12 || month <= 2);
        }
        if (type.contains("monsoon") || type.contains("winter")) {
            isMonsoonOrWinter = true;
        }

        if (isSoloOrNight) {
            weights.security = 0.35;
            weights.crime = 0.30;
            weights.weather = 0.10;
            weights.health = 0.10;
            weights.transport = 0.10;
            weights.political = 0.05;
            weights.profileName = "Solo / Night Travel Mode";
            weights.breakdownText = "Security 35%, Crime 30%, Weather 10%, Health 10%, Transport 10%, Political 5%";
        } else if (isFamilyOrSenior) {
            weights.security = 0.20;
            weights.crime = 0.15;
            weights.health = 0.30;
            weights.transport = 0.15;
            weights.weather = 0.10;
            weights.political = 0.10;
            weights.profileName = "Family / Senior Travel Mode";
            weights.breakdownText = "Health & Medical 30%, Security 20%, Crime 15%, Transport 15%, Weather 10%, Political 10%";
        } else if (isMonsoonOrWinter || (liveIntel != null && liveIntel.getDynamicWeatherScore() >= 60)) {
            weights.weather = 0.30;
            weights.transport = 0.20;
            weights.security = 0.20;
            weights.crime = 0.15;
            weights.health = 0.10;
            weights.political = 0.05;
            weights.profileName = "Monsoon / Winter Climate Mode";
            weights.breakdownText = "Weather 30%, Transport 20%, Security 20%, Crime 15%, Health 10%, Political 5%";
        }

        return weights;
    }

    @Transactional(readOnly = true)
    public AnalysisResultDTO getAnalysis(Long id) {
        TravelAnalysis analysis = travelAnalysisRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Analysis not found with ID: " + id));
        Destination dest = analysis.getDestination();
        ExternalIntelligenceData liveIntel = externalIntelligenceService.fetchLiveIntelligence(dest);
        RiskData rd = dest.getRiskData();

        TravelAnalysisRequest req = new TravelAnalysisRequest();
        req.setTravelerProfile(analysis.getTravelerProfile());
        req.setTravelType(analysis.getTravelType());
        req.setTravelDate(analysis.getTravelDate());
        DynamicWeights weights = determineWeights(req, liveIntel);

        return buildResultDTO(analysis, dest, rd, liveIntel, rd.getSecurityScore(), rd.getWeatherScore(), weights);
    }

    @Transactional(readOnly = true)
    public Page<TravelAnalysis> getPaginatedHistory(Pageable pageable) {
        return travelAnalysisRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    private String determineRiskLevel(int score) {
        if (score <= 25) return "VERY LOW";
        if (score <= 45) return "LOW";
        if (score <= 65) return "MEDIUM";
        if (score <= 80) return "HIGH";
        return "CRITICAL";
    }

    private AnalysisResultDTO buildResultDTO(TravelAnalysis analysis, Destination destination, RiskData riskData, ExternalIntelligenceData liveIntel, int secScore, int wtrScore, DynamicWeights weights) {
        AnalysisResultDTO dto = new AnalysisResultDTO();
        dto.setId(analysis.getId());
        dto.setDestination(destination.getName());
        dto.setCountry(destination.getCountry());
        dto.setOverallScore(analysis.getOverallScore());
        dto.setRiskLevel(analysis.getRiskLevel());

        dto.setSecurity(secScore);
        dto.setCrime(riskData.getCrimeScore());
        dto.setWeather(wtrScore);
        dto.setHealth(riskData.getHealthScore());
        dto.setTransportation(riskData.getTransportScore());
        dto.setPolitical(riskData.getPoliticalScore());

        // Dynamic Weight Metadata
        dto.setWeightProfileApplied(weights.profileName);
        dto.setWeightBreakdown(weights.breakdownText);

        // Live Intelligence fields
        dto.setLiveTemperature(liveIntel.getLiveTemperature());
        dto.setWeatherCondition(liveIntel.getWeatherCondition());
        dto.setWeatherAlert(liveIntel.getWeatherAlert());
        dto.setDiplomaticAdvisoryLevel(liveIntel.getDiplomaticAdvisoryLevel());
        dto.setDiplomaticWarning(liveIntel.getDiplomaticWarning());
        dto.setActiveDisasterAlerts(liveIntel.getActiveDisasterAlerts());

        List<String> factors = new ArrayList<>();
        List<String> recommendations = new ArrayList<>();

        factors.add("Dynamic Risk Weight Profile Active: " + weights.profileName + " (" + weights.breakdownText + ").");

        if (liveIntel.getDiplomaticWarning() != null) {
            factors.add("Diplomatic Advisory: " + liveIntel.getDiplomaticWarning());
        }
        if (liveIntel.getWeatherAlert() != null) {
            recommendations.add("Live Weather Advisory: " + liveIntel.getWeatherAlert());
        }

        if (riskData.getCrimeScore() >= 66) {
            factors.add("Elevated crime risk detected.");
            recommendations.add("Keep valuables secure and remain alert in crowded locations.");
        }
        if (secScore >= 66) {
            factors.add("Security conditions require additional caution.");
            recommendations.add("Avoid isolated areas after dark.");
        }
        if (wtrScore >= 66) {
            factors.add("Potential weather-related disruption detected.");
            recommendations.add("Monitor live weather forecasts continuously before travel.");
        }
        if (riskData.getHealthScore() >= 66) {
            factors.add("Health-related precautions are recommended.");
            recommendations.add("Know the location of nearby healthcare facilities.");
        }
        
        if(recommendations.isEmpty()) {
             recommendations.add("Maintain standard travel precautions.");
        }

        dto.setContributingFactors(factors);
        dto.setRecommendations(recommendations);

        dto.setBestTravelSeason(destination.getBestTravelSeason());
        dto.setCurrency(destination.getCurrency());
        dto.setLanguages(destination.getLanguages());
        dto.setEmergencyPolice(destination.getEmergencyPolice());
        dto.setEmergencyAmbulance(destination.getEmergencyAmbulance());
        dto.setEmergencyFire(destination.getEmergencyFire());

        return dto;
    }
}
