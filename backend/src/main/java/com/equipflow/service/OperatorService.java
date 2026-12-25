package com.equipflow.service;

import com.equipflow.dto.OperatorRequestDto;
import com.equipflow.dto.OperatorResponseDto;
import com.equipflow.entity.Operator;
import com.equipflow.entity.OperatorStatus;
import com.equipflow.entity.User;
import com.equipflow.exception.ConflictException;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.OperatorRepository;
import com.equipflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class OperatorService {

    private final OperatorRepository operatorRepository;
    private final UserRepository userRepository;

    public OperatorService(OperatorRepository operatorRepository, UserRepository userRepository) {
        this.operatorRepository = operatorRepository;
        this.userRepository = userRepository;
    }

    public List<OperatorResponseDto> getAllOperators(OperatorStatus status) {
        List<Operator> list = status != null
                ? operatorRepository.findByStatus(status)
                : operatorRepository.findAll();
        return list.stream().map(OperatorResponseDto::new).collect(Collectors.toList());
    }

    public OperatorResponseDto getOperatorById(Long id) {
        Operator operator = operatorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Operator not found with id: " + id));
        return new OperatorResponseDto(operator);
    }

    @Transactional
    public OperatorResponseDto createOperator(OperatorRequestDto request) {
        if (operatorRepository.existsByLicenseCertNo(request.getLicenseCertNo().trim())) {
            throw new ConflictException("Operator with license/cert number already exists: " + request.getLicenseCertNo());
        }

        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findById(request.getUserId()).orElse(null);
        }

        Operator operator = new Operator(
                request.getFullName().trim(),
                request.getLicenseCertNo().trim(),
                request.getPhone().trim(),
                request.getExperienceYears(),
                request.getStatus() != null ? request.getStatus() : OperatorStatus.AVAILABLE,
                user
        );

        Operator saved = operatorRepository.save(operator);
        return new OperatorResponseDto(saved);
    }

    @Transactional
    public OperatorResponseDto updateOperator(Long id, OperatorRequestDto request) {
        Operator operator = operatorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Operator not found with id: " + id));

        String newLic = request.getLicenseCertNo().trim();
        if (!operator.getLicenseCertNo().equalsIgnoreCase(newLic) && operatorRepository.existsByLicenseCertNo(newLic)) {
            throw new ConflictException("Operator with license/cert number already exists: " + newLic);
        }

        operator.setFullName(request.getFullName().trim());
        operator.setLicenseCertNo(newLic);
        operator.setPhone(request.getPhone().trim());
        operator.setExperienceYears(request.getExperienceYears());
        if (request.getStatus() != null) {
            operator.setStatus(request.getStatus());
        }

        if (request.getUserId() != null) {
            User user = userRepository.findById(request.getUserId()).orElse(null);
            operator.setUser(user);
        }

        Operator updated = operatorRepository.save(operator);
        return new OperatorResponseDto(updated);
    }

    @Transactional
    public OperatorResponseDto updateStatus(Long id, OperatorStatus status) {
        Operator operator = operatorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Operator not found with id: " + id));
        operator.setStatus(status);
        Operator updated = operatorRepository.save(operator);
        return new OperatorResponseDto(updated);
    }

    @Transactional
    public void deleteOperator(Long id) {
        if (!operatorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Operator not found with id: " + id);
        }
        operatorRepository.deleteById(id);
    }
}
