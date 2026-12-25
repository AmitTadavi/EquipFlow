package com.equipflow.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class BookingRequestDto {

    @NotBlank(message = "Equipment category is required")
    private String equipmentCategory;

    @NotBlank(message = "Site address is required")
    private String siteAddress;

    @Min(value = 1, message = "Duration must be at least 1 day")
    private int durationDays;

    private String cargoOrProjectNotes;

    public BookingRequestDto() {
    }

    public String getEquipmentCategory() {
        return equipmentCategory;
    }

    public void setEquipmentCategory(String equipmentCategory) {
        this.equipmentCategory = equipmentCategory;
    }

    public String getSiteAddress() {
        return siteAddress;
    }

    public void setSiteAddress(String siteAddress) {
        this.siteAddress = siteAddress;
    }

    public int getDurationDays() {
        return durationDays;
    }

    public void setDurationDays(int durationDays) {
        this.durationDays = durationDays;
    }

    public String getCargoOrProjectNotes() {
        return cargoOrProjectNotes;
    }

    public void setCargoOrProjectNotes(String cargoOrProjectNotes) {
        this.cargoOrProjectNotes = cargoOrProjectNotes;
    }
}
