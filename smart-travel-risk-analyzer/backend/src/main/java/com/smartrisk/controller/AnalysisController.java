package com.smartrisk.controller;

import com.smartrisk.dto.AnalysisResultDTO;
import com.smartrisk.dto.TravelAnalysisRequest;
import com.smartrisk.service.RiskAnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AnalysisController {

    @Autowired
    private RiskAnalysisService riskAnalysisService;

    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResultDTO> analyzeTrip(@RequestBody TravelAnalysisRequest request) {
        return ResponseEntity.ok(riskAnalysisService.analyzeTrip(request));
    }

    @GetMapping("/analyses/{id}")
    public ResponseEntity<AnalysisResultDTO> getAnalysis(@PathVariable Long id) {
        return ResponseEntity.ok(riskAnalysisService.getAnalysis(id));
    }
}
