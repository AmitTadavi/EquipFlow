package com.equipflow.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tracking_events")
public class TrackingEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @Column(nullable = false, length = 50)
    private String statusLabel;

    @Column(nullable = false, length = 500)
    private String remarks;

    @Column(nullable = false)
    private LocalDateTime timestamp = LocalDateTime.now();

    public TrackingEvent() {
    }

    public TrackingEvent(Booking booking, String statusLabel, String remarks) {
        this.booking = booking;
        this.statusLabel = statusLabel;
        this.remarks = remarks;
        this.timestamp = LocalDateTime.now();
    }

    public TrackingEvent(Booking booking, String statusLabel, String remarks, LocalDateTime timestamp) {
        this.booking = booking;
        this.statusLabel = statusLabel;
        this.remarks = remarks;
        this.timestamp = timestamp != null ? timestamp : LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Booking getBooking() {
        return booking;
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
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
