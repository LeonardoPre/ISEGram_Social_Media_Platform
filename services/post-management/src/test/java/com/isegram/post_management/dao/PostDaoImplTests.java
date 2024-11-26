package com.isegram.post_management.dao;

import com.isegram.post_management.dao.impl.PostDaoImpl;
import com.isegram.post_management.domain.Post;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.jdbc.core.JdbcTemplate;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.refEq;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
public class PostDaoImplTests {

    @Mock
    private JdbcTemplate jdbcTemplate;

    @InjectMocks
    private PostDaoImpl underTest;

    @Test
    public void testThatCreatePostGeneratesCorrectSql() {
        Post post = Post.builder()
                .id(1L)
                .user_id(1L)
                .body("This is the first test post!")
                .created_at("01.01.2024")
                .updated_at("03.01.2024")
                .shared_with("None")
                .likes_count(0)
                .comments_count(0)
                .build();

        underTest.createPost(post);

        verify(jdbcTemplate).update(
                eq("INSERT INTO posts (id, user_id, body, created_at, updated_at, shared_with, likes_count, comments_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"),
                eq(1L), eq(1L), eq("This is the first test post!"), eq("01.01.2024"), eq("03.01.2024"), eq("None"), eq(0), eq(0)
        );
    }
}