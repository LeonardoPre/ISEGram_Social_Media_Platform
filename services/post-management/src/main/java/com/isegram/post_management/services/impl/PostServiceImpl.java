package com.isegram.post_management.services.impl;

import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.repositories.PostRepository;
import com.isegram.post_management.services.PostService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
public class PostServiceImpl implements PostService {

    private PostRepository postRepository;

    public PostServiceImpl(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public PostEntity save(PostEntity postEntity) {
        return postRepository.save(postEntity);
    }

    @Override
    public List<PostEntity> findAll() {
        return StreamSupport.stream(postRepository
                                .findAll()
                                .spliterator(),
                        false)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<PostEntity> findOne(Long id) {
        return postRepository.findById(id);
    }

    @Override
    public boolean isExist(Long id){
        return postRepository.existsById(id);
    }

    @Override
    public void delete(Long id) {
        postRepository.deleteById(id);
    }

    @Override
    public List<PostEntity> findUserPosts(Long userId) {
        return postRepository.findPostsOfASpecificUser(userId);
    }

    @Override
    public void increaseCommentCount(PostEntity postEntity){
        Integer increasedCount = postEntity.getComments_count() + 1;
        postRepository.increaseCommentCount(increasedCount, postEntity);
    }

    public void increaseLikeCount(PostEntity postEntity){
        Integer increasedCount = postEntity.getLikes_count() + 1;
        postRepository.increaseLikeCount(increasedCount, postEntity);
    }
}
