package com.isegram.post_management.domain.entities;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder(toBuilder = true)
@Entity
@Table(name = "posts")
public class PostEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "post_id_seq")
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