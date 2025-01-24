package com.isegram.post_management.services;

import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.domain.entities.PostEntity;

public interface LikeService {

    LikeEntity save(LikeEntity likeEntity);

    void delete(Long id);

    Integer checkIfLikeAlreadyExists(PostEntity postEntity, Long userId);
}
