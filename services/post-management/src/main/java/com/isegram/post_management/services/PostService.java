package com.isegram.post_management.services;

import com.isegram.post_management.domain.entities.PostEntity;

import java.util.List;
import java.util.Optional;

public interface PostService {
    PostEntity save(PostEntity postEntity);

    List<PostEntity> findAll();

    Optional<PostEntity> findOne(Long id);

    boolean isExist(Long id);

    void delete(Long id);

    List<PostEntity> findUserPosts(Long userId);
}