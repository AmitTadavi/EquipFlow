package com.equipflow.dto;

import com.equipflow.entity.Assignment;
import com.equipflow.entity.AssignmentStatus;

import java.time.LocalDateTime;

public class AssignmentResponseDto {

    private Long id;
    private Long bookingId;
    private String trackingCode;
    private String siteAddress;
    private Long equipmentId;
    private String equipmentSerialNumber;
    private String equipmentName;
    private String equipmentCategory;
    private Long operatorId;
    private String operatorName;
    private String operatorPhone;
    private LocalDateTime assignedDate;
    private AssignmentStatus status;

    public AssignmentResponseDto() {
    }

    public AssignmentResponseDto(Assignment assignment) {
        this.id = assignment.getId();
        if (assignment.getBooking() != null) {
            this.bookingId = assignment.getBooking().getId();
            this.trackingCode = assignment.getBooking().getTrackingCode();
            this.siteAddress = assignment.getBooking().getSiteAddress();
        }
        if (assignment.getEquipment() != null) {
            this.equipmentId = assignment.getEquipment().getId();
            this.equipmentSerialNumber = assignment.getEquipment().getSerialNumber();
            this.equipmentName = assignment.getEquipment().getName();
            this.equipmentCategory = assignment.getEquipment().getCategory();
        }
        if (assignment.getOperator() != null) {
            this.operatorId = assignment.getOperator().getId();
            this.operatorName = assignment.getOperator().getFullName();
            this.operatorPhone = assignment.getOperator().getPhone();
        }
        this.assignedDate = assignment.getAssignedDate();
        this.status = assignment.getStatus();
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

    public String getTrackingCode() {
        return trackingCode;
    }

    public void setTrackingCode(String trackingCode) {
        this.trackingCode = trackingCode;
    }

    public String getSiteAddress() {
        return siteAddress;
    }

    public void setSiteAddress(String siteAddress) {
        this.siteAddress = siteAddress;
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

    public Long getOperatorId() {
        return operatorId;
    }

    public void setOperatorId(Long operatorId) {
        this.operatorId = operatorId;
    }

    public String getOperatorName() {
        return operatorName;
    }

    public void setOperatorName(String operatorName) {
        this.operatorName = operatorName;
    }

    public String getOperatorPhone() {
        return operatorPhone;
    }

    public void setOperatorPhone(String operatorPhone) {
        this.operatorPhone = operatorPhone;
    }

    public LocalDateTime getAssignedDate() {
        return assignedDate;
    }

    public void setAssignedDate(LocalDateTime assignedDate) {
        this.assignedDate = assignedDate;
    }

    public AssignmentStatus getStatus() {
        return status;
    }

    public void setStatus(AssignmentStatus status) {
        this.status = status;
    }
}
