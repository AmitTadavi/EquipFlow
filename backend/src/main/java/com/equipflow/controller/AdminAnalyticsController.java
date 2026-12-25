package com.equipflow.controller;

import com.equipflow.dto.DashboardStatsDto;
import com.equipflow.dto.OperationalExpenseAnalyticsDto;
import com.equipflow.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/analytics")
public class AdminAnalyticsController {

    private final AnalyticsService analyticsService;

    public AdminAnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(analyticsService.getDashboardStats());
    }

    @GetMapping("/expenses")
    public ResponseEntity<OperationalExpenseAnalyticsDto> getOperationalExpenseAnalytics() {
        return ResponseEntity.ok(analyticsService.getOperationalExpenseAnalytics());
    }
}
