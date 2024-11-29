package com.isegram.post_management.controller;

import com.isegram.post_management.domain.dto.PostDto;
import com.isegram.post_management.domain.entities.PostEntity;
import com.isegram.post_management.mappers.Mapper;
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

    private Mapper<PostEntity, PostDto> postMapper;

    public PostController(PostService postService, Mapper<PostEntity, PostDto> postMapper) {
        this.postService = postService;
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
        List<PostEntity> authors = postService.findAll();
        return authors.stream()
                .map(postMapper::mapTo)
                .collect(Collectors.toList());
    }

    @GetMapping(path = "/posts/{id}")
    public ResponseEntity<PostDto> getPost(@PathVariable("id") Long id) {
        Optional<PostEntity> foundAuthor = postService.findOne(id);
        return foundAuthor.map(authorEntity -> {
            PostDto authorDto = postMapper.mapTo(authorEntity);
            return new ResponseEntity<>(authorDto, HttpStatus.OK);
        }).orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PutMapping(path = "/posts/{id}")
    public ResponseEntity<PostDto> updatePost(@PathVariable("id") Long id, @RequestBody PostDto postDto) {
        if(!postService.isExist(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        postDto.setId(id);
        PostEntity postEntity = postMapper.mapFrom(postDto);
        PostEntity savedAuthorEntity = postService.save(postEntity);
        return new ResponseEntity<>(
                postMapper.mapTo(savedAuthorEntity),
                HttpStatus.OK);
    }

    @DeleteMapping(path = "/posts/{id}")
    public ResponseEntity deleteAuthor(@PathVariable("id") Long id) {
        postService.delete(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }

}
