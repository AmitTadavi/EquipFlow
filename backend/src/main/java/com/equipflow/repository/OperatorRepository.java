package com.equipflow.repository;

import com.equipflow.entity.Operator;
import com.equipflow.entity.OperatorStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OperatorRepository extends JpaRepository<Operator, Long> {
    Optional<Operator> findByLicenseCertNo(String licenseCertNo);
    boolean existsByLicenseCertNo(String licenseCertNo);
    List<Operator> findByStatus(OperatorStatus status);
    long countByStatus(OperatorStatus status);
}
