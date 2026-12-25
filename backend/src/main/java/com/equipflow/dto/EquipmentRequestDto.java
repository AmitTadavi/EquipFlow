package com.equipflow.dto;

import com.equipflow.entity.EquipmentStatus;
import jakarta.validation.constraints.NotBlank;

public class EquipmentRequestDto {

    @NotBlank(message = "Serial number is required")
    private String serialNumber;

    @NotBlank(message = "Equipment name is required")
    private String name;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Capacity specification is required")
    private String capacitySpec;

    @NotBlank(message = "Depot location is required")
    private String depotLocation;

    private EquipmentStatus status = EquipmentStatus.AVAILABLE;

    public EquipmentRequestDto() {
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
