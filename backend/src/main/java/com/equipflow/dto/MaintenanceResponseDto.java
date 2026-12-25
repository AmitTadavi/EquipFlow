package com.equipflow.dto;

import com.equipflow.entity.Maintenance;
import com.equipflow.entity.MaintenanceStatus;

import java.math.BigDecimal;
import java.time.LocalDate;

public class MaintenanceResponseDto {

    private Long id;
    private Long equipmentId;
    private String equipmentSerialNumber;
    private String equipmentName;
    private String equipmentCategory;
    private String serviceType;
    private LocalDate scheduledDate;
    private BigDecimal cost;
    private MaintenanceStatus status;

    public MaintenanceResponseDto() {
    }

    public MaintenanceResponseDto(Maintenance maintenance) {
        this.id = maintenance.getId();
        if (maintenance.getEquipment() != null) {
            this.equipmentId = maintenance.getEquipment().getId();
            this.equipmentSerialNumber = maintenance.getEquipment().getSerialNumber();
            this.equipmentName = maintenance.getEquipment().getName();
            this.equipmentCategory = maintenance.getEquipment().getCategory();
        }
        this.serviceType = maintenance.getServiceType();
        this.scheduledDate = maintenance.getScheduledDate();
        this.cost = maintenance.getCost();
        this.status = maintenance.getStatus();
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

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public LocalDate getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(LocalDate scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public MaintenanceStatus getStatus() {
        return status;
    }

    public void setStatus(MaintenanceStatus status) {
        this.status = status;
    }
}
