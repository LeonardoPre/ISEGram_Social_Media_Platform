package com.isegram.post_management.repositories;

import com.isegram.post_management.domain.entities.PostEntity;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends CrudRepository<PostEntity, Long> {

    @Query("SELECT p from PostEntity p where p.profileId = ?1")
    List<PostEntity> findPostsOfASpecificUser(Long user_id);

    @Transactional
    @Modifying(clearAutomatically = true)
    @Query("UPDATE PostEntity p SET p.commentsCount = ?1 where p = ?2")
    void updateCommentCount(Integer updatedCommentCount, PostEntity postEntity);

    @Transactional
    @Modifying(clearAutomatically = true)
    @Query("UPDATE PostEntity p SET p.likesCount = ?1 where p = ?2")
    void updateLikeCount(Integer updatedLikeCount, PostEntity postEntity);
}