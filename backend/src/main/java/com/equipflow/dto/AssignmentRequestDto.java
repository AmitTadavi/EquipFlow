package com.equipflow.dto;

import jakarta.validation.constraints.NotNull;

public class AssignmentRequestDto {

    @NotNull(message = "Booking ID is required")
    private Long bookingId;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;

    @NotNull(message = "Operator ID is required")
    private Long operatorId;

    public AssignmentRequestDto() {
    }

    public AssignmentRequestDto(Long bookingId, Long equipmentId, Long operatorId) {
        this.bookingId = bookingId;
        this.equipmentId = equipmentId;
        this.operatorId = operatorId;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public Long getEquipmentId() {
        return equipmentId;
    }

    public void setEquipmentId(Long equipmentId) {
        this.equipmentId = equipmentId;
    }

    public Long getOperatorId() {
        return operatorId;
    }

    public void setOperatorId(Long operatorId) {
        this.operatorId = operatorId;
    }
}
