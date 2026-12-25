package com.equipflow.dto;

import java.math.BigDecimal;
import java.util.Map;

public class DashboardStatsDto {

    private long availableEquipmentCount;
    private long totalEquipmentCount;
    private long operatorsOnDutyCount;
    private long totalOperatorsCount;
    private long activeRentalsCount;
    private long totalBookingsCount;
    private BigDecimal totalOperationalExpenses;
    private Map<String, Long> equipmentStatusDistribution;
    private Map<String, Long> bookingPipelineDistribution;

    public DashboardStatsDto() {
    }

    public long getAvailableEquipmentCount() {
        return availableEquipmentCount;
    }

    public void setAvailableEquipmentCount(long availableEquipmentCount) {
        this.availableEquipmentCount = availableEquipmentCount;
    }

    public long getTotalEquipmentCount() {
        return totalEquipmentCount;
    }

    public void setTotalEquipmentCount(long totalEquipmentCount) {
        this.totalEquipmentCount = totalEquipmentCount;
    }

    public long getOperatorsOnDutyCount() {
        return operatorsOnDutyCount;
    }

    public void setOperatorsOnDutyCount(long operatorsOnDutyCount) {
        this.operatorsOnDutyCount = operatorsOnDutyCount;
    }

    public long getTotalOperatorsCount() {
        return totalOperatorsCount;
    }

    public void setTotalOperatorsCount(long totalOperatorsCount) {
        this.totalOperatorsCount = totalOperatorsCount;
    }

    public long getActiveRentalsCount() {
        return activeRentalsCount;
    }

    public void setActiveRentalsCount(long activeRentalsCount) {
        this.activeRentalsCount = activeRentalsCount;
    }

    public long getTotalBookingsCount() {
        return totalBookingsCount;
    }

    public void setTotalBookingsCount(long totalBookingsCount) {
        this.totalBookingsCount = totalBookingsCount;
    }

    public BigDecimal getTotalOperationalExpenses() {
        return totalOperationalExpenses;
    }

    public void setTotalOperationalExpenses(BigDecimal totalOperationalExpenses) {
        this.totalOperationalExpenses = totalOperationalExpenses;
    }

    public Map<String, Long> getEquipmentStatusDistribution() {
        return equipmentStatusDistribution;
    }

    public void setEquipmentStatusDistribution(Map<String, Long> equipmentStatusDistribution) {
        this.equipmentStatusDistribution = equipmentStatusDistribution;
    }

    public Map<String, Long> getBookingPipelineDistribution() {
        return bookingPipelineDistribution;
    }

    public void setBookingPipelineDistribution(Map<String, Long> bookingPipelineDistribution) {
        this.bookingPipelineDistribution = bookingPipelineDistribution;
    }
}
