package com.isegram.post_management.controller;

import com.isegram.post_management.services.LikeService;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.services.PostService;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class LikeController {

    private LikeService likeService;
    private PostService postService;

    public LikeController(LikeService likeService, PostService postService) {
        this.likeService = likeService;
        this.postService = postService;
    }



}
