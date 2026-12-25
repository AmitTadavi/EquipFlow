package com.equipflow.dto;

import java.math.BigDecimal;
import java.util.List;

public class OperationalExpenseAnalyticsDto {

    private BigDecimal totalMaintenanceSpend;
    private BigDecimal totalFuelPowerSpend;
    private BigDecimal totalExpenses;
    private Double totalFuelPowerUnits;
    private List<CategoryExpenseDto> categoryExpenses;

    public OperationalExpenseAnalyticsDto() {
    }

    public static class CategoryExpenseDto {
        private String category;
        private BigDecimal maintenanceCost;
        private BigDecimal fuelCost;
        private BigDecimal totalCost;

        public CategoryExpenseDto() {
        }

        public CategoryExpenseDto(String category, BigDecimal maintenanceCost, BigDecimal fuelCost, BigDecimal totalCost) {
            this.category = category;
            this.maintenanceCost = maintenanceCost;
            this.fuelCost = fuelCost;
            this.totalCost = totalCost;
        }

        public String getCategory() {
            return category;
        }

        public void setCategory(String category) {
            this.category = category;
        }

        public BigDecimal getMaintenanceCost() {
            return maintenanceCost;
        }

        public void setMaintenanceCost(BigDecimal maintenanceCost) {
            this.maintenanceCost = maintenanceCost;
        }

        public BigDecimal getFuelCost() {
            return fuelCost;
        }

        public void setFuelCost(BigDecimal fuelCost) {
            this.fuelCost = fuelCost;
        }

        public BigDecimal getTotalCost() {
            return totalCost;
        }

        public void setTotalCost(BigDecimal totalCost) {
            this.totalCost = totalCost;
        }
    }

    public BigDecimal getTotalMaintenanceSpend() {
        return totalMaintenanceSpend;
    }

    public void setTotalMaintenanceSpend(BigDecimal totalMaintenanceSpend) {
        this.totalMaintenanceSpend = totalMaintenanceSpend;
    }

    public BigDecimal getTotalFuelPowerSpend() {
        return totalFuelPowerSpend;
    }

    public void setTotalFuelPowerSpend(BigDecimal totalFuelPowerSpend) {
        this.totalFuelPowerSpend = totalFuelPowerSpend;
    }

    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }

    public void setTotalExpenses(BigDecimal totalExpenses) {
        this.totalExpenses = totalExpenses;
    }

    public Double getTotalFuelPowerUnits() {
        return totalFuelPowerUnits;
    }

    public void setTotalFuelPowerUnits(Double totalFuelPowerUnits) {
        this.totalFuelPowerUnits = totalFuelPowerUnits;
    }

    public List<CategoryExpenseDto> getCategoryExpenses() {
        return categoryExpenses;
    }

    public void setCategoryExpenses(List<CategoryExpenseDto> categoryExpenses) {
        this.categoryExpenses = categoryExpenses;
    }
}
