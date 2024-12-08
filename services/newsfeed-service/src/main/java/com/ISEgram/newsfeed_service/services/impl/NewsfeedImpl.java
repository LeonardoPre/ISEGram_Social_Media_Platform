package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;
import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;
import com.ISEgram.post_management.domain.dto.PostDto;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class NewsfeedImpl implements NewsfeedService{

    private final RestTemplate restTemplate;
    private final String postManagementUrl;
    
    private static final Logger log = LoggerFactory.getLogger(NewsfeedImpl.class);

    public NewsfeedImpl(RestTemplate restTemplate, @Value("${post.management.service.url}") String postManagementUrl){
        this.restTemplate = restTemplate;
        this.postManagementUrl = postManagementUrl;
    }

//fetching posts from post-management, further imp. needed 
    @Override
    public List<NewsfeedPostDto> getNewsfeed(Long userId, int page,int size, String sort){
        String url = String.format("%s/posts/user/%d?page=%d&size=%d&sort=%s", postManagementUrl, userId,page,size,sort);
        
        try{
            log.info("Fetching posts for userId={} from URL={}", userId, url);
            
            ResponseEntity<List<PostDto>> response = restTemplate.exchange(
                url, 
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<PostDto>>() {}
            );

            if (!response.getStatusCode().is2xxSuccessful()) {
                log.error("Failed fetching posts for userId={}: {}",userId, response.getBody());
                throw new RuntimeException("Error fetching posts from post-management-service");
            }
    
        List<PostDto> postDtos = response.getBody();
        //converting needed fields from post to newsfeeddto
            List<NewsfeedPostDto> newsfeedPosts = postDtos.stream()
                .map(post -> NewsfeedPostDto.builder()
                    .id(post.getId())
                    .userId(post.getUser_id())
                    .body(post.getBody())
                    .createdAt(post.getCreated_at())
                    .likesCount(post.getLikes_count())
                    .commentsCount(post.getComments_count())
                    .build())
            .collect(Collectors.toList());
        
        log.info("Successfully fetched {} posts for userId={}", newsfeedPosts.size(), userId);
        return newsfeedPosts;

        }catch(Exception exception){
            log.error("Error fetching posts userId={}", userId, exception);
            return Collections.emptyList();
        }
    }
}
