package com.equipflow.controller;

import com.equipflow.dto.PublicTrackingResponseDto;
import com.equipflow.service.TrackingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tracking")
public class TrackingController {

    private final TrackingService trackingService;

    public TrackingController(TrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @GetMapping("/{trackingCode}")
    public ResponseEntity<PublicTrackingResponseDto> getTrackingDetails(@PathVariable String trackingCode) {
        PublicTrackingResponseDto response = trackingService.getPublicTracking(trackingCode);
        return ResponseEntity.ok(response);
    }
}
