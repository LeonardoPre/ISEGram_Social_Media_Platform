package com.isegram.post_management.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "posts")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "posts_id_seq")
    private Long id;

    private Long user_id;

    private String body;

    private String created_at;

    private String updated_at;

    private String shared_with;

    private Integer likes_count;

    private Integer comments_count;

}