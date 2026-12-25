package com.equipflow.service;

import com.equipflow.dto.AssignmentRequestDto;
import com.equipflow.dto.AssignmentResponseDto;
import com.equipflow.entity.*;
import com.equipflow.exception.BadRequestException;
import com.equipflow.exception.ConflictException;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.AssignmentRepository;
import com.equipflow.repository.BookingRepository;
import com.equipflow.repository.EquipmentRepository;
import com.equipflow.repository.OperatorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final BookingRepository bookingRepository;
    private final EquipmentRepository equipmentRepository;
    private final OperatorRepository operatorRepository;
    private final TrackingService trackingService;

    public AssignmentService(AssignmentRepository assignmentRepository,
                             BookingRepository bookingRepository,
                             EquipmentRepository equipmentRepository,
                             OperatorRepository operatorRepository,
                             TrackingService trackingService) {
        this.assignmentRepository = assignmentRepository;
        this.bookingRepository = bookingRepository;
        this.equipmentRepository = equipmentRepository;
        this.operatorRepository = operatorRepository;
        this.trackingService = trackingService;
    }

    public List<AssignmentResponseDto> getAllAssignments() {
        return assignmentRepository.findAllByOrderByAssignedDateDesc()
                .stream()
                .map(AssignmentResponseDto::new)
                .collect(Collectors.toList());
    }

    public List<AssignmentResponseDto> getActiveAssignments() {
        return assignmentRepository.findByStatusOrderByAssignedDateDesc(AssignmentStatus.ACTIVE)
                .stream()
                .map(AssignmentResponseDto::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public AssignmentResponseDto createAssignment(AssignmentRequestDto request) {
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + request.getBookingId()));

        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new BadRequestException("Cannot assign completed booking.");
        }

        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + request.getEquipmentId()));

        if (equipment.getStatus() != EquipmentStatus.AVAILABLE) {
            throw new ConflictException("Equipment " + equipment.getSerialNumber() + " is currently " +
                    equipment.getStatus() + " and cannot be dispatched.");
        }

        Operator operator = operatorRepository.findById(request.getOperatorId())
                .orElseThrow(() -> new ResourceNotFoundException("Operator not found with id: " + request.getOperatorId()));

        if (operator.getStatus() != OperatorStatus.AVAILABLE) {
            throw new ConflictException("Operator " + operator.getFullName() + " is currently " +
                    operator.getStatus() + " and cannot be assigned.");
        }

        // 1. Create Assignment
        Assignment assignment = new Assignment(booking, equipment, operator, AssignmentStatus.ACTIVE);
        Assignment saved = assignmentRepository.save(assignment);

        // 2. Update states
        equipment.setStatus(EquipmentStatus.DEPLOYED);
        equipmentRepository.save(equipment);

        operator.setStatus(OperatorStatus.ON_DUTY);
        operatorRepository.save(operator);

        booking.setStatus(BookingStatus.ASSIGNED);
        bookingRepository.save(booking);

        // 3. Log Tracking Event
        trackingService.addTrackingEvent(
                booking.getId(),
                "DISPATCHED",
                "Dispatched unit [" + equipment.getSerialNumber() + " - " + equipment.getName() +
                        "] operated by [" + operator.getFullName() + " (Lic #" + operator.getLicenseCertNo() + ")]."
        );

        return new AssignmentResponseDto(saved);
    }

    @Transactional
    public AssignmentResponseDto completeAssignment(Long assignmentId) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found with id: " + assignmentId));

        if (assignment.getStatus() == AssignmentStatus.COMPLETED) {
            return new AssignmentResponseDto(assignment);
        }

        // 1. Mark assignment completed
        assignment.setStatus(AssignmentStatus.COMPLETED);
        Assignment updated = assignmentRepository.save(assignment);

        // 2. Release equipment back to AVAILABLE
        Equipment equipment = assignment.getEquipment();
        if (equipment != null) {
            equipment.setStatus(EquipmentStatus.AVAILABLE);
            equipmentRepository.save(equipment);
        }

        // 3. Release operator back to AVAILABLE
        Operator operator = assignment.getOperator();
        if (operator != null) {
            operator.setStatus(OperatorStatus.AVAILABLE);
            operatorRepository.save(operator);
        }

        // 4. Update booking to COMPLETED
        Booking booking = assignment.getBooking();
        if (booking != null) {
            booking.setStatus(BookingStatus.COMPLETED);
            bookingRepository.save(booking);

            trackingService.addTrackingEvent(
                    booking.getId(),
                    "COMPLETED",
                    "Deployment concluded at site: " + booking.getSiteAddress() +
                            ". Assets returned to depot in AVAILABLE condition."
            );
        }

        return new AssignmentResponseDto(updated);
    }
}
