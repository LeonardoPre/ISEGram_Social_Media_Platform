package com.isegram.usermanagement.controller;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.isegram.usermanagement.entity.Profile;
import com.isegram.usermanagement.repository.ProfileRepository;
import com.isegram.usermanagement.request.CreateProfileRequest;
import com.isegram.usermanagement.request.FollowRequest;
import com.isegram.usermanagement.request.UpdateProfileRequest;
import com.isegram.usermanagement.response.ProfileResponse;
import com.isegram.usermanagement.service.ProfileService;

import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;

@RestController
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    @Autowired
    private ProfileRepository profileRepository;

    // Get all profiles.

    @GetMapping("/profiles")
    public ResponseEntity<List<ProfileResponse>> getProfiles() {

        List<ProfileResponse> profileResponse = profileService.getProfiles();

        return ResponseEntity.status(HttpStatus.OK).body(profileResponse);
    }

    // Get a single profile by its ID.

    @GetMapping("/profiles/{id}")
    public ResponseEntity<ProfileResponse> getAccountById(@PathVariable("id") int id) {

        Optional<ProfileResponse> profileResponse = profileService.getProfileById(id);

        return profileResponse
                .map(response -> ResponseEntity.status(HttpStatus.OK).body(response))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.OK).build());
    }

    @GetMapping("/profiles/account/{accountId}")
    public ResponseEntity<ProfileResponse> getProfileByAccount_Id(@PathVariable("accountId") int accountId) {

        Optional<ProfileResponse> profileResponse = profileService.getProfileByAccountId(accountId);

        return profileResponse
                .map(response -> ResponseEntity.status(HttpStatus.OK).body(response))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.OK).build());
    }

    // // Get a single profile by username.(for activity pub)
    // @GetMapping("/profiles/username/{username}")
    // public ResponseEntity<ProfileResponse> getProfileByUsername(@PathVariable String username) {
    //     Optional<ProfileResponse> profile = profileService.getProfileByUsername(username);
        
    //     return profile.map(response -> ResponseEntity.status(HttpStatus.OK).body(response))
    //                   .orElseGet(() -> ResponseEntity.notFound().build());
    // }
    // Create a profile.

    @PostMapping("/profiles")
    public ResponseEntity<ProfileResponse> createProfile(@Valid @RequestBody CreateProfileRequest createRequest) {

        ProfileResponse createdProfile = profileService.createProfile(createRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(createdProfile);
    }

    // Follow a profile.

    @PostMapping("/profiles/{id}/follow")
    ResponseEntity<String> followProfile(@PathVariable("id") int id,
            @RequestBody FollowRequest followRequest) {

        int targetProfileId = followRequest.getTargetProfileId();

        try {
            profileService.followProfile(id, targetProfileId);
            return ResponseEntity.status(HttpStatus.OK).body("Profile followed!");
        } catch (Error e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }

    }

    // -- ADD UNFOLLOW LOGIC --

    // Get the followees of a given profile.

    @GetMapping("/profiles/{id}/following")
    public ResponseEntity<List<ProfileResponse>> getFollowees(@PathVariable("id") int id) {

        List<ProfileResponse> followees = profileService.getFollowees(id);

        return ResponseEntity.status(HttpStatus.OK).body(followees);
    }

    // Update a profile by its ID.

    @PutMapping("/profiles/{id}")
    public ResponseEntity<ProfileResponse> updateProfileById(
            @PathVariable int id,
            @Valid @RequestBody UpdateProfileRequest updateRequest) {

        ProfileResponse updatedProfile = profileService.updateProfile(id, updateRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(updatedProfile);
    }

    // Delete a single profile by its ID.

    @DeleteMapping("/profiles/{id}")
    public ResponseEntity<String> deleteProfileById(@PathVariable("id") int id) {

        try {
            profileService.deleteProfileById(id);
            return ResponseEntity.status(HttpStatus.OK).body("Profile successfully deleted!");

        } catch (EntityNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }
    }

}
