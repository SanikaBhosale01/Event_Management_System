package com.example.event_management.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String venue;

    private LocalDate date;

    @Column(length = 2000)
    private String description;

    // store filename (or relative path)
    private String imagePath;

    public Event() {}

    public Event(String title, String venue, LocalDate date, String description, String imagePath) {
        this.title = title;
        this.venue = venue;
        this.date = date;
        this.description = description;
        this.imagePath = imagePath;
    }

    // getters and setters (or use Lombok @Data)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
}
