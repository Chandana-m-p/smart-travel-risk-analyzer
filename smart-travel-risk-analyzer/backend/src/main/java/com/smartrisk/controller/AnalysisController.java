package com.smartrisk.controller;

import com.smartrisk.dto.AnalysisResultDTO;
import com.smartrisk.dto.TravelAnalysisRequest;
import com.smartrisk.entity.TravelAnalysis;
import com.smartrisk.service.RiskAnalysisService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AnalysisController {

    @Autowired
    private RiskAnalysisService riskAnalysisService;

    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResultDTO> analyzeTrip(@Valid @RequestBody TravelAnalysisRequest request) {
        return ResponseEntity.ok(riskAnalysisService.analyzeTrip(request));
    }

    @GetMapping("/analyses/{id}")
    public ResponseEntity<AnalysisResultDTO> getAnalysis(@PathVariable Long id) {
        return ResponseEntity.ok(riskAnalysisService.getAnalysis(id));
    }

    @GetMapping("/history")
    public ResponseEntity<Page<TravelAnalysis>> getHistory(@PageableDefault(size = 10, sort = "createdAt") Pageable pageable) {
        return ResponseEntity.ok(riskAnalysisService.getPaginatedHistory(pageable));
    }
}
