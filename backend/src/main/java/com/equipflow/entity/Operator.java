package com.equipflow.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "operators")
public class Operator {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, unique = true, length = 50)
    private String licenseCertNo;

    @Column(nullable = false, length = 30)
    private String phone;

    @Column(nullable = false)
    private int experienceYears;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private OperatorStatus status = OperatorStatus.AVAILABLE;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = true)
    private User user;

    public Operator() {
    }

    public Operator(String fullName, String licenseCertNo, String phone, int experienceYears, OperatorStatus status, User user) {
        this.fullName = fullName;
        this.licenseCertNo = licenseCertNo;
        this.phone = phone;
        this.experienceYears = experienceYears;
        this.status = status != null ? status : OperatorStatus.AVAILABLE;
        this.user = user;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}
