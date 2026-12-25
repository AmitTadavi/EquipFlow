package com.equipflow.dto;

import com.equipflow.entity.OperatorStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class OperatorRequestDto {

    @NotBlank(message = "Operator name is required")
    private String fullName;

    @NotBlank(message = "License / Certification number is required")
    private String licenseCertNo;

    @NotBlank(message = "Phone number is required")
    private String phone;

    @Min(value = 0, message = "Experience years cannot be negative")
    private int experienceYears;

    private OperatorStatus status = OperatorStatus.AVAILABLE;

    private Long userId;

    public OperatorRequestDto() {
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getLicenseCertNo() {
        return licenseCertNo;
    }

    public void setLicenseCertNo(String licenseCertNo) {
        this.licenseCertNo = licenseCertNo;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public int getExperienceYears() {
        return experienceYears;
    }

    public void setExperienceYears(int experienceYears) {
        this.experienceYears = experienceYears;
    }

    public OperatorStatus getStatus() {
        return status;
    }

    public void setStatus(OperatorStatus status) {
        this.status = status;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
