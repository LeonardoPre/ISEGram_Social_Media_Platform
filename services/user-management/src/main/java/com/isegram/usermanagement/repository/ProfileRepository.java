package com.isegram.usermanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.isegram.usermanagement.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, Integer> {

    // Additional custom query methods:
    // ...
}
