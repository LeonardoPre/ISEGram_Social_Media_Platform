package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;
import com.ISEgram.newsfeed_service.clients.PostServiceClient;
import com.ISEgram.post_management.domain.dto.PostDto; 
import com.ISEgram.newsfeed_service.model.NewsfeedPostDto;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class NewsfeedImpl implements NewsfeedService{

    private final RestTemplate restTemplate;

    public NewsfeedImpl(RestTemplate restTemplate){
        this.restTemplate = restTemplate;
    }
//fetching posts from post-management, needed further imp
    @Override
    public List<NewsfeedPostDto> getNewsfeed(Long userId, int page,int size, String sort){
        String url = "http://post-management-service/posts/user/" + userId;
        PostDto[] posts;
        try{
            posts = RestTemplate.getForObject(url, PostDto[].class);
        } catch(Exception exception){
            System.err.println("Error by fetching posts");
            return Collections.emptyList();
        }
           
        if (posts.length == 0 || posts == null) {
            return Collections.emptyList();
        }
        //List<NewsfeedPostDto> newsfeed = new ArrayList<>();
        
        /*return Arrays.stream(posts)
            .map(post -> NewsfeedPostDto.builder()
                    .id(post.getId())
                    .userId(post.getUser_id())
                    .body(post.getBody())
                    .createdAt(post.getCreated_at())
                    .likesCount(post.getLikes_count())
                    .commentsCount(post.getComments_count())
                    .build())
            .collect(Collectors.toList());

    }*/
        return Arrays.asList(posts);
    }
}
