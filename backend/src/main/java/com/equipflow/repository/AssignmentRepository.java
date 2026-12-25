package com.equipflow.repository;

import com.equipflow.entity.Assignment;
import com.equipflow.entity.AssignmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByStatusOrderByAssignedDateDesc(AssignmentStatus status);
    List<Assignment> findAllByOrderByAssignedDateDesc();
    Optional<Assignment> findByBookingIdAndStatus(Long bookingId, AssignmentStatus status);
    List<Assignment> findByEquipmentId(Long equipmentId);
    List<Assignment> findByOperatorId(Long operatorId);
    long countByStatus(AssignmentStatus status);
}
