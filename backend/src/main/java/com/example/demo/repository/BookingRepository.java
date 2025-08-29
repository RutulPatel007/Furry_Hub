package com.example.demo.repository;

import com.example.demo.model.Booking;
import com.example.demo.model.User;
import com.example.demo.model.ApprovalStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByCreatedBy(User user);
    List<Booking> findByStatus(ApprovalStatus status);
}


