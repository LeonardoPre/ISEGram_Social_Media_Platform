package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;
import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;
import com.ISEgram.post_management.domain.dto.PostDto;

// generated classes
import org.openapitools.model.Post;
import org.openapitools.model.Feed;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.nio.file.attribute.UserDefinedFileAttributeView;
import java.util.*;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class NewsfeedImpl implements NewsfeedService{

    private final RestTemplate restTemplate;
    private final String postManagementUrl;
    private final String userManagementUrl;


    private static final Logger log = LoggerFactory.getLogger(NewsfeedImpl.class);

    public NewsfeedImpl(RestTemplate restTemplate, @Value("${user.management.service.url}") String userManagementUrl, @Value("${post.management.service.url}") String postManagementUrl){
        this.restTemplate = restTemplate;
        this.userManagementUrl = userManagementUrl;
        this.postManagementUrl = postManagementUrl;

    }

//fetching posts from post-management, further imp. needed 
    @Override
    public Feed getNewsfeed(Long userId, int page,int size, String sort){

        // Step 0: initialize
        Feed feed = new Feed();

        // Step 1: Get FollowerIDs for User
        
        List<Long> followerIds = getFollowerIds(userId);

            // list of Posts to fill for feed
        List<Post> newsfeedPosts = new ArrayList<>(); 

        // Step 2: Fetch Posts for each Follower
            // TODO: add loop that goes over every follower of list and fetches all their posts

        String url = String.format("%s/posts/user/%d?page=%d&size=%d&sort=%s", postManagementUrl, userId,page,size,sort);
        
        try{
            log.info("Fetching posts for userId={} from URL={}", userId, url);
            
            ResponseEntity<List<Post>> response = restTemplate.exchange(
                url, 
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<Post>>() {}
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
        return Feed;

        }catch(Exception exception){
            log.error("Error fetching posts userId={}", userId, exception);
            return Collections.emptyList();
        }
    }

// retrieve follower IDs for a specific User    
    private List<Long> getFollowerIds(Long userId) {
        String url = String.format("%s/users/%d/followers", userManagementUrl, userId);
        
        try {
            log.info("Fetching followers for userId={} from URL={}", userId, url);
            
            ResponseEntity<List<Long>> response = restTemplate.exchange(
                url, 
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<Long>>() {}
            );
    
            if (!response.getStatusCode().is2xxSuccessful()) {
                log.error("Failed fetching followers for userId={}: {}", userId, response.getStatusCode());
                throw new RuntimeException("Error fetching followers from user-management-service");
            }
    
            List<Long> followerIds = response.getBody();
            log.info("Successfully fetched {} followers for userId={}", followerIds.size(), userId);
            return followerIds;
    
        } catch(Exception exception) {
            log.error("Error fetching followers for userId={}", userId, exception);
            return Collections.emptyList();
        }
    }

    // retrieve all Posts of a User by ID
    public List<Post> getPostsfromUser(Long userId){
        String url = String.format("%s/posts/user/%d", postManagementUrl, userId);

        ResponseEntity<List<Post>> response = restTemplate.exchange(
            url,
            HttpMethod.GET,
            null,
            new ParameterizedTypeReference<List<Post>>() {}
            );
        if(!response.getStatusCode().is2xxSuccessful()){
            // handle error
            log.error("Failed fetching Posts for userId={}: {}", userId, response.getStatusCode());
            return Collections.emptyList();
        }else{
            return response.getBody();
        }
    }
}
