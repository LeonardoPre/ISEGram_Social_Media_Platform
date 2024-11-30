package com.isegram.usermanagement.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.isegram.usermanagement.entity.Profile;
import com.isegram.usermanagement.repository.ProfileRepository;
import com.isegram.usermanagement.response.ProfileResponse;

import jakarta.persistence.EntityNotFoundException;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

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

    public ProfileResponse createProfile(Profile newProfile) {

        newProfile.setCreatedAt(LocalDateTime.now());
        newProfile.setUpdatedAt(LocalDateTime.now());

        Profile savedProfile = profileRepository.save(newProfile);

        return modelMapper.map(savedProfile, ProfileResponse.class);

    }

    public void deleteProfileById(int id) {

        profileRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Profile with ID " + id + " not found!"));

        profileRepository.deleteById(id);

    }

}
