package com.isegram.post_management.domain.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PostDto {

    private Long id;

    private Long user_id;

    private String body;

    private String created_at;

    private String updated_at;

    private String shared_with;

    private Integer likes_count;

    private Integer comments_count;

}