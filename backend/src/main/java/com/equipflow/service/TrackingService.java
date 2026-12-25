package com.equipflow.service;

import com.equipflow.dto.PublicTrackingResponseDto;
import com.equipflow.dto.TrackingEventDto;
import com.equipflow.entity.Booking;
import com.equipflow.entity.TrackingEvent;
import com.equipflow.exception.ResourceNotFoundException;
import com.equipflow.repository.BookingRepository;
import com.equipflow.repository.TrackingEventRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class TrackingService {

    private final BookingRepository bookingRepository;
    private final TrackingEventRepository trackingEventRepository;

    public TrackingService(BookingRepository bookingRepository, TrackingEventRepository trackingEventRepository) {
        this.bookingRepository = bookingRepository;
        this.trackingEventRepository = trackingEventRepository;
    }

    public PublicTrackingResponseDto getPublicTracking(String trackingCode) {
        Booking booking = bookingRepository.findByTrackingCode(trackingCode.trim().toUpperCase())
                .orElseThrow(() -> new ResourceNotFoundException("Tracking code not found: " + trackingCode));

        List<TrackingEventDto> timeline = trackingEventRepository
                .findByBookingIdOrderByTimestampAsc(booking.getId())
                .stream()
                .map(TrackingEventDto::new)
                .collect(Collectors.toList());

        return new PublicTrackingResponseDto(booking, timeline);
    }

    public List<TrackingEventDto> getTrackingTimeline(Long bookingId) {
        if (!bookingRepository.existsById(bookingId)) {
            throw new ResourceNotFoundException("Booking not found with id: " + bookingId);
        }
        return trackingEventRepository.findByBookingIdOrderByTimestampAsc(bookingId)
                .stream()
                .map(TrackingEventDto::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public TrackingEventDto addTrackingEvent(Long bookingId, String statusLabel, String remarks) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));

        TrackingEvent event = new TrackingEvent(booking, statusLabel, remarks, LocalDateTime.now());
        TrackingEvent saved = trackingEventRepository.save(event);
        return new TrackingEventDto(saved);
    }
}
