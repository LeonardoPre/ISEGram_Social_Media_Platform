package com.isegram.post_management;

import com.isegram.post_management.domain.entities.PostEntity;

public final class TestDataUtil {
    private TestDataUtil(){
    }

    public static PostEntity createTestPost() {
        return PostEntity.builder()
                .id(1L)
                .profileId(1L)
                .body("This is the first test post!")
                .createdAt("01.01.2024")
                .updatedAt("03.01.2024")
                .sharedWith("None")
                .likesCount(0)
                .commentsCount(0)
                .build();
    }

}
