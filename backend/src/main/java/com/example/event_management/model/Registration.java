// src/main/java/com/example/event_management/model/Registration.java
package com.example.event_management.model;

import jakarta.persistence.*;

@Entity
@Table(name = "registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;   // foreign key to user
    private Long eventId;  // foreign key to event

    private String status; // e.g. Confirmed, Pending, Cancelled

    // Constructors
    public Registration() {}

    public Registration(Long userId, Long eventId, String status) {
        this.userId = userId;
        this.eventId = eventId;
        this.status = status;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
