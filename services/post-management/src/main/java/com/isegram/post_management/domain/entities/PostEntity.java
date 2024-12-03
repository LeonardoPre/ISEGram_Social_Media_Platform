package com.isegram.post_management.domain.entities;

import jakarta.persistence.*;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "posts")
public class PostEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "post_id_seq")
    @Setter
    @Getter
    private Long id;

    private Long user_id;

    private String body;

    private String created_at;

    private String updated_at;

    private String shared_with;

    private Integer likes_count;

    private Integer comments_count;

}