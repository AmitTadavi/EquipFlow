package com.equipflow.service;

import com.equipflow.dto.DashboardStatsDto;
import com.equipflow.dto.OperationalExpenseAnalyticsDto;
import com.equipflow.entity.AssignmentStatus;
import com.equipflow.entity.BookingStatus;
import com.equipflow.entity.Equipment;
import com.equipflow.entity.EquipmentStatus;
import com.equipflow.entity.Maintenance;
import com.equipflow.entity.OperatorStatus;
import com.equipflow.entity.UsageLog;
import com.equipflow.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class AnalyticsService {

    private final EquipmentRepository equipmentRepository;
    private final OperatorRepository operatorRepository;
    private final BookingRepository bookingRepository;
    private final AssignmentRepository assignmentRepository;
    private final MaintenanceRepository maintenanceRepository;
    private final UsageLogRepository usageLogRepository;

    public AnalyticsService(EquipmentRepository equipmentRepository,
                            OperatorRepository operatorRepository,
                            BookingRepository bookingRepository,
                            AssignmentRepository assignmentRepository,
                            MaintenanceRepository maintenanceRepository,
                            UsageLogRepository usageLogRepository) {
        this.equipmentRepository = equipmentRepository;
        this.operatorRepository = operatorRepository;
        this.bookingRepository = bookingRepository;
        this.assignmentRepository = assignmentRepository;
        this.maintenanceRepository = maintenanceRepository;
        this.usageLogRepository = usageLogRepository;
    }

    public DashboardStatsDto getDashboardStats() {
        DashboardStatsDto stats = new DashboardStatsDto();

        stats.setAvailableEquipmentCount(equipmentRepository.countByStatus(EquipmentStatus.AVAILABLE));
        stats.setTotalEquipmentCount(equipmentRepository.count());

        stats.setOperatorsOnDutyCount(operatorRepository.countByStatus(OperatorStatus.ON_DUTY));
        stats.setTotalOperatorsCount(operatorRepository.count());

        stats.setActiveRentalsCount(assignmentRepository.countByStatus(AssignmentStatus.ACTIVE));
        stats.setTotalBookingsCount(bookingRepository.count());

        BigDecimal maintSpend = maintenanceRepository.sumTotalCompletedCost();
        BigDecimal usageSpend = usageLogRepository.sumTotalCost();
        stats.setTotalOperationalExpenses((maintSpend != null ? maintSpend : BigDecimal.ZERO)
                .add(usageSpend != null ? usageSpend : BigDecimal.ZERO));

        // Equipment status distribution
        Map<String, Long> equipDist = new LinkedHashMap<>();
        equipDist.put("AVAILABLE", equipmentRepository.countByStatus(EquipmentStatus.AVAILABLE));
        equipDist.put("DEPLOYED", equipmentRepository.countByStatus(EquipmentStatus.DEPLOYED));
        equipDist.put("MAINTENANCE", equipmentRepository.countByStatus(EquipmentStatus.MAINTENANCE));
        stats.setEquipmentStatusDistribution(equipDist);

        // Booking pipeline distribution
        Map<String, Long> bookingDist = new LinkedHashMap<>();
        bookingDist.put("PENDING", bookingRepository.countByStatus(BookingStatus.PENDING));
        bookingDist.put("ASSIGNED", bookingRepository.countByStatus(BookingStatus.ASSIGNED));
        bookingDist.put("IN_TRANSIT", bookingRepository.countByStatus(BookingStatus.IN_TRANSIT));
        bookingDist.put("ACTIVE", bookingRepository.countByStatus(BookingStatus.ACTIVE));
        bookingDist.put("COMPLETED", bookingRepository.countByStatus(BookingStatus.COMPLETED));
        stats.setBookingPipelineDistribution(bookingDist);

        return stats;
    }

    public OperationalExpenseAnalyticsDto getOperationalExpenseAnalytics() {
        OperationalExpenseAnalyticsDto dto = new OperationalExpenseAnalyticsDto();

        BigDecimal maintSpend = maintenanceRepository.sumTotalCompletedCost();
        if (maintSpend == null) maintSpend = BigDecimal.ZERO;
        dto.setTotalMaintenanceSpend(maintSpend);

        BigDecimal usageSpend = usageLogRepository.sumTotalCost();
        if (usageSpend == null) usageSpend = BigDecimal.ZERO;
        dto.setTotalFuelPowerSpend(usageSpend);

        dto.setTotalExpenses(maintSpend.add(usageSpend));

        Double units = usageLogRepository.sumTotalUnits();
        dto.setTotalFuelPowerUnits(units != null ? units : 0.0);

        // Group by category
        Map<String, BigDecimal> catMaint = new HashMap<>();
        Map<String, BigDecimal> catUsage = new HashMap<>();
        Set<String> categories = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);

        List<Maintenance> maints = maintenanceRepository.findAll();
        for (Maintenance m : maints) {
            Equipment eq = m.getEquipment();
            String cat = (eq != null && eq.getCategory() != null) ? eq.getCategory() : "General";
            categories.add(cat);
            catMaint.put(cat, catMaint.getOrDefault(cat, BigDecimal.ZERO).add(m.getCost() != null ? m.getCost() : BigDecimal.ZERO));
        }

        List<UsageLog> logs = usageLogRepository.findAll();
        for (UsageLog u : logs) {
            Equipment eq = u.getEquipment();
            String cat = (eq != null && eq.getCategory() != null) ? eq.getCategory() : "General";
            categories.add(cat);
            catUsage.put(cat, catUsage.getOrDefault(cat, BigDecimal.ZERO).add(u.getCost() != null ? u.getCost() : BigDecimal.ZERO));
        }

        // Add any categories from equipment table even if 0 expenses yet
        List<Equipment> allEquip = equipmentRepository.findAll();
        for (Equipment eq : allEquip) {
            if (eq.getCategory() != null) {
                categories.add(eq.getCategory());
            }
        }

        List<OperationalExpenseAnalyticsDto.CategoryExpenseDto> catDtos = new ArrayList<>();
        for (String cat : categories) {
            BigDecimal mCost = catMaint.getOrDefault(cat, BigDecimal.ZERO);
            BigDecimal uCost = catUsage.getOrDefault(cat, BigDecimal.ZERO);
            catDtos.add(new OperationalExpenseAnalyticsDto.CategoryExpenseDto(cat, mCost, uCost, mCost.add(uCost)));
        }

        dto.setCategoryExpenses(catDtos);
        return dto;
    }
}
