package com.isegram.post_management.dao.impl;

import com.isegram.post_management.dao.PostDao;
import com.isegram.post_management.domain.Post;
import org.springframework.jdbc.core.JdbcTemplate;

public class PostDaoImpl implements PostDao{

    private final JdbcTemplate jdbcTemplate;

    public PostDaoImpl(final JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void createPost(Post post){
        jdbcTemplate.update(
                "INSERT INTO posts (id, user_id, body, created_at, updated_at, shared_with, likes_count, comments_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                post.getId(), post.getUser_id(), post.getBody(), post.getCreated_at(), post.getUpdated_at(), post.getShared_with(), post.getLikes_count(), post.getComments_count()
        );
    }
}