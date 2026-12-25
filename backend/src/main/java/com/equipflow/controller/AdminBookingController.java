package com.equipflow.controller;

import com.equipflow.dto.BookingResponseDto;
import com.equipflow.dto.TrackingEventDto;
import com.equipflow.dto.UpdateBookingStatusRequestDto;
import com.equipflow.entity.BookingStatus;
import com.equipflow.service.BookingService;
import com.equipflow.service.TrackingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/bookings")
public class AdminBookingController {

    private final BookingService bookingService;
    private final TrackingService trackingService;

    public AdminBookingController(BookingService bookingService, TrackingService trackingService) {
        this.bookingService = bookingService;
        this.trackingService = trackingService;
    }

    @GetMapping
    public ResponseEntity<List<BookingResponseDto>> getAllBookings(
            @RequestParam(required = false) BookingStatus status) {
        return ResponseEntity.ok(bookingService.getAllBookings(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookingResponseDto> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<BookingResponseDto> updateBookingStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBookingStatusRequestDto request) {
        return ResponseEntity.ok(bookingService.updateBookingStatus(id, request));
    }

    @GetMapping("/{id}/timeline")
    public ResponseEntity<List<TrackingEventDto>> getBookingTimeline(@PathVariable Long id) {
        return ResponseEntity.ok(trackingService.getTrackingTimeline(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }
}
