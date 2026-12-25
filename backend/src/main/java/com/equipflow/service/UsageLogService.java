package com.equipflow.service;

import com.equipflow.dto.UsageLogRequestDto;
import com.equipflow.dto.UsageLogResponseDto;
import com.equipflow.entity.Equipment;
import com.equipflow.entity.UsageLog;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.EquipmentRepository;
import com.equipflow.repository.UsageLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class UsageLogService {

    private final UsageLogRepository usageLogRepository;
    private final EquipmentRepository equipmentRepository;

    public UsageLogService(UsageLogRepository usageLogRepository, EquipmentRepository equipmentRepository) {
        this.usageLogRepository = usageLogRepository;
        this.equipmentRepository = equipmentRepository;
    }

    public List<UsageLogResponseDto> getAllUsageLogs() {
        return usageLogRepository.findAllByOrderByLoggedDateDesc()
                .stream()
                .map(UsageLogResponseDto::new)
                .collect(Collectors.toList());
    }

    public List<UsageLogResponseDto> getUsageLogsByEquipment(Long equipmentId) {
        return usageLogRepository.findByEquipmentIdOrderByLoggedDateDesc(equipmentId)
                .stream()
                .map(UsageLogResponseDto::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public UsageLogResponseDto createUsageLog(UsageLogRequestDto request) {
        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + request.getEquipmentId()));

        UsageLog log = new UsageLog(
                equipment,
                request.getFuelOrPowerUnits(),
                request.getCost(),
                request.getLoggedDate()
        );

        UsageLog saved = usageLogRepository.save(log);
        return new UsageLogResponseDto(saved);
    }

    @Transactional
    public void deleteUsageLog(Long id) {
        if (!usageLogRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usage log not found with id: " + id);
        }
        usageLogRepository.deleteById(id);
    }
}
