package com.equipflow.dto;

import com.equipflow.entity.Booking;
import com.equipflow.entity.BookingStatus;

import java.time.LocalDateTime;

public class BookingResponseDto {

    private Long id;
    private String trackingCode;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private String equipmentCategory;
    private String siteAddress;
    private int durationDays;
    private String cargoOrProjectNotes;
    private BookingStatus status;
    private LocalDateTime createdAt;

    public BookingResponseDto() {
    }

    public BookingResponseDto(Booking booking) {
        this.id = booking.getId();
        this.trackingCode = booking.getTrackingCode();
        if (booking.getCustomer() != null) {
            this.customerId = booking.getCustomer().getId();
            this.customerName = booking.getCustomer().getFullName();
            this.customerEmail = booking.getCustomer().getEmail();
        }
        this.equipmentCategory = booking.getEquipmentCategory();
        this.siteAddress = booking.getSiteAddress();
        this.durationDays = booking.getDurationDays();
        this.cargoOrProjectNotes = booking.getCargoOrProjectNotes();
        this.status = booking.getStatus();
        this.createdAt = booking.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTrackingCode() {
        return trackingCode;
    }

    public void setTrackingCode(String trackingCode) {
        this.trackingCode = trackingCode;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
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

    public BookingStatus getStatus() {
        return status;
    }

    public void setStatus(BookingStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
