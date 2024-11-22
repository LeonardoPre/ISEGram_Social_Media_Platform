package com.isegram.usermanagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {

    // UserService
    // ...

    @GetMapping("/")
    public String liveCheck() {
        return "User Management Service is live!";
    }

    @GetMapping("/users/{id}")
    public String getUser(@PathVariable("id") int id) {

        return "A User";
    }


}
