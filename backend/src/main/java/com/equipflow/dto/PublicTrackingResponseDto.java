package com.equipflow.dto;

import com.equipflow.entity.Booking;
import com.equipflow.entity.BookingStatus;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class PublicTrackingResponseDto {

    private String trackingCode;
    private String equipmentCategory;
    private String siteAddress;
    private int durationDays;
    private String cargoOrProjectNotes;
    private BookingStatus status;
    private LocalDateTime createdAt;
    private List<TrackingEventDto> timeline = new ArrayList<>();

    public PublicTrackingResponseDto() {
    }

    public PublicTrackingResponseDto(Booking booking, List<TrackingEventDto> timeline) {
        this.trackingCode = booking.getTrackingCode();
        this.equipmentCategory = booking.getEquipmentCategory();
        this.siteAddress = booking.getSiteAddress();
        this.durationDays = booking.getDurationDays();
        this.cargoOrProjectNotes = booking.getCargoOrProjectNotes();
        this.status = booking.getStatus();
        this.createdAt = booking.getCreatedAt();
        this.timeline = timeline != null ? timeline : new ArrayList<>();
    }

    public String getTrackingCode() {
        return trackingCode;
    }

    public void setTrackingCode(String trackingCode) {
        this.trackingCode = trackingCode;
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

    public List<TrackingEventDto> getTimeline() {
        return timeline;
    }

    public void setTimeline(List<TrackingEventDto> timeline) {
        this.timeline = timeline;
    }
}
