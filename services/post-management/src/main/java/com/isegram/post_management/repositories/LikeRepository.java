package com.isegram.post_management.repositories;

import com.isegram.post_management.domain.entities.LikeEntity;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LikeRepository extends CrudRepository<LikeEntity, Long> {
}