package com.equipflow.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "usage_logs")
public class UsageLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;

    @Column(nullable = false)
    private Double fuelOrPowerUnits = 0.0;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal cost = BigDecimal.ZERO;

    @Column(nullable = false)
    private LocalDate loggedDate = LocalDate.now();

    public UsageLog() {
    }

    public UsageLog(Equipment equipment, Double fuelOrPowerUnits, BigDecimal cost, LocalDate loggedDate) {
        this.equipment = equipment;
        this.fuelOrPowerUnits = fuelOrPowerUnits != null ? fuelOrPowerUnits : 0.0;
        this.cost = cost != null ? cost : BigDecimal.ZERO;
        this.loggedDate = loggedDate != null ? loggedDate : LocalDate.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Equipment getEquipment() {
        return equipment;
    }

    public void setEquipment(Equipment equipment) {
        this.equipment = equipment;
    }

    public Double getFuelOrPowerUnits() {
        return fuelOrPowerUnits;
    }

    public void setFuelOrPowerUnits(Double fuelOrPowerUnits) {
        this.fuelOrPowerUnits = fuelOrPowerUnits;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public LocalDate getLoggedDate() {
        return loggedDate;
    }

    public void setLoggedDate(LocalDate loggedDate) {
        this.loggedDate = loggedDate;
    }
}
