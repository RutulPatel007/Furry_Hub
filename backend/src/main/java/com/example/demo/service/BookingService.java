package com.example.demo.service;

import com.example.demo.model.*;
import com.example.demo.repository.BookingRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
    }

    public Booking createBooking(String userEmail, ServiceType type, String ownerName, String ownerPhone, String ownerEmail,
                                 String petName, String petType, String petBreed, String notes, LocalDateTime scheduledAt) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        Booking booking = new Booking();
        booking.setServiceType(type);
        booking.setOwnerName(ownerName);
        booking.setOwnerPhone(ownerPhone);
        booking.setOwnerEmail(ownerEmail);
        booking.setPetName(petName);
        booking.setPetType(petType);
        booking.setPetBreed(petBreed);
        booking.setNotes(notes);
        booking.setScheduledAt(scheduledAt);
        booking.setStatus(ApprovalStatus.PENDING);
        booking.setCreatedBy(user);
        return bookingRepository.save(booking);
    }

    public List<Booking> listMyBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return bookingRepository.findByCreatedBy(user);
    }

    public Booking reschedule(Long bookingId, LocalDateTime newTime, String userEmail) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow();
        if (!booking.getCreatedBy().getEmail().equals(userEmail)) {
            throw new IllegalArgumentException("Cannot modify others' bookings");
        }
        booking.setScheduledAt(newTime);
        booking.setStatus(ApprovalStatus.PENDING);
        return bookingRepository.save(booking);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public Booking updateStatus(Long bookingId, ApprovalStatus status) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow();
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<Booking> listPending() {
        return bookingRepository.findByStatus(ApprovalStatus.PENDING);
    }
}


