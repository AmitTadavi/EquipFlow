package com.equipflow.dto;

import com.equipflow.entity.Equipment;
import com.equipflow.entity.EquipmentStatus;

public class EquipmentResponseDto {

    private Long id;
    private String serialNumber;
    private String name;
    private String category;
    private String capacitySpec;
    private String depotLocation;
    private EquipmentStatus status;

    public EquipmentResponseDto() {
    }

    public EquipmentResponseDto(Equipment equipment) {
        this.id = equipment.getId();
        this.serialNumber = equipment.getSerialNumber();
        this.name = equipment.getName();
        this.category = equipment.getCategory();
        this.capacitySpec = equipment.getCapacitySpec();
        this.depotLocation = equipment.getDepotLocation();
        this.status = equipment.getStatus();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCapacitySpec() {
        return capacitySpec;
    }

    public void setCapacitySpec(String capacitySpec) {
        this.capacitySpec = capacitySpec;
    }

    public String getDepotLocation() {
        return depotLocation;
    }

    public void setDepotLocation(String depotLocation) {
        this.depotLocation = depotLocation;
    }

    public EquipmentStatus getStatus() {
        return status;
    }

    public void setStatus(EquipmentStatus status) {
        this.status = status;
    }
}
