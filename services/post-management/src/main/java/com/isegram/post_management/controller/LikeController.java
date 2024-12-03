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
        likeEntity.setPostEntity(postEntity);
        LikeEntity savedLikeEntity = likeService.save(likeEntity);
        return new ResponseEntity<>(savedLikeEntity, HttpStatus.CREATED);
    }

    @DeleteMapping(path = "/likes/{id}")
    public ResponseEntity deleteLike(@PathVariable("id") Long id) {
        likeService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }




}
