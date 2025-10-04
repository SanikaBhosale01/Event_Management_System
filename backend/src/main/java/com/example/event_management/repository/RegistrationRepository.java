// src/main/java/com/example/event_management/repository/RegistrationRepository.java
package com.example.event_management.repository;

import com.example.event_management.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByUserId(Long userId);
}
