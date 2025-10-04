package com.example.event_management.controller;

import com.example.event_management.model.User;
import com.example.event_management.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // adjust your frontend origin
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        try {
            String name = body.get("name");
            String email = body.get("email");
            String password = body.get("password");

            User user = new User();
            user.setName(name);
            user.setEmail(email);
            user.setPassword(password);

            User saved = authService.register(user);
            Map<String, Object> resp = new HashMap<>();
            resp.put("success", true);
            resp.put("email", saved.getEmail());
            resp.put("name", saved.getName());
            return ResponseEntity.ok(resp);
        } catch (RuntimeException ex) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", ex.getMessage());
            return ResponseEntity.badRequest().body(err);
        } catch (Exception ex) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Registration failed");
            return ResponseEntity.status(500).body(err);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");

        return authService.login(email, password)
                .map(user -> {
                    Map<String, Object> resp = new HashMap<>();
                    resp.put("success", true);
                    resp.put("email", user.getEmail());
                    resp.put("name", user.getName());
                    return ResponseEntity.ok(resp);
                })
                .orElseGet(() -> {
                    Map<String, Object> resp = new HashMap<>();
                    resp.put("success", false);
                    resp.put("message", "Invalid credentials");
                    return ResponseEntity.status(401).body(resp);
                });
    }
}
