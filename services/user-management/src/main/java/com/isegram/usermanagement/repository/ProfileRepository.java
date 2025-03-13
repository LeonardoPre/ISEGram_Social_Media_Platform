package com.isegram.usermanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;

// import com.isegram.usermanagement.entity.Account;
import com.isegram.usermanagement.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, Integer> {

    // Additional custom query methods:
    // @Query("SELECT p FROM Profile p JOIN FETCH p.account WHERE p.account.id = :accountId")
    // Optional<Profile> findByAccountId(@Param("accountId") Integer accountId);
    @Query("SELECT p FROM Profile p JOIN FETCH p.account WHERE p.account.username = :username")
    Optional<Profile> findByAccountUsername(@Param("username") String username);
    // ...
}
