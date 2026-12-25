package com.equipflow.repository;

import com.equipflow.entity.UsageLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface UsageLogRepository extends JpaRepository<UsageLog, Long> {
    List<UsageLog> findAllByOrderByLoggedDateDesc();
    List<UsageLog> findByEquipmentIdOrderByLoggedDateDesc(Long equipmentId);

    @Query("SELECT COALESCE(SUM(u.cost), 0) FROM UsageLog u")
    BigDecimal sumTotalCost();

    @Query("SELECT COALESCE(SUM(u.fuelOrPowerUnits), 0) FROM UsageLog u")
    Double sumTotalUnits();
}
