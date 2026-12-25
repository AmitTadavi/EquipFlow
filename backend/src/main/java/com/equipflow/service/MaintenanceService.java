package com.equipflow.service;

import com.equipflow.dto.MaintenanceRequestDto;
import com.equipflow.dto.MaintenanceResponseDto;
import com.equipflow.entity.Equipment;
import com.equipflow.entity.EquipmentStatus;
import com.equipflow.entity.Maintenance;
import com.equipflow.entity.MaintenanceStatus;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.EquipmentRepository;
import com.equipflow.repository.MaintenanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class MaintenanceService {

    private final MaintenanceRepository maintenanceRepository;
    private final EquipmentRepository equipmentRepository;

    public MaintenanceService(MaintenanceRepository maintenanceRepository, EquipmentRepository equipmentRepository) {
        this.maintenanceRepository = maintenanceRepository;
        this.equipmentRepository = equipmentRepository;
    }

    public List<MaintenanceResponseDto> getAllMaintenance() {
        return maintenanceRepository.findAllByOrderByScheduledDateDesc()
                .stream()
                .map(MaintenanceResponseDto::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public MaintenanceResponseDto scheduleMaintenance(MaintenanceRequestDto request) {
        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + request.getEquipmentId()));

        Maintenance maintenance = new Maintenance(
                equipment,
                request.getServiceType().trim(),
                request.getScheduledDate(),
                request.getCost() != null ? request.getCost() : BigDecimal.ZERO,
                request.getStatus() != null ? request.getStatus() : MaintenanceStatus.SCHEDULED
        );

        // If status is scheduled, update equipment status to MAINTENANCE
        if (maintenance.getStatus() == MaintenanceStatus.SCHEDULED && equipment.getStatus() == EquipmentStatus.AVAILABLE) {
            equipment.setStatus(EquipmentStatus.MAINTENANCE);
            equipmentRepository.save(equipment);
        }

        Maintenance saved = maintenanceRepository.save(maintenance);
        return new MaintenanceResponseDto(saved);
    }

    @Transactional
    public MaintenanceResponseDto completeMaintenance(Long id, BigDecimal finalCost) {
        Maintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance record not found with id: " + id));

        maintenance.setStatus(MaintenanceStatus.COMPLETED);
        if (finalCost != null) {
            maintenance.setCost(finalCost);
        }

        // Release equipment back to AVAILABLE if currently in MAINTENANCE
        Equipment equipment = maintenance.getEquipment();
        if (equipment != null && equipment.getStatus() == EquipmentStatus.MAINTENANCE) {
            equipment.setStatus(EquipmentStatus.AVAILABLE);
            equipmentRepository.save(equipment);
        }

        Maintenance updated = maintenanceRepository.save(maintenance);
        return new MaintenanceResponseDto(updated);
    }

    @Transactional
    public void deleteMaintenance(Long id) {
        if (!maintenanceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Maintenance record not found with id: " + id);
        }
        maintenanceRepository.deleteById(id);
    }
}
