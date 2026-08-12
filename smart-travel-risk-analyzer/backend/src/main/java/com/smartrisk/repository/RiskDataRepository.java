package com.smartrisk.repository;

import com.smartrisk.entity.RiskData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RiskDataRepository extends JpaRepository<RiskData, Long> {
}
