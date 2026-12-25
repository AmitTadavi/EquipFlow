package com.equipflow.service;

import com.equipflow.dto.EquipmentRequestDto;
import com.equipflow.dto.EquipmentResponseDto;
import com.equipflow.entity.Equipment;
import com.equipflow.entity.EquipmentStatus;
import com.equipflow.exception.ConflictException;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;

    public EquipmentService(EquipmentRepository equipmentRepository) {
        this.equipmentRepository = equipmentRepository;
    }

    public List<EquipmentResponseDto> getAllEquipment(String category, EquipmentStatus status) {
        List<Equipment> list;
        if (category != null && !category.isBlank()) {
            list = equipmentRepository.findByCategoryIgnoreCase(category.trim());
        } else if (status != null) {
            list = equipmentRepository.findByStatus(status);
        } else {
            list = equipmentRepository.findAll();
        }

        if (status != null && category != null && !category.isBlank()) {
            list = list.stream().filter(e -> e.getStatus() == status).collect(Collectors.toList());
        }

        return list.stream().map(EquipmentResponseDto::new).collect(Collectors.toList());
    }

    public EquipmentResponseDto getEquipmentById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
        return new EquipmentResponseDto(equipment);
    }

    @Transactional
    public EquipmentResponseDto createEquipment(EquipmentRequestDto request) {
        if (equipmentRepository.existsBySerialNumber(request.getSerialNumber().trim())) {
            throw new ConflictException("Equipment with serial number already exists: " + request.getSerialNumber());
        }

        Equipment equipment = new Equipment(
                request.getSerialNumber().trim(),
                request.getName().trim(),
                request.getCategory().trim(),
                request.getCapacitySpec().trim(),
                request.getDepotLocation().trim(),
                request.getStatus() != null ? request.getStatus() : EquipmentStatus.AVAILABLE
        );

        Equipment saved = equipmentRepository.save(equipment);
        return new EquipmentResponseDto(saved);
    }

    @Transactional
    public EquipmentResponseDto updateEquipment(Long id, EquipmentRequestDto request) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));

        String newSerial = request.getSerialNumber().trim();
        if (!equipment.getSerialNumber().equalsIgnoreCase(newSerial) && equipmentRepository.existsBySerialNumber(newSerial)) {
            throw new ConflictException("Equipment with serial number already exists: " + newSerial);
        }

        equipment.setSerialNumber(newSerial);
        equipment.setName(request.getName().trim());
        equipment.setCategory(request.getCategory().trim());
        equipment.setCapacitySpec(request.getCapacitySpec().trim());
        equipment.setDepotLocation(request.getDepotLocation().trim());
        if (request.getStatus() != null) {
            equipment.setStatus(request.getStatus());
        }

        Equipment updated = equipmentRepository.save(equipment);
        return new EquipmentResponseDto(updated);
    }

    @Transactional
    public EquipmentResponseDto updateStatus(Long id, EquipmentStatus status) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
        equipment.setStatus(status);
        Equipment updated = equipmentRepository.save(equipment);
        return new EquipmentResponseDto(updated);
    }

    @Transactional
    public void deleteEquipment(Long id) {
        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + id);
        }
        equipmentRepository.deleteById(id);
    }
}
