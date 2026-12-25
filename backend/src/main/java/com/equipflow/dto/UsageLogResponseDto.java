package com.equipflow.dto;

import com.equipflow.entity.UsageLog;

import java.math.BigDecimal;
import java.time.LocalDate;

public class UsageLogResponseDto {

    private Long id;
    private Long equipmentId;
    private String equipmentSerialNumber;
    private String equipmentName;
    private String equipmentCategory;
    private Double fuelOrPowerUnits;
    private BigDecimal cost;
    private LocalDate loggedDate;

    public UsageLogResponseDto() {
    }

    public UsageLogResponseDto(UsageLog log) {
        this.id = log.getId();
        if (log.getEquipment() != null) {
            this.equipmentId = log.getEquipment().getId();
            this.equipmentSerialNumber = log.getEquipment().getSerialNumber();
            this.equipmentName = log.getEquipment().getName();
            this.equipmentCategory = log.getEquipment().getCategory();
        }
        this.fuelOrPowerUnits = log.getFuelOrPowerUnits();
        this.cost = log.getCost();
        this.loggedDate = log.getLoggedDate();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getEquipmentId() {
        return equipmentId;
    }

    public void setEquipmentId(Long equipmentId) {
        this.equipmentId = equipmentId;
    }

    public String getEquipmentSerialNumber() {
        return equipmentSerialNumber;
    }

    public void setEquipmentSerialNumber(String equipmentSerialNumber) {
        this.equipmentSerialNumber = equipmentSerialNumber;
    }

    public String getEquipmentName() {
        return equipmentName;
    }

    public void setEquipmentName(String equipmentName) {
        this.equipmentName = equipmentName;
    }

    public String getEquipmentCategory() {
        return equipmentCategory;
    }

    public void setEquipmentCategory(String equipmentCategory) {
        this.equipmentCategory = equipmentCategory;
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
