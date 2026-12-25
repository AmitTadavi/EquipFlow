package com.equipflow.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public class UsageLogRequestDto {

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;

    @NotNull(message = "Fuel or power units is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Fuel/power units must be greater than 0")
    private Double fuelOrPowerUnits;

    @NotNull(message = "Cost is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "Cost cannot be negative")
    private BigDecimal cost;

    private LocalDate loggedDate = LocalDate.now();

    public UsageLogRequestDto() {
    }

    public Long getEquipmentId() {
        return equipmentId;
    }

    public void setEquipmentId(Long equipmentId) {
        this.equipmentId = equipmentId;
    }

    public Double getFuelOrPowerUnits() {
        return fuelOrPowerUnits;
    }

    public void setFuelOrPowerUnits(Double fuelOrPowerUnits) {
        this.fuelOrPowerUnits = fuelOrPowerUnits;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public LocalDate getLoggedDate() {
        return loggedDate;
    }

    public void setLoggedDate(LocalDate loggedDate) {
        this.loggedDate = loggedDate;
    }
}
