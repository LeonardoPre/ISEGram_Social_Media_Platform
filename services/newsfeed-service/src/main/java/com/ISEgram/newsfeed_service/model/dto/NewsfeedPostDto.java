package com.ISEgram.newsfeed_service.model.dto;

public class NewsfeedPostDto {
    private Long id;
    private Long userId;
    private String body;
    private String createdAt;
    private Integer likesCount;
    private Integer commentsCount;
    public static Object builder() {
        return null;
    }
}