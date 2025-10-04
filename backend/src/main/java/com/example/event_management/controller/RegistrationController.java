// src/main/java/com/example/event_management/controller/RegistrationController.java
package com.example.event_management.controller;

import com.example.event_management.model.Registration;
import com.example.event_management.service.RegistrationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "http://localhost:3000") // frontend origin
public class RegistrationController {

    private final RegistrationService service;

    public RegistrationController(RegistrationService service) {
        this.service = service;
    }

    @GetMapping("/{userId}")
    public List<Registration> getUserRegistrations(@PathVariable Long userId) {
        return service.getUserRegistrations(userId);
    }

    @PostMapping("/add")
    public Registration registerEvent(@RequestParam Long userId, @RequestParam Long eventId) {
        return service.registerEvent(userId, eventId);
    }

    @DeleteMapping("/{id}")
    public void cancelRegistration(@PathVariable Long id) {
        service.cancelRegistration(id);
    }
}
