package com.example.event_management.service;

import com.example.event_management.model.EventBooking;
import com.example.event_management.repository.EventBookingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventBookingService {

    private final EventBookingRepository repository;

    public EventBookingService(EventBookingRepository repository) {
        this.repository = repository;
    }

    public EventBooking saveEventBooking(EventBooking booking) {
        return repository.save(booking);
    }

    public List<EventBooking> getAllEventBookings() {
        return repository.findAll();
    }
}
