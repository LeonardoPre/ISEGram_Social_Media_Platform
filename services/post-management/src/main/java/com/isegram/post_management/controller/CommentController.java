package com.isegram.post_management.controller;

import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.services.CommentService;
import com.isegram.post_management.domain.entities.CommentEntity;
import com.isegram.post_management.services.PostService;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
public class CommentController {

    private CommentService commentService;
    private PostService postService;

    public CommentController(CommentService commentService, PostService postService) {
        this.commentService = commentService;
        this.postService = postService;
    }

    @PostMapping(path = "/comments/post/{post_id}")
    public ResponseEntity<CommentEntity> addComment(@PathVariable("post_id") Long id, @RequestBody CommentEntity commentEntity) {
        Optional<PostEntity> optionalPostEntity = postService.findOne(id);

        if(optionalPostEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalPostEntity.get();
        commentEntity.setPostEntity(postEntity);
        CommentEntity savedCommentEntity = commentService.save(commentEntity);
        postService.increaseCommentCount(postEntity);
        return new ResponseEntity<>(savedCommentEntity, HttpStatus.CREATED);
    }

    @GetMapping(path = "/comments/post/{post_id}")
    public ResponseEntity<List<CommentEntity>> getCommentsByPost(@PathVariable("post_id") Long id) {
        Optional<PostEntity> optionalPostEntity = postService.findOne(id);

        if(optionalPostEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalPostEntity.get();
        List<CommentEntity> commentsByPost = commentService.findCommentsOfSpecificPost(postEntity);
        if(commentsByPost.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(commentsByPost, HttpStatus.OK);
    }

    @PutMapping(path = "/comments/{id}")
    public ResponseEntity<CommentEntity> updateComment(@PathVariable("id") Long id, @RequestBody CommentEntity commentEntity) {
        Optional<CommentEntity> optionalCommentEntity = commentService.findOne(id);

        if(optionalCommentEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalCommentEntity.get().getPostEntity();
        commentEntity.setId(id);
        commentEntity.setPostEntity(postEntity);
        CommentEntity savedCommentEntity = commentService.save(commentEntity);
        return new ResponseEntity<>(savedCommentEntity, HttpStatus.OK);
    }

    @DeleteMapping (path = "/comments/{id}")
    public ResponseEntity deleteComment(@PathVariable("id") Long id) {
        Optional<CommentEntity> optionalCommentEntity = commentService.findOne(id);

        if(optionalCommentEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalCommentEntity.get().getPostEntity();
        postService.decreaseCommentCount(postEntity);
        commentService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }

}
