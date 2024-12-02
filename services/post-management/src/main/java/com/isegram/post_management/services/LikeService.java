package com.isegram.post_management.services;

import com.isegram.post_management.domain.entities.LikeEntity;

public interface LikeService {

    LikeEntity save(LikeEntity likeEntity);

    void delete(Long id);
}
