package com.isegram.usermanagement.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.isegram.usermanagement.converter.JsonbObjectListConverter;
import com.isegram.usermanagement.dto.ProfileReference;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "profile_id")
    private int profileId;

    @OneToOne
    @JoinColumn(name = "account_id", referencedColumnName = "account_id", nullable = false)
    private Account account;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "bio")
    private String bio;

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(name = "website")
    private String website;

    @Column(name = "location")
    private String location;

    @Column(name = "followers", columnDefinition = "jsonb")
    @Convert(converter = JsonbObjectListConverter.class)
    private List<ProfileReference> followers;

    @Column(name = "followers_count")
    private int followersCount;

    @Column(name = "following", columnDefinition = "jsonb")
    @Convert(converter = JsonbObjectListConverter.class)
    private List<ProfileReference> following;

    @Column(name = "following_count")
    private int followingCount;

    @Column(name = "privacy_status")
    private String privacyStatus;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public int getProfileId() {
        return profileId;
    }

    public Account getAccount() {
        return account;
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

    public void setAccount(Account account) {
        this.account = account;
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
