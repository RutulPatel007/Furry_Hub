package com.example.demo.controller;

import com.example.demo.model.*;
import com.example.demo.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;
    private static final Logger log = LoggerFactory.getLogger(BookingController.class);

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<Booking> create(@RequestBody CreateBookingRequest req, Authentication auth) {
        String email = auth.getName();
        LocalDateTime scheduledAt = parseToLocalDateTime(req.scheduledAt());
        log.info("Create booking request by={} serviceType={} scheduledAt={}", email, req.serviceType(), scheduledAt);
        Booking created = bookingService.createBooking(
                email,
                req.serviceType(),
                req.ownerName(),
                req.ownerPhone(),
                req.ownerEmail(),
                req.petName(),
                req.petType(),
                req.petBreed(),
                req.notes(),
                scheduledAt
        );
        log.info("Created booking id={} for email={}", created.getId(), email);
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<Booking>> myBookings(Authentication auth) {
        String email = auth.getName();
        log.info("List bookings for email={}", email);
        return ResponseEntity.ok(bookingService.listMyBookings(email));
    }

    @PatchMapping("/{id}/reschedule")
    public ResponseEntity<Booking> reschedule(@PathVariable Long id, @RequestBody RescheduleRequest req, Authentication auth) {
        String email = auth.getName();
        LocalDateTime scheduledAt = parseToLocalDateTime(req.scheduledAt());
        log.info("Reschedule booking id={} by={} newTime={}", id, email, scheduledAt);
        return ResponseEntity.ok(bookingService.reschedule(id, scheduledAt, email));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(@PathVariable Long id, @RequestBody StatusRequest req) {
        return ResponseEntity.ok(bookingService.updateStatus(id, req.status()));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Booking>> listPending() {
        log.info("Admin list pending bookings");
        return ResponseEntity.ok(bookingService.listPending());
    }

    public record CreateBookingRequest(
            ServiceType serviceType,
            String ownerName,
            String ownerPhone,
            String ownerEmail,
            String petName,
            String petType,
            String petBreed,
            String notes,
            String scheduledAt
    ) {}

    public record RescheduleRequest(String scheduledAt) {}
    public record StatusRequest(ApprovalStatus status) {}

    private LocalDateTime parseToLocalDateTime(String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("scheduledAt is required");
        }
        // Try OffsetDateTime (supports Z or timezone offsets)
        try {
            return OffsetDateTime.parse(value).toLocalDateTime();
        } catch (DateTimeParseException ignored) {}
        // Try LocalDateTime ISO without timezone
        try {
            return LocalDateTime.parse(value);
        } catch (DateTimeParseException ignored) {}
        // Try a common fallback without seconds
        try {
            DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");
            return LocalDateTime.parse(value, fmt);
        } catch (DateTimeParseException e) {
            throw new IllegalArgumentException("Invalid scheduledAt format: " + value);
        }
    }
}


