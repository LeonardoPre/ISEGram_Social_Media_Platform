package com.isegram.post_management.repositories;

import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.domain.entities.PostEntity;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LikeRepository extends CrudRepository<LikeEntity, Long> {

    @Query("SELECT count(l) from LikeEntity l where l.postEntity = ?1 and l.profileId = ?2")
    Integer checkIfLikeAlreadyExists(PostEntity postEntity, Long userId);
}