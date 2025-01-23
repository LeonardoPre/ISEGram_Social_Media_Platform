package com.isegram.usermanagement.entity;

import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "profile_id")
    private Integer profileId;

    @OneToOne
    @JoinColumn(name = "account_id", referencedColumnName = "account_id", nullable = false)
    private Account account;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "bio")
    private String bio = "";

    @Column(name = "avatar_url")
    private String avatarUrl = "";

    @Column(name = "website")
    private String website = "";

    @Column(name = "location")
    private String location = "";

    @Column(name = "followers_count")
    private Integer followersCount = 0;

    @Column(name = "following_count")
    private Integer followingCount = 0;

    // -> Continue video from 9:51:23
    // With a ManyToMany relationship use Lists!
    // private List<Follower> followers;

    // Self-referencing Many-to-Many relationship
    // [Relationship owner]
    @ManyToMany
    @JoinTable(name = "profile_following", joinColumns = {
            @JoinColumn(name = "follower_profile_id") }, inverseJoinColumns = {
                    @JoinColumn(name = "followed_profile_id") })
    private List<Profile> following;

    // [Reverse relationship]
    @ManyToMany(mappedBy = "following")
    private List<Profile> followers;

    @Column(name = "posts_count")
    private Integer postsCount = 0;

    @Column(name = "privacy_status")
    private String privacyStatus = "PUBLIC";

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Integer getProfileId() {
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

    public Integer getFollowersCount() {
        return followersCount;
    }

    public Integer getFollowingCount() {
        return followingCount;
    }

    public List<Profile> getFollowing() {
        return following;
    }

    public List<Profile> getFollowers() {
        return followers;
    }

    public int getPostsCount() {
        return postsCount;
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

    public void setProfileId(Integer profileId) {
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

    public void setFollowersCount(Integer followersCount) {
        this.followersCount = followersCount;
    }

    public void setFollowingCount(Integer followingCount) {
        this.followingCount = followingCount;
    }

    public void setFollowing(List<Profile> following) {
        this.following = following;
    }

    public void setFollowers(List<Profile> followers) {
        this.followers = followers;
    }

    public void setPostsCount(int postsCount) {
        this.postsCount = postsCount;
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
