package com.equipflow.controller;

import com.equipflow.dto.BookingRequestDto;
import com.equipflow.dto.BookingResponseDto;
import com.equipflow.dto.TrackingEventDto;
import com.equipflow.dto.UserDto;
import com.equipflow.service.AuthService;
import com.equipflow.service.BookingService;
import com.equipflow.service.TrackingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/bookings")
public class CustomerBookingController {

    private final BookingService bookingService;
    private final AuthService authService;
    private final TrackingService trackingService;

    public CustomerBookingController(BookingService bookingService, AuthService authService, TrackingService trackingService) {
        this.bookingService = bookingService;
        this.authService = authService;
        this.trackingService = trackingService;
    }

    @GetMapping
    public ResponseEntity<List<BookingResponseDto>> getMyBookings(Authentication authentication) {
        UserDto user = authService.getCurrentUser(authentication.getName());
        return ResponseEntity.ok(bookingService.getBookingsByCustomer(user.getId()));
    }

    @PostMapping
    public ResponseEntity<BookingResponseDto> createBooking(
            Authentication authentication,
            @Valid @RequestBody BookingRequestDto request) {
        UserDto user = authService.getCurrentUser(authentication.getName());
        BookingResponseDto created = bookingService.createBooking(request, user.getId());
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookingResponseDto> getBookingById(
            Authentication authentication,
            @PathVariable Long id) {
        UserDto user = authService.getCurrentUser(authentication.getName());
        BookingResponseDto booking = bookingService.getBookingById(id);
        if (!booking.getCustomerId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/{id}/timeline")
    public ResponseEntity<List<TrackingEventDto>> getBookingTimeline(
            Authentication authentication,
            @PathVariable Long id) {
        UserDto user = authService.getCurrentUser(authentication.getName());
        BookingResponseDto booking = bookingService.getBookingById(id);
        if (!booking.getCustomerId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(trackingService.getTrackingTimeline(id));
    }
}
