package com.equipflow.controller;

import com.equipflow.dto.EquipmentRequestDto;
import com.equipflow.dto.EquipmentResponseDto;
import com.equipflow.entity.EquipmentStatus;
import com.equipflow.service.EquipmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/equipment")
public class AdminEquipmentController {

    private final EquipmentService equipmentService;

    public AdminEquipmentController(EquipmentService equipmentService) {
        this.equipmentService = equipmentService;
    }

    @GetMapping
    public ResponseEntity<List<EquipmentResponseDto>> getAllEquipment(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) EquipmentStatus status) {
        return ResponseEntity.ok(equipmentService.getAllEquipment(category, status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EquipmentResponseDto> getEquipmentById(@PathVariable Long id) {
        return ResponseEntity.ok(equipmentService.getEquipmentById(id));
    }

    @PostMapping
    public ResponseEntity<EquipmentResponseDto> createEquipment(@Valid @RequestBody EquipmentRequestDto request) {
        EquipmentResponseDto created = equipmentService.createEquipment(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EquipmentResponseDto> updateEquipment(
            @PathVariable Long id,
            @Valid @RequestBody EquipmentRequestDto request) {
        return ResponseEntity.ok(equipmentService.updateEquipment(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<EquipmentResponseDto> updateStatus(
            @PathVariable Long id,
            @RequestParam EquipmentStatus status) {
        return ResponseEntity.ok(equipmentService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable Long id) {
        equipmentService.deleteEquipment(id);
        return ResponseEntity.noContent().build();
    }
}
