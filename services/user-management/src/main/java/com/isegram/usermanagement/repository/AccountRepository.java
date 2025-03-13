package com.isegram.usermanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.isegram.usermanagement.entity.Account;

/*
 * The AccountRepository.java class is a Spring Data JPA repository that acts as an abstraction layer 
 * for performing CRUD operations on tables (e.g., accounts table).
 * 
 * A JpaRepository provides CRUD and query methods for entities.
 */

public interface AccountRepository extends JpaRepository<Account, Integer> {

    // Additional custom query methods:

    Account findByUsername(String username); // Find account by username

    Optional<Account> findByEmail(String email); // Find account by email

    boolean existsByEmail(String email); // Ensure uniqueness of an email
    
}
