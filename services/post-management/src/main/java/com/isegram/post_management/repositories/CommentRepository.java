package com.isegram.post_management.repositories;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.PostEntity;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends CrudRepository<CommentEntity, Long> {

    @Query("SELECT c from CommentEntity c where c.postEntity = ?1")
    List<CommentEntity> findCommentsOfSpecificPost(PostEntity postEntity);
}