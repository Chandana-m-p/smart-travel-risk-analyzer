package com.smartrisk.service;

import com.smartrisk.dto.AnalysisResultDTO;
import com.smartrisk.dto.TravelAnalysisRequest;
import com.smartrisk.entity.Destination;
import com.smartrisk.entity.RiskData;
import com.smartrisk.entity.TravelAnalysis;
import com.smartrisk.repository.DestinationRepository;
import com.smartrisk.repository.TravelAnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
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

    @Transactional
    public AnalysisResultDTO analyzeTrip(TravelAnalysisRequest request) {
        Destination destination = destinationRepository.findById(request.getDestinationId())
                .orElseThrow(() -> new RuntimeException("Destination not found"));

        RiskData riskData = destination.getRiskData();
        if (riskData == null) {
            throw new RuntimeException("Risk data not available for this destination");
        }

        // Calculate overall score
        double score = riskData.getSecurityScore() * 0.25 +
                riskData.getCrimeScore() * 0.20 +
                riskData.getWeatherScore() * 0.15 +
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

        return buildResultDTO(analysis, destination, riskData);
    }
    
    @Transactional(readOnly = true)
    public AnalysisResultDTO getAnalysis(Long id) {
        TravelAnalysis analysis = travelAnalysisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Analysis not found"));
        return buildResultDTO(analysis, analysis.getDestination(), analysis.getDestination().getRiskData());
    }

    private String determineRiskLevel(int score) {
        if (score <= 25) return "VERY LOW";
        if (score <= 45) return "LOW";
        if (score <= 65) return "MEDIUM";
        if (score <= 80) return "HIGH";
        return "CRITICAL";
    }

    private AnalysisResultDTO buildResultDTO(TravelAnalysis analysis, Destination destination, RiskData riskData) {
        AnalysisResultDTO dto = new AnalysisResultDTO();
        dto.setId(analysis.getId());
        dto.setDestination(destination.getName());
        dto.setCountry(destination.getCountry());
        dto.setOverallScore(analysis.getOverallScore());
        dto.setRiskLevel(analysis.getRiskLevel());

        dto.setSecurity(riskData.getSecurityScore());
        dto.setCrime(riskData.getCrimeScore());
        dto.setWeather(riskData.getWeatherScore());
        dto.setHealth(riskData.getHealthScore());
        dto.setTransportation(riskData.getTransportScore());
        dto.setPolitical(riskData.getPoliticalScore());

        List<String> factors = new ArrayList<>();
        List<String> recommendations = new ArrayList<>();

        if (riskData.getCrimeScore() >= 66) {
            factors.add("Elevated crime risk detected.");
            recommendations.add("Keep valuables secure and remain alert in crowded locations.");
        }
        if (riskData.getSecurityScore() >= 66) {
            factors.add("Security conditions require additional caution.");
            recommendations.add("Avoid isolated areas after dark.");
        }
        if (riskData.getWeatherScore() >= 66) {
            factors.add("Potential weather-related disruption detected.");
            recommendations.add("Monitor weather conditions before travel.");
        }
        if (riskData.getHealthScore() >= 66) {
            factors.add("Health-related precautions are recommended.");
            recommendations.add("Know the location of nearby healthcare facilities.");
        }
        if (riskData.getTransportScore() >= 66) {
            factors.add("Transportation conditions may increase travel difficulty.");
            recommendations.add("Prefer verified transportation services.");
        }
        if (riskData.getPoliticalScore() >= 66) {
            factors.add("Political or civil-stability conditions may require additional caution.");
            recommendations.add("Monitor local announcements.");
        }
        
        // Add default recommendation if none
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
