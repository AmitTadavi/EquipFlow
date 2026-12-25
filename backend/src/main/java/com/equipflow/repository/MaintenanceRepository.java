package com.equipflow.repository;

import com.equipflow.entity.Maintenance;
import com.equipflow.entity.MaintenanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface MaintenanceRepository extends JpaRepository<Maintenance, Long> {
    List<Maintenance> findAllByOrderByScheduledDateDesc();
    List<Maintenance> findByStatus(MaintenanceStatus status);
    List<Maintenance> findByEquipmentId(Long equipmentId);

    @Query("SELECT COALESCE(SUM(m.cost), 0) FROM Maintenance m WHERE m.status = 'COMPLETED'")
    BigDecimal sumTotalCompletedCost();

    @Query("SELECT COALESCE(SUM(m.cost), 0) FROM Maintenance m")
    BigDecimal sumTotalCost();
}
