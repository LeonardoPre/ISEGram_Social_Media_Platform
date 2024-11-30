package com.isegram.usermanagement.dto;

public class ProfileReference {

    private int profileId;

    public ProfileReference() {
    }

    public ProfileReference(int profileId) {
        this.profileId = profileId;
    }

    public int getProfileId() {
        return profileId;
    }

    public void setProfileId(int profileId) {
        this.profileId = profileId;
    }
}
