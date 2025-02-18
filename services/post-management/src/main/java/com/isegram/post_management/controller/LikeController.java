package com.isegram.post_management.controller;

import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.services.LikeService;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.services.PostService;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
public class LikeController {

    private LikeService likeService;
    private PostService postService;

    public LikeController(LikeService likeService, PostService postService) {
        this.likeService = likeService;
        this.postService = postService;
    }

    @PostMapping(path = "/likes/{post_id}")
    public ResponseEntity<LikeEntity> addLike(@PathVariable("post_id") Long id, @RequestBody LikeEntity likeEntity) {
        Optional<PostEntity> optionalPostEntity = postService.findOne(id);

        if(optionalPostEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalPostEntity.get();

        //check if like already exists and deny the request if so
        if(likeService.checkIfLikeAlreadyExists(postEntity, likeEntity.getProfileId()) > 0){
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }

        likeEntity.setPostEntity(postEntity);
        LikeEntity savedLikeEntity = likeService.save(likeEntity);
        postService.increaseLikeCount(postEntity);
        return new ResponseEntity<>(savedLikeEntity, HttpStatus.CREATED);
    }

    @DeleteMapping(path = "/likes/{id}")
    public ResponseEntity deleteLike(@PathVariable("id") Long id) {
        Optional<LikeEntity> optionalLikeEntity = likeService.findOne(id);

        if(optionalLikeEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalLikeEntity.get().getPostEntity();
        postService.decreaseLikeCount(postEntity);
        likeService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }




}
