package com.example.event_management.controller;

import com.example.event_management.model.EventBooking;
import com.example.event_management.service.EventBookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/event-bookings")
@CrossOrigin(origins = "http://localhost:5173") // React frontend
public class EventBookingController {

    private final EventBookingService service;

    public EventBookingController(EventBookingService service) {
        this.service = service;
    }

    @PostMapping
    public EventBooking createEventBooking(@RequestBody EventBooking booking) {
        return service.saveEventBooking(booking);
    }

    @GetMapping
    public List<EventBooking> getAllEventBookings() {
        return service.getAllEventBookings();
    }
}
