package com.isegram.usermanagement.service;

import java.time.LocalDateTime;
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
import com.isegram.usermanagement.response.AccountResponse;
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
                .map(profile -> {
                    ProfileResponse profileResponse = new ProfileResponse();

                    profileResponse.setId(profile.getProfileId());
                    profileResponse.setAccountId(profile.getAccount().getId());
                    profileResponse.setFirstName(profile.getFirstName());
                    profileResponse.setLastName(profile.getLastName());
                    profileResponse.setBio(profile.getBio());
                    profileResponse.setAvatarUrl(profile.getAvatarUrl());
                    profileResponse.setWebsite(profile.getWebsite());
                    profileResponse.setLocation(profile.getLocation());
                    profileResponse.setFollowersCount(profile.getFollowersCount());
                    profileResponse.setFollowingCount(profile.getFollowingCount());
                    profileResponse.setPostsCount(profile.getPostsCount());
                    profileResponse.setPrivacyStatus(profile.getPrivacyStatus());
                    profileResponse.setCreatedAt(profile.getCreatedAt());
                    profileResponse.setUpdatedAt(profile.getUpdatedAt());

                    List<Integer> followingIds = profile.getFollowing().stream()
                            .map(Profile::getProfileId)
                            .collect(Collectors.toList());

                    List<Integer> followersIds = profile.getFollowers().stream()
                            .map(Profile::getProfileId)
                            .collect(Collectors.toList());

                    profileResponse.setFollowing(followingIds);
                    profileResponse.setFollowers(followersIds);

                    return profileResponse;
                })
                .collect(Collectors.toList());

    }
    

    public Optional<ProfileResponse> getProfileById(int id) {
        Optional<Profile> profile = profileRepository.findById(id);

        return profile.map(prof -> {
            ProfileResponse profileResponse = new ProfileResponse();

            profileResponse.setId(prof.getProfileId());
            profileResponse.setAccountId(prof.getAccount().getId());
            profileResponse.setFirstName(prof.getFirstName());
            profileResponse.setLastName(prof.getLastName());
            profileResponse.setBio(prof.getBio());
            profileResponse.setAvatarUrl(prof.getAvatarUrl());
            profileResponse.setWebsite(prof.getWebsite());
            profileResponse.setLocation(prof.getLocation());
            profileResponse.setFollowersCount(prof.getFollowersCount());
            profileResponse.setFollowingCount(prof.getFollowingCount());
            profileResponse.setPostsCount(prof.getPostsCount());
            profileResponse.setPrivacyStatus(prof.getPrivacyStatus());
            profileResponse.setCreatedAt(prof.getCreatedAt());
            profileResponse.setUpdatedAt(prof.getUpdatedAt());

            List<Integer> followingIds = prof.getFollowing().stream()
                    .map(Profile::getProfileId)
                    .collect(Collectors.toList());

            List<Integer> followersIds = prof.getFollowers().stream()
                    .map(Profile::getProfileId)
                    .collect(Collectors.toList());

            profileResponse.setFollowing(followingIds);
            profileResponse.setFollowers(followersIds);

            return profileResponse;
        });
    }

    //get profile by account id (for activity pub)
    public Optional<ProfileResponse> getProfileByAccountId(int accountId) {
        Optional<Profile> profile = profileRepository.findByAccountId(accountId);
        return profile.map(prof -> {
            ProfileResponse profileResponse = new ProfileResponse();
            profileResponse.setId(prof.getProfileId());
            profileResponse.setAccountId(prof.getAccount().getId());
            profileResponse.setFirstName(prof.getFirstName());
            profileResponse.setLastName(prof.getLastName());
            profileResponse.setBio(prof.getBio());
            profileResponse.setAvatarUrl(prof.getAvatarUrl());
            profileResponse.setWebsite(prof.getWebsite());
            profileResponse.setLocation(prof.getLocation());
            profileResponse.setFollowersCount(prof.getFollowersCount());
            profileResponse.setFollowingCount(prof.getFollowingCount());
            profileResponse.setPostsCount(prof.getPostsCount());
            profileResponse.setPrivacyStatus(prof.getPrivacyStatus());
            profileResponse.setCreatedAt(prof.getCreatedAt());
            profileResponse.setUpdatedAt(prof.getUpdatedAt());
            
            List<Integer> followingIds = prof.getFollowing().stream()
                    .map(Profile::getProfileId)
                    .collect(Collectors.toList());
            List<Integer> followersIds = prof.getFollowers().stream()
                    .map(Profile::getProfileId)
                    .collect(Collectors.toList());
            
            profileResponse.setFollowing(followingIds);
            profileResponse.setFollowers(followersIds);
            
            return profileResponse;
        });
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

    public void followProfile(int currentProfileId, int targetProfileId) {
        Profile currentProfile = profileRepository.findById(currentProfileId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        Profile targetProfile = profileRepository.findById(targetProfileId)
                .orElseThrow(() -> new RuntimeException("Target profile not found"));

        if (currentProfile.getFollowing().contains(targetProfile)) {
            throw new RuntimeException("You are already following this profile");
        }

        currentProfile.getFollowing().add(targetProfile);

        targetProfile.getFollowers().add(currentProfile);

        currentProfile.setFollowingCount(currentProfile.getFollowing().size());
        targetProfile.setFollowersCount(targetProfile.getFollowers().size());

        profileRepository.save(currentProfile);
        profileRepository.save(targetProfile);

    }

    // -- ADD UNFOLLOW LOGIC --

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

        Profile savedProfile = profileRepository.save(profile);

        ProfileResponse profileResponse = new ProfileResponse();

        profileResponse.setId(savedProfile.getProfileId());
        profileResponse.setAccountId(savedProfile.getAccount().getId());
        profileResponse.setFirstName(savedProfile.getFirstName());
        profileResponse.setLastName(savedProfile.getLastName());
        profileResponse.setBio(savedProfile.getBio());
        profileResponse.setAvatarUrl(savedProfile.getAvatarUrl());
        profileResponse.setWebsite(savedProfile.getWebsite());
        profileResponse.setLocation(savedProfile.getLocation());
        profileResponse.setFollowersCount(savedProfile.getFollowersCount());
        profileResponse.setFollowingCount(savedProfile.getFollowingCount());
        profileResponse.setPostsCount(savedProfile.getPostsCount());
        profileResponse.setPrivacyStatus(savedProfile.getPrivacyStatus());
        profileResponse.setCreatedAt(savedProfile.getCreatedAt());
        profileResponse.setUpdatedAt(savedProfile.getUpdatedAt());

        List<Integer> followingIds = savedProfile.getFollowing().stream()
                .map(Profile::getProfileId)
                .collect(Collectors.toList());

        List<Integer> followersIds = savedProfile.getFollowers().stream()
                .map(Profile::getProfileId)
                .collect(Collectors.toList());

        profileResponse.setFollowing(followingIds);
        profileResponse.setFollowers(followersIds);

        return profileResponse;
    }

    public void deleteProfileById(int id) {

        profileRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Profile with ID " + id + " not found!"));

        profileRepository.deleteById(id);
    }

    public List<ProfileResponse> getFollowees(int id) {

        Profile userProfile = profileRepository.findById(
                id)
                .orElseThrow(() -> new RuntimeException("Profile with id " + id + " not found."));

        return userProfile.getFollowing().stream()
                .map(followee -> {
                    ProfileResponse profileResponse = new ProfileResponse();

                    profileResponse.setId(followee.getProfileId());
                    profileResponse.setFirstName(followee.getFirstName());
                    profileResponse.setLastName(followee.getLastName());
                    profileResponse.setBio(followee.getBio());
                    profileResponse.setAvatarUrl(followee.getAvatarUrl());
                    profileResponse.setWebsite(followee.getWebsite());
                    profileResponse.setLocation(followee.getLocation());
                    profileResponse.setPrivacyStatus(followee.getPrivacyStatus());
                    profileResponse.setCreatedAt(followee.getCreatedAt());
                    profileResponse.setUpdatedAt(followee.getUpdatedAt());
                    return profileResponse;
                }).collect(Collectors.toList());
    }
}
