package com.equipflow.dto;

import com.equipflow.entity.TrackingEvent;

import java.time.LocalDateTime;

public class TrackingEventDto {

    private Long id;
    private Long bookingId;
    private String statusLabel;
    private String remarks;
    private LocalDateTime timestamp;

    public TrackingEventDto() {
    }

    public TrackingEventDto(TrackingEvent event) {
        this.id = event.getId();
        if (event.getBooking() != null) {
            this.bookingId = event.getBooking().getId();
        }
        this.statusLabel = event.getStatusLabel();
        this.remarks = event.getRemarks();
        this.timestamp = event.getTimestamp();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getStatusLabel() {
        return statusLabel;
    }

    public void setStatusLabel(String statusLabel) {
        this.statusLabel = statusLabel;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
