package com.equipflow.repository;

import com.equipflow.entity.Equipment;
import com.equipflow.entity.EquipmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    Optional<Equipment> findBySerialNumber(String serialNumber);
    boolean existsBySerialNumber(String serialNumber);
    List<Equipment> findByStatus(EquipmentStatus status);
    List<Equipment> findByCategoryIgnoreCase(String category);
    long countByStatus(EquipmentStatus status);
}
