package com.equipflow.service;

import com.equipflow.dto.BookingRequestDto;
import com.equipflow.dto.BookingResponseDto;
import com.equipflow.dto.UpdateBookingStatusRequestDto;
import com.equipflow.entity.Booking;
import com.equipflow.entity.BookingStatus;
import com.equipflow.entity.User;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.BookingRepository;
import com.equipflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final TrackingService trackingService;
    private final SecureRandom random = new SecureRandom();

    public BookingService(BookingRepository bookingRepository, UserRepository userRepository, TrackingService trackingService) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.trackingService = trackingService;
    }

    public List<BookingResponseDto> getAllBookings(BookingStatus status) {
        List<Booking> list = status != null
                ? bookingRepository.findByStatus(status)
                : bookingRepository.findAllByOrderByCreatedAtDesc();
        return list.stream().map(BookingResponseDto::new).collect(Collectors.toList());
    }

    public List<BookingResponseDto> getBookingsByCustomer(Long customerId) {
        return bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customerId)
                .stream()
                .map(BookingResponseDto::new)
                .collect(Collectors.toList());
    }

    public BookingResponseDto getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        return new BookingResponseDto(booking);
    }

    @Transactional
    public BookingResponseDto createBooking(BookingRequestDto request, Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));

        String trackingCode = generateUniqueTrackingCode();

        Booking booking = new Booking(
                trackingCode,
                customer,
                request.getEquipmentCategory().trim(),
                request.getSiteAddress().trim(),
                request.getDurationDays(),
                request.getCargoOrProjectNotes() != null ? request.getCargoOrProjectNotes().trim() : "",
                BookingStatus.PENDING
        );

        Booking saved = bookingRepository.save(booking);

        trackingService.addTrackingEvent(
                saved.getId(),
                "BOOKING_CREATED",
                "Rental request submitted for category '" + saved.getEquipmentCategory() +
                        "' at site '" + saved.getSiteAddress() + "' for " + saved.getDurationDays() + " days. Awaiting dispatch."
        );

        return new BookingResponseDto(saved);
    }

    @Transactional
    public BookingResponseDto updateBookingStatus(Long id, UpdateBookingStatusRequestDto request) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));

        booking.setStatus(request.getStatus());
        Booking updated = bookingRepository.save(booking);

        String remarks = (request.getRemarks() != null && !request.getRemarks().isBlank())
                ? request.getRemarks().trim()
                : "Status transitioned to " + request.getStatus().name();

        trackingService.addTrackingEvent(
                updated.getId(),
                request.getStatus().name(),
                remarks
        );

        return new BookingResponseDto(updated);
    }

    @Transactional
    public void deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new ResourceNotFoundException("Booking not found with id: " + id);
        }
        bookingRepository.deleteById(id);
    }

    private String generateUniqueTrackingCode() {
        String code;
        do {
            int num = 100000 + random.nextInt(900000);
            code = "EQ-" + num;
        } while (bookingRepository.findByTrackingCode(code).isPresent());
        return code;
    }
}
