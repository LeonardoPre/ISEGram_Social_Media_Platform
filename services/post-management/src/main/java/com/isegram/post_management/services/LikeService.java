package com.isegram.post_management.services;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.domain.entities.PostEntity;

import java.util.Optional;

public interface LikeService {

    LikeEntity save(LikeEntity likeEntity);

    void delete(Long id);

    Integer checkIfLikeAlreadyExists(PostEntity postEntity, Long userId);

    Optional<LikeEntity> findOne(Long id);
}
