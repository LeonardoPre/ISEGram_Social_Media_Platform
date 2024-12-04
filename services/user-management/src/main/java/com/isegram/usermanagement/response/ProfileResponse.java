package com.isegram.usermanagement.response;

import java.time.LocalDateTime;
import java.util.List;

import com.isegram.usermanagement.dto.ProfileReference;

public class ProfileResponse {

    private int profileId;

    private int accountId;

    private String firstName;

    private String lastName;

    private String bio;

    private String avatarUrl;

    private String website;

    private String location;

    private int followersCount;

    private int followingCount;

    private List<ProfileReference> followers;

    private List<ProfileReference> following;

    private String privacyStatus;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    public int getProfileId() {
        return profileId;
    }

    public int getAccountId() {
        return accountId;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getBio() {
        return bio;
    }

    public String getAvatarUrl() {
        return avatarUrl;
    }

    public String getWebsite() {
        return website;
    }

    public String getLocation() {
        return location;
    }

    public List<ProfileReference> getFollowers() {
        return followers;
    }

    public int getFollowersCount() {
        return followersCount;
    }

    public List<ProfileReference> getFollowing() {
        return following;
    }

    public int getFollowingCount() {
        return followingCount;
    }

    public String getPrivacyStatus() {
        return privacyStatus;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setProfileId(int profileId) {
        this.profileId = profileId;
    }

    public void setAccountId(int accountId) {
        this.accountId = accountId;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public void setAvatarUrl(String avatarUrl) {
        this.avatarUrl = avatarUrl;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setFollowers(List<ProfileReference> followers) {
        this.followers = followers;
    }

    public void setFollowersCount(int followersCount) {
        this.followersCount = followersCount;
    }

    public void setFollowing(List<ProfileReference> following) {
        this.following = following;
    }

    public void setFollowingCount(int followingCount) {
        this.followingCount = followingCount;
    }

    public void setPrivacyStatus(String privacyStatus) {
        this.privacyStatus = privacyStatus;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

}
