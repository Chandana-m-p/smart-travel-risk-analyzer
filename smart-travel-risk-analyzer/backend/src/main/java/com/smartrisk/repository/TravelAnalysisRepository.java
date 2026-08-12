package com.smartrisk.repository;

import com.smartrisk.entity.TravelAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TravelAnalysisRepository extends JpaRepository<TravelAnalysis, Long> {
}
