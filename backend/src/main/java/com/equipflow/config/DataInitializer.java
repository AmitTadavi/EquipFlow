package com.equipflow.config;

import com.equipflow.entity.*;
import com.equipflow.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final EquipmentRepository equipmentRepository;
    private final OperatorRepository operatorRepository;
    private final BookingRepository bookingRepository;
    private final AssignmentRepository assignmentRepository;
    private final TrackingEventRepository trackingEventRepository;
    private final MaintenanceRepository maintenanceRepository;
    private final UsageLogRepository usageLogRepository;
    private final PasswordEncoder passwordEncoder;
    private final boolean seedEnabled;
    private final String seedAdminEmail;
    private final String seedAdminPassword;
    private final String seedCustomerEmail;
    private final String seedCustomerPassword;

    public DataInitializer(UserRepository userRepository,
                           EquipmentRepository equipmentRepository,
                           OperatorRepository operatorRepository,
                           BookingRepository bookingRepository,
                           AssignmentRepository assignmentRepository,
                           TrackingEventRepository trackingEventRepository,
                           MaintenanceRepository maintenanceRepository,
                           UsageLogRepository usageLogRepository,
                           PasswordEncoder passwordEncoder,
                           @Value("${equipflow.seed.enabled:false}") boolean seedEnabled,
                           @Value("${equipflow.seed.admin-email:admin@equipflow.com}") String seedAdminEmail,
                           @Value("${equipflow.seed.admin-password:}") String seedAdminPassword,
                           @Value("${equipflow.seed.customer-email:customer@equipflow.com}") String seedCustomerEmail,
                           @Value("${equipflow.seed.customer-password:}") String seedCustomerPassword) {
        this.userRepository = userRepository;
        this.equipmentRepository = equipmentRepository;
        this.operatorRepository = operatorRepository;
        this.bookingRepository = bookingRepository;
        this.assignmentRepository = assignmentRepository;
        this.trackingEventRepository = trackingEventRepository;
        this.maintenanceRepository = maintenanceRepository;
        this.usageLogRepository = usageLogRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedEnabled = seedEnabled;
        this.seedAdminEmail = seedAdminEmail;
        this.seedAdminPassword = seedAdminPassword;
        this.seedCustomerEmail = seedCustomerEmail;
        this.seedCustomerPassword = seedCustomerPassword;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            log.info("EquipFlow demo seeding is disabled (set EQUIPFLOW_SEED_ENABLED=true to enable).");
            return;
        }
        if (seedAdminPassword.isBlank() || seedCustomerPassword.isBlank()) {
            log.warn("SEED_ADMIN_PASSWORD or SEED_CUSTOMER_PASSWORD is empty. Skipping demo seeding.");
            return;
        }
        if (userRepository.count() > 0) {
            log.info("Database already initialized with users. Skipping DataInitializer.");
            return;
        }

        log.info("Seeding initial data for EquipFlow enterprise system...");

        // 1. Users
        User admin = new User(
                "EquipFlow Admin",
                seedAdminEmail,
                passwordEncoder.encode(seedAdminPassword),
                Role.ADMIN
        );
        admin = userRepository.save(admin);

        User customer = new User(
                "Apex Infrastructure Ltd (Customer)",
                seedCustomerEmail,
                passwordEncoder.encode(seedCustomerPassword),
                Role.CUSTOMER
        );
        customer = userRepository.save(customer);

        // 2. Equipment (5 realistic units)
        Equipment eq1 = new Equipment(
                "EQ-CAT-101",
                "Caterpillar 320 GC Hydraulic Excavator",
                "Excavator",
                "20-Ton Operating Weight, 1.2 m³ Bucket",
                "Depot A - North Bay",
                EquipmentStatus.DEPLOYED
        );
        eq1 = equipmentRepository.save(eq1);

        Equipment eq2 = new Equipment(
                "EQ-GEN-204",
                "Cummins QSK60 500kVA Industrial Generator",
                "Generator",
                "500 kVA / 400 kW, 3-Phase 480V Silent Enclosure",
                "Depot B - Central Hub",
                EquipmentStatus.AVAILABLE
        );
        eq2 = equipmentRepository.save(eq2);

        Equipment eq3 = new Equipment(
                "EQ-MED-305",
                "Siemens Magnetom Aera Mobile MRI Scanner",
                "Medical Scanner",
                "1.5T Tim+Dot System, Custom Shielded Trailer",
                "Depot C - Metro Tech",
                EquipmentStatus.AVAILABLE
        );
        eq3 = equipmentRepository.save(eq3);

        Equipment eq4 = new Equipment(
                "EQ-AV-412",
                "Christie Boxer 4K30 Laser Projector Rig",
                "AV Rig",
                "30,000 Lumens 4K, Dual Lamp Omnidirectional Rig",
                "Depot B - Central Hub",
                EquipmentStatus.MAINTENANCE
        );
        eq4 = equipmentRepository.save(eq4);

        Equipment eq5 = new Equipment(
                "EQ-KOM-509",
                "Komatsu WA380-8 Heavy Wheel Loader",
                "Wheel Loader",
                "3.4 m³ Bucket, 191 HP Tier 4 Final Engine",
                "Depot A - North Bay",
                EquipmentStatus.AVAILABLE
        );
        eq5 = equipmentRepository.save(eq5);

        // 3. Operators (4 certified operators)
        Operator op1 = new Operator(
                "Marcus Vance",
                "LIC-HE-89211",
                "+1 (555) 234-8901",
                8,
                OperatorStatus.ON_DUTY,
                null
        );
        op1 = operatorRepository.save(op1);

        Operator op2 = new Operator(
                "Elena Rostova",
                "LIC-PW-44120",
                "+1 (555) 781-9923",
                6,
                OperatorStatus.AVAILABLE,
                null
        );
        op2 = operatorRepository.save(op2);

        Operator op3 = new Operator(
                "David Chen",
                "LIC-MD-11984",
                "+1 (555) 612-3409",
                11,
                OperatorStatus.AVAILABLE,
                null
        );
        op3 = operatorRepository.save(op3);

        Operator op4 = new Operator(
                "Sarah Jenkins",
                "LIC-RG-55201",
                "+1 (555) 443-8871",
                5,
                OperatorStatus.AVAILABLE,
                null
        );
        op4 = operatorRepository.save(op4);

        // 4. Bookings & Tracking Events (3 sample bookings)
        // Booking 1: ASSIGNED
        Booking b1 = new Booking(
                "EQ-849201",
                customer,
                "Excavator",
                "450 Industrial Parkway, Sector 4, Metro City",
                14,
                "Deep foundation excavation for commercial warehouse complex",
                BookingStatus.ASSIGNED
        );
        b1 = bookingRepository.save(b1);

        TrackingEvent te1_1 = new TrackingEvent(
                b1,
                "BOOKING_CREATED",
                "Rental request submitted by customer for Excavator. Awaiting depot dispatch.",
                LocalDateTime.now().minusDays(2)
        );
        trackingEventRepository.save(te1_1);

        TrackingEvent te1_2 = new TrackingEvent(
                b1,
                "DISPATCHED",
                "Dispatched Caterpillar 320 GC (EQ-CAT-101) with certified operator Marcus Vance.",
                LocalDateTime.now().minusDays(1).minusHours(4)
        );
        trackingEventRepository.save(te1_2);

        // Assignment for Booking 1
        Assignment assign1 = new Assignment(b1, eq1, op1, AssignmentStatus.ACTIVE);
        assign1.setAssignedDate(LocalDateTime.now().minusDays(1).minusHours(4));
        assignmentRepository.save(assign1);

        // Booking 2: PENDING
        Booking b2 = new Booking(
                "EQ-312940",
                customer,
                "Generator",
                "Highland Medical Center, 1200 Health Blvd, Wing B",
                7,
                "Standby auxiliary power during municipal substation transformer overhaul",
                BookingStatus.PENDING
        );
        b2 = bookingRepository.save(b2);

        TrackingEvent te2_1 = new TrackingEvent(
                b2,
                "BOOKING_CREATED",
                "Rental request submitted for 500kVA Generator. Site inspection verified.",
                LocalDateTime.now().minusHours(8)
        );
        trackingEventRepository.save(te2_1);

        // Booking 3: COMPLETED
        Booking b3 = new Booking(
                "EQ-920411",
                customer,
                "AV Rig",
                "Convention Center Arena, Hall 3, Waterfront District",
                3,
                "International Tech Summit 2026 Keynote main stage laser projection",
                BookingStatus.COMPLETED
        );
        b3 = bookingRepository.save(b3);

        TrackingEvent te3_1 = new TrackingEvent(
                b3,
                "BOOKING_CREATED",
                "Rental request submitted for AV Rig.",
                LocalDateTime.now().minusDays(6)
        );
        trackingEventRepository.save(te3_1);

        TrackingEvent te3_2 = new TrackingEvent(
                b3,
                "DISPATCHED",
                "Dispatched Christie Boxer Rig to Convention Center Hall 3.",
                LocalDateTime.now().minusDays(5)
        );
        trackingEventRepository.save(te3_2);

        TrackingEvent te3_3 = new TrackingEvent(
                b3,
                "COMPLETED",
                "Keynote production concluded without incident. Equipment returned to depot.",
                LocalDateTime.now().minusDays(2)
        );
        trackingEventRepository.save(te3_3);

        // 5. Maintenance (2 records)
        Maintenance m1 = new Maintenance(
                eq4,
                "Laser Optical Engine Recalibration & Filter Replacement",
                LocalDate.now().plusDays(3),
                new BigDecimal("1450.00"),
                MaintenanceStatus.SCHEDULED
        );
        maintenanceRepository.save(m1);

        Maintenance m2 = new Maintenance(
                eq1,
                "500-Hour Hydraulic Fluid Flushing & Filter Service",
                LocalDate.now().minusDays(15),
                new BigDecimal("2850.00"),
                MaintenanceStatus.COMPLETED
        );
        maintenanceRepository.save(m2);

        // 6. Usage Logs (2 records)
        UsageLog u1 = new UsageLog(
                eq1,
                240.0,
                new BigDecimal("840.00"),
                LocalDate.now().minusDays(3)
        );
        usageLogRepository.save(u1);

        UsageLog u2 = new UsageLog(
                eq2,
                520.0,
                new BigDecimal("624.00"),
                LocalDate.now().minusDays(5)
        );
        usageLogRepository.save(u2);

        log.info("EquipFlow seed data successfully initialized! Admin: {} | Customer: {}", seedAdminEmail, seedCustomerEmail);
    }
}
