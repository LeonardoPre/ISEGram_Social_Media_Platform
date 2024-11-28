package com.isegram.post_management;

import com.isegram.post_management.domain.entities.PostEntity;

public final class TestDataUtil {
    private TestDataUtil(){
    }

    public static PostEntity createTestPost() {
        return PostEntity.builder()
                .id(1L)
                .user_id(1L)
                .body("This is the first test post!")
                .created_at("01.01.2024")
                .updated_at("03.01.2024")
                .shared_with("None")
                .likes_count(0)
                .comments_count(0)
                .build();
    }

}
