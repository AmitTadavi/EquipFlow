package com.equipflow.controller;

import com.equipflow.dto.AssignmentRequestDto;
import com.equipflow.dto.AssignmentResponseDto;
import com.equipflow.service.AssignmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/assignments")
public class AdminAssignmentController {

    private final AssignmentService assignmentService;

    public AdminAssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public ResponseEntity<List<AssignmentResponseDto>> getAllAssignments() {
        return ResponseEntity.ok(assignmentService.getAllAssignments());
    }

    @GetMapping("/active")
    public ResponseEntity<List<AssignmentResponseDto>> getActiveAssignments() {
        return ResponseEntity.ok(assignmentService.getActiveAssignments());
    }

    @PostMapping
    public ResponseEntity<AssignmentResponseDto> createAssignment(@Valid @RequestBody AssignmentRequestDto request) {
        AssignmentResponseDto created = assignmentService.createAssignment(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<AssignmentResponseDto> completeAssignment(@PathVariable Long id) {
        AssignmentResponseDto completed = assignmentService.completeAssignment(id);
        return ResponseEntity.ok(completed);
    }
}
