package com.equipflow.dto;

import com.equipflow.entity.BookingStatus;
import jakarta.validation.constraints.NotNull;

public class UpdateBookingStatusRequestDto {

    @NotNull(message = "New status is required")
    private BookingStatus status;

    private String remarks;

    public UpdateBookingStatusRequestDto() {
    }

    public BookingStatus getStatus() {
        return status;
    }

    public void setStatus(BookingStatus status) {
        this.status = status;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
