package com.smartrisk.repository;

import com.smartrisk.entity.TravelAnalysis;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TravelAnalysisRepository extends JpaRepository<TravelAnalysis, Long> {
    Page<TravelAnalysis> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<TravelAnalysis> findByDestinationId(Long destinationId, Pageable pageable);
    Page<TravelAnalysis> findByRiskLevel(String riskLevel, Pageable pageable);
}
