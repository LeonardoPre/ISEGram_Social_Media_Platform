package com.isegram.post_management.controller;

import com.isegram.post_management.domain.dto.PostDto;
import com.isegram.post_management.domain.entities.LikeEntity;
import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.mappers.Mapper;
import com.isegram.post_management.services.LikeService;
import com.isegram.post_management.services.PostService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
public class PostController {

    private PostService postService;
    private LikeService likeService;

    private Mapper<PostEntity, PostDto> postMapper;

    public PostController(PostService postService, LikeService likeService, Mapper<PostEntity, PostDto> postMapper) {
        this.postService = postService;
        this.likeService = likeService;
        this.postMapper = postMapper;
    }

    @PostMapping(path = "/posts")
    public PostDto createPost(@RequestBody PostDto post){
        PostEntity postEntity = postMapper.mapFrom(post);
        PostEntity savedPostEntity = postService.save(postEntity);
        return postMapper.mapTo(savedPostEntity);
    }

    @GetMapping(path = "/posts")
    public List<PostDto> listPosts() {
        List<PostEntity> posts = postService.findAll();
        return posts.stream()
                .map(postMapper::mapTo)
                .collect(Collectors.toList());
    }

    @GetMapping(path = "/posts/{id}")
    public ResponseEntity<PostDto> getPost(@PathVariable("id") Long id) {
        Optional<PostEntity> foundPost = postService.findOne(id);
        return foundPost.map(postEntity -> {
            PostDto postDto = postMapper.mapTo(postEntity);
            return new ResponseEntity<>(postDto, HttpStatus.OK);
        }).orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping(path = "/posts/user/{user_id}")
    public ResponseEntity<List<PostDto>> getPostsByUser(@PathVariable("user_id") Long user_id) {
        List<PostEntity> userPosts = postService.findUserPosts(user_id);
        if(userPosts.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(userPosts.stream().map(postMapper::mapTo).collect(Collectors.toList()), HttpStatus.OK);
    }

    @PutMapping(path = "/posts/{id}")
    public ResponseEntity<PostDto> updatePost(@PathVariable("id") Long id, @RequestBody PostDto postDto) {
        if(!postService.isExist(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        postDto.setId(id);
        PostEntity postEntity = postMapper.mapFrom(postDto);
        PostEntity savedPostEntity = postService.save(postEntity);
        return new ResponseEntity<>(
                postMapper.mapTo(savedPostEntity),
                HttpStatus.OK);
    }

    @DeleteMapping(path = "/posts/{id}")
    public ResponseEntity deletePost(@PathVariable("id") Long id) {
        postService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }

    @PostMapping(path = "/posts/{id}/like")
    public ResponseEntity<LikeEntity> addLike(@PathVariable("id") Long id, @RequestBody LikeEntity likeEntity) {
            Optional<PostEntity> optionalPostEntity = postService.findOne(id);

        if(optionalPostEntity.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        PostEntity postEntity = optionalPostEntity.get();
        likeEntity.setPostEntity(postEntity);
        LikeEntity savedLikeEntity = likeService.save(likeEntity);
        return new ResponseEntity<>(savedLikeEntity, HttpStatus.CREATED);
        }

    @DeleteMapping(path = "/posts/{id}/like")
    public ResponseEntity deleteLike(@PathVariable("id") Long id) {
        likeService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }



    }


