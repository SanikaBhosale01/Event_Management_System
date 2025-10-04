// src/main/java/com/example/event_management/service/RegistrationService.java
package com.example.event_management.service;

import com.example.event_management.model.Registration;
import com.example.event_management.repository.RegistrationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository repo;

    public RegistrationService(RegistrationRepository repo) {
        this.repo = repo;
    }

    public List<Registration> getUserRegistrations(Long userId) {
        return repo.findByUserId(userId);
    }

    public Registration registerEvent(Long userId, Long eventId) {
        Registration reg = new Registration(userId, eventId, "Confirmed");
        return repo.save(reg);
    }

    public void cancelRegistration(Long id) {
        repo.deleteById(id);
    }
}
