package com.isegram.post_management.services.impl;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.services.LikeService;
import com.isegram.post_management.repositories.LikeRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LikeServiceImpl implements LikeService {

    private LikeRepository likeRepository;

    public LikeServiceImpl(LikeRepository likeRepository) {
        this.likeRepository = likeRepository;
    }

    @Override
    public LikeEntity save(LikeEntity likeEntity) {
        return likeRepository.save(likeEntity);
    }

    @Override
    public void delete(Long id) {
        likeRepository.deleteById(id);

    }

    @Override
    public Integer checkIfLikeAlreadyExists(PostEntity postEntity, Long userId) {return likeRepository.checkIfLikeAlreadyExists(postEntity, userId);}

    @Override
    public Optional<LikeEntity> findOne(Long id) {
        return likeRepository.findById(id);
    }
}
