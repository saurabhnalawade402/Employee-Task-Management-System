package com.taskmanager.backend.controller;

import com.taskmanager.backend.model.User;
import com.taskmanager.backend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("http://localhost:5173")
public class AuthController {

   private final UserRepository userRepository;

public AuthController(UserRepository userRepository) {
    this.userRepository = userRepository;
}

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        userRepository.save(user);
        return "Registration successful";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        User found = userRepository.findByEmail(user.getEmail());
        if (found != null && found.getPassword().equals(user.getPassword())) {
            return "Login successful";
        }
        return "Invalid email or password";
    }
}

