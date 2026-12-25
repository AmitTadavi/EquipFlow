package com.equipflow.dto;

import com.equipflow.entity.Operator;
import com.equipflow.entity.OperatorStatus;

public class OperatorResponseDto {

    private Long id;
    private String fullName;
    private String licenseCertNo;
    private String phone;
    private int experienceYears;
    private OperatorStatus status;
    private Long userId;

    public OperatorResponseDto() {
    }

    public OperatorResponseDto(Operator operator) {
        this.id = operator.getId();
        this.fullName = operator.getFullName();
        this.licenseCertNo = operator.getLicenseCertNo();
        this.phone = operator.getPhone();
        this.experienceYears = operator.getExperienceYears();
        this.status = operator.getStatus();
        if (operator.getUser() != null) {
            this.userId = operator.getUser().getId();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
