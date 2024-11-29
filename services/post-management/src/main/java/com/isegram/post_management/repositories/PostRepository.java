package com.isegram.post_management.repositories;

import com.isegram.post_management.domain.entities.PostEntity;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends CrudRepository<PostEntity, Long> {

    @Query("SELECT p from PostEntity p where p.user_id = ?1")
    List<PostEntity> findPostsOfASpecificUser(Long user_id);
}