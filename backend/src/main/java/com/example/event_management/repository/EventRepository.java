package com.example.event_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.event_management.model.Event;

import java.time.LocalDate;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByDateAfterOrDateEquals(LocalDate after, LocalDate equals);
}
