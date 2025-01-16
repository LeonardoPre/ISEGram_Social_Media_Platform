package com.isegram.post_management.domain.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PostDto {

    private Long id;

    private Long user_id;

    private String body;

    @CreationTimestamp
    private String created_at;

    @UpdateTimestamp
    private String updated_at;

    private String shared_with;

    private Integer likes_count;

    private Integer comments_count;

}