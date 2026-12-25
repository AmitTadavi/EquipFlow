package com.equipflow.controller;

import com.equipflow.dto.OperatorRequestDto;
import com.equipflow.dto.OperatorResponseDto;
import com.equipflow.entity.OperatorStatus;
import com.equipflow.service.OperatorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/operators")
public class AdminOperatorController {

    private final OperatorService operatorService;

    public AdminOperatorController(OperatorService operatorService) {
        this.operatorService = operatorService;
    }

    @GetMapping
    public ResponseEntity<List<OperatorResponseDto>> getAllOperators(
            @RequestParam(required = false) OperatorStatus status) {
        return ResponseEntity.ok(operatorService.getAllOperators(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OperatorResponseDto> getOperatorById(@PathVariable Long id) {
        return ResponseEntity.ok(operatorService.getOperatorById(id));
    }

    @PostMapping
    public ResponseEntity<OperatorResponseDto> createOperator(@Valid @RequestBody OperatorRequestDto request) {
        OperatorResponseDto created = operatorService.createOperator(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OperatorResponseDto> updateOperator(
            @PathVariable Long id,
            @Valid @RequestBody OperatorRequestDto request) {
        return ResponseEntity.ok(operatorService.updateOperator(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<OperatorResponseDto> updateStatus(
            @PathVariable Long id,
            @RequestParam OperatorStatus status) {
        return ResponseEntity.ok(operatorService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOperator(@PathVariable Long id) {
        operatorService.deleteOperator(id);
        return ResponseEntity.noContent().build();
    }
}
