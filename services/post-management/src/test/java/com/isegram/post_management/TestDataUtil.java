package com.isegram.post_management;

import com.isegram.post_management.domain.entities.PostEntity;

import java.time.LocalDateTime;

public final class TestDataUtil {
    private TestDataUtil(){
    }

    public static PostEntity createTestPost() {
        return PostEntity.builder()
                .id(1L)
                .profileId(1L)
                .body("This is the first test post!")
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .sharedWith("None")
                .likesCount(0)
                .commentsCount(0)
                .build();
    }

}
