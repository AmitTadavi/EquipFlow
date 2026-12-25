package com.equipflow.controller;

import com.equipflow.dto.MaintenanceRequestDto;
import com.equipflow.dto.MaintenanceResponseDto;
import com.equipflow.service.MaintenanceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/maintenance")
public class AdminMaintenanceController {

    private final MaintenanceService maintenanceService;

    public AdminMaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @GetMapping
    public ResponseEntity<List<MaintenanceResponseDto>> getAllMaintenance() {
        return ResponseEntity.ok(maintenanceService.getAllMaintenance());
    }

    @PostMapping
    public ResponseEntity<MaintenanceResponseDto> scheduleMaintenance(@Valid @RequestBody MaintenanceRequestDto request) {
        MaintenanceResponseDto scheduled = maintenanceService.scheduleMaintenance(request);
        return new ResponseEntity<>(scheduled, HttpStatus.CREATED);
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<MaintenanceResponseDto> completeMaintenance(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, BigDecimal> body) {
        BigDecimal finalCost = (body != null && body.containsKey("cost")) ? body.get("cost") : null;
        MaintenanceResponseDto completed = maintenanceService.completeMaintenance(id, finalCost);
        return ResponseEntity.ok(completed);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMaintenance(@PathVariable Long id) {
        maintenanceService.deleteMaintenance(id);
        return ResponseEntity.noContent().build();
    }
}
