package com.equipflow.controller;

import com.equipflow.dto.UsageLogRequestDto;
import com.equipflow.dto.UsageLogResponseDto;
import com.equipflow.service.UsageLogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/usage")
public class AdminUsageLogController {

    private final UsageLogService usageLogService;

    public AdminUsageLogController(UsageLogService usageLogService) {
        this.usageLogService = usageLogService;
    }

    @GetMapping
    public ResponseEntity<List<UsageLogResponseDto>> getAllUsageLogs() {
        return ResponseEntity.ok(usageLogService.getAllUsageLogs());
    }

    @GetMapping("/equipment/{equipmentId}")
    public ResponseEntity<List<UsageLogResponseDto>> getUsageLogsByEquipment(@PathVariable Long equipmentId) {
        return ResponseEntity.ok(usageLogService.getUsageLogsByEquipment(equipmentId));
    }

    @PostMapping
    public ResponseEntity<UsageLogResponseDto> createUsageLog(@Valid @RequestBody UsageLogRequestDto request) {
        UsageLogResponseDto created = usageLogService.createUsageLog(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUsageLog(@PathVariable Long id) {
        usageLogService.deleteUsageLog(id);
        return ResponseEntity.noContent().build();
    }
}
