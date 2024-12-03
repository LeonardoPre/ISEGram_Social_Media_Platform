package com.isegram.post_management.services.impl;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.services.CommentService;
import com.isegram.post_management.repositories.CommentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CommentServiceImpl implements CommentService {

    private CommentRepository commentRepository;

    public CommentServiceImpl(CommentRepository commentRepository) {
        this.commentRepository = commentRepository;
    }

    @Override
    public List<CommentEntity> findCommentsOfSpecificPost (PostEntity postEntity) {
        return commentRepository.findCommentsOfSpecificPost(postEntity);
    }

    @Override
    public CommentEntity save(CommentEntity commentEntity) {
        return commentRepository.save(commentEntity);
    }

    @Override
    public boolean isExist(Long id){
        return commentRepository.existsById(id);
    }

    @Override
    public Optional<CommentEntity> findOne(Long id) {
        return commentRepository.findById(id);
    }

    @Override
    public void delete(Long id) {
        commentRepository.deleteById(id);
    }
}
