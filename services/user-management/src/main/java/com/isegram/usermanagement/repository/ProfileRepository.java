package com.isegram.usermanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

// import com.isegram.usermanagement.entity.Account;
import com.isegram.usermanagement.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, Integer> {

    // Additional custom query methods:
    // Optional<Profile> findByUsername(String username); // Find account by username
    Optional<Profile> findByAccountId(int accountId); // Find account by account ID
    // ...
}
