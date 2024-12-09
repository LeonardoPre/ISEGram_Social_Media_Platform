package com.isegram.usermanagement.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.isegram.usermanagement.entity.Account;
import com.isegram.usermanagement.entity.Profile;
import com.isegram.usermanagement.repository.AccountRepository;
import com.isegram.usermanagement.repository.ProfileRepository;
import com.isegram.usermanagement.request.CreateProfileRequest;
import com.isegram.usermanagement.request.UpdateProfileRequest;
import com.isegram.usermanagement.response.ProfileResponse;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<ProfileResponse> getProfiles() {

        List<Profile> profiles = profileRepository.findAll();

        return profiles.stream()
                .map(profile -> modelMapper.map(
                        profile, ProfileResponse.class))
                .collect(Collectors.toList());
    }

    public Optional<ProfileResponse> getProfileByid(int id) {

        Optional<Profile> profile = profileRepository.findById(id);

        Optional<ProfileResponse> profileResponse = profile.map(prof -> {
            return modelMapper.map(prof, ProfileResponse.class);
        });

        return profileResponse;
    }

    @Transactional
    public ProfileResponse createProfile(@Valid CreateProfileRequest createRequest) {
        Account account = accountRepository.findById(createRequest.getAccountId())
                .orElseThrow(() -> new EntityNotFoundException("Account not found"));

        Profile newProfile = new Profile();

        newProfile.setAccount(account);
        newProfile.setFirstName(createRequest.getFirstName());
        newProfile.setLastName(createRequest.getLastName());
        newProfile.setCreatedAt(LocalDateTime.now());
        newProfile.setUpdatedAt(LocalDateTime.now());

        if (createRequest.getBio() != null)
            newProfile.setBio(createRequest.getBio());

        if (createRequest.getAvatarUrl() != null)
            newProfile.setAvatarUrl(createRequest.getAvatarUrl());

        if (createRequest.getWebsite() != null)
            newProfile.setWebsite(createRequest.getWebsite());

        if (createRequest.getLocation() != null)
            newProfile.setLocation(createRequest.getLocation());

        if (createRequest.getPrivacyStatus() != null)
            newProfile.setPrivacyStatus(createRequest.getPrivacyStatus());

        Profile savedProfile = profileRepository.save(newProfile);

        return modelMapper.map(savedProfile, ProfileResponse.class);
    }

    // -- ADD FOLLOWER LOGIC --

    @Transactional
    public ProfileResponse updateProfile(int profileId, @Valid UpdateProfileRequest updateRequest) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new EntityNotFoundException("Profile not found"));

        profile.setUpdatedAt(LocalDateTime.now());

        if (updateRequest.getFirstName() != null)
            profile.setFirstName(updateRequest.getFirstName());

        if (updateRequest.getLastName() != null)
            profile.setLastName(updateRequest.getLastName());

        if (updateRequest.getBio() != null)
            profile.setBio(updateRequest.getBio());

        if (updateRequest.getAvatarUrl() != null)
            profile.setAvatarUrl(updateRequest.getAvatarUrl());

        if (updateRequest.getWebsite() != null)
            profile.setWebsite(updateRequest.getWebsite());

        if (updateRequest.getLocation() != null)
            profile.setLocation(updateRequest.getLocation());

        if (updateRequest.getPrivacyStatus() != null)
            profile.setPrivacyStatus(updateRequest.getPrivacyStatus());

        return modelMapper.map(profileRepository.save(profile), ProfileResponse.class);
    }

    public void deleteProfileById(int id) {

        profileRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Profile with ID " + id + " not found!"));

        profileRepository.deleteById(id);
    }

}
