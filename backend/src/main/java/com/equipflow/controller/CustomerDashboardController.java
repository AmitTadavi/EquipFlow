package com.equipflow.controller;

import com.equipflow.dto.UserDto;
import com.equipflow.entity.BookingStatus;
import com.equipflow.repository.BookingRepository;
import com.equipflow.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/customer/dashboard")
public class CustomerDashboardController {

    private final BookingRepository bookingRepository;
    private final AuthService authService;

    public CustomerDashboardController(BookingRepository bookingRepository, AuthService authService) {
        this.bookingRepository = bookingRepository;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getCustomerDashboardStats(Authentication authentication) {
        UserDto user = authService.getCurrentUser(authentication.getName());
        Long customerId = user.getId();

        Map<String, Object> stats = new HashMap<>();
        long total = bookingRepository.countByCustomerId(customerId);
        long pending = bookingRepository.countByCustomerIdAndStatus(customerId, BookingStatus.PENDING);
        long assigned = bookingRepository.countByCustomerIdAndStatus(customerId, BookingStatus.ASSIGNED);
        long inTransit = bookingRepository.countByCustomerIdAndStatus(customerId, BookingStatus.IN_TRANSIT);
        long active = bookingRepository.countByCustomerIdAndStatus(customerId, BookingStatus.ACTIVE);
        long completed = bookingRepository.countByCustomerIdAndStatus(customerId, BookingStatus.COMPLETED);

        stats.put("totalBookings", total);
        stats.put("pendingBookings", pending);
        stats.put("activeRentals", assigned + inTransit + active);
        stats.put("completedRentals", completed);

        return ResponseEntity.ok(stats);
    }
}
