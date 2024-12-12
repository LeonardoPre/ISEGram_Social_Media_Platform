package com.isegram.post_management.services;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.PostEntity;

import java.util.List;
import java.util.Optional;

public interface CommentService {

    //get comments by post id
    List<CommentEntity> findCommentsOfSpecificPost(PostEntity postEntity);

    //post a comment
    CommentEntity save(CommentEntity commentEntity);

    //update comment by id

    //delete comment by id
    void delete(Long id);

    boolean isExist(Long id);

    Optional<CommentEntity> findOne(Long id);
}
