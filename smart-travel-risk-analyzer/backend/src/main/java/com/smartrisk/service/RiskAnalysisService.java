package com.smartrisk.service;

import com.smartrisk.dto.AnalysisResultDTO;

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
                .orElseThrow(() -> new RuntimeException("Destination not found"));

        RiskData riskData = destination.getRiskData();
        if (riskData == null) {
            throw new RuntimeException("Risk data not available for this destination");
        }

        // Fetch Live External Intelligence (OpenWeatherMap, Diplomatic Advisories, GDACS Feeds)
        ExternalIntelligenceData liveIntel = externalIntelligenceService.fetchLiveIntelligence(destination);

        // Dynamically correlate static DB risk scores with live weather & security scores
        int finalWeatherScore = Math.max(riskData.getWeatherScore(), liveIntel.getDynamicWeatherScore());
        int finalSecurityScore = Math.max(riskData.getSecurityScore(), liveIntel.getDynamicSecurityScore());

        // Calculate overall score
        double score = finalSecurityScore * 0.25 +
                riskData.getCrimeScore() * 0.20 +
                finalWeatherScore * 0.15 +
                riskData.getHealthScore() * 0.15 +
                riskData.getTransportScore() * 0.15 +
                riskData.getPoliticalScore() * 0.10;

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

        return buildResultDTO(analysis, destination, riskData, liveIntel, finalSecurityScore, finalWeatherScore);
    }
    
    @Transactional(readOnly = true)
    public AnalysisResultDTO getAnalysis(Long id) {
        TravelAnalysis analysis = travelAnalysisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Analysis not found"));
        Destination dest = analysis.getDestination();
        ExternalIntelligenceData liveIntel = externalIntelligenceService.fetchLiveIntelligence(dest);
        RiskData rd = dest.getRiskData();
        return buildResultDTO(analysis, dest, rd, liveIntel, rd.getSecurityScore(), rd.getWeatherScore());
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

    private AnalysisResultDTO buildResultDTO(TravelAnalysis analysis, Destination destination, RiskData riskData, ExternalIntelligenceData liveIntel, int secScore, int wtrScore) {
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

        // Live Intelligence fields
        dto.setLiveTemperature(liveIntel.getLiveTemperature());
        dto.setWeatherCondition(liveIntel.getWeatherCondition());
        dto.setWeatherAlert(liveIntel.getWeatherAlert());
        dto.setDiplomaticAdvisoryLevel(liveIntel.getDiplomaticAdvisoryLevel());
        dto.setDiplomaticWarning(liveIntel.getDiplomaticWarning());
        dto.setActiveDisasterAlerts(liveIntel.getActiveDisasterAlerts());

        List<String> factors = new ArrayList<>();
        List<String> recommendations = new ArrayList<>();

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
             factors.add("Conditions are currently stable with standard risks.");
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
