package com.example.event_management.service;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.*;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.example.event_management.model.Event;
import com.example.event_management.repository.EventRepository;

@Service
public class EventService {

    private final Path fileStorageLocation;
    private final EventRepository repository;

    public EventService(@Value("${file.upload-dir}") String uploadDir, EventRepository repository) {
        this.repository = repository;
        this.fileStorageLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create upload directory", ex);
        }
    }

    public Event saveEvent(String title, String venue, LocalDate date, String description, MultipartFile image) {
        String fileName = null;
        if (image != null && !image.isEmpty()) {
            // sanitize and make unique
            String original = StringUtils.cleanPath(image.getOriginalFilename());
            fileName = UUID.randomUUID().toString() + "_" + original;
            try {
                // simple safety check
                if (fileName.contains("..")) {
                    throw new RuntimeException("Invalid path sequence in file name: " + fileName);
                }

                Path targetLocation = this.fileStorageLocation.resolve(fileName);
                Files.copy(image.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            } catch (IOException ex) {
                throw new RuntimeException("Could not store file " + fileName + ". Please try again!", ex);
            }
        }

        Event event = new Event(title, venue, date, description, fileName);
        return repository.save(event);
    }

    public Resource loadFileAsResource(String fileName) {
        try {
            Path filePath = this.fileStorageLocation.resolve(fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists()) {
                return resource;
            } else {
                throw new RuntimeException("File not found " + fileName);
            }
        } catch (MalformedURLException ex) {
            throw new RuntimeException("File not found " + fileName, ex);
        }
    }

    public List<Event> listEvents() {
        return repository.findAll();
    }
    public List<Event> getUpcomingEvents() {
        LocalDate today = LocalDate.now();
        return repository.findByDateAfterOrDateEquals(today, today);
    }
}
