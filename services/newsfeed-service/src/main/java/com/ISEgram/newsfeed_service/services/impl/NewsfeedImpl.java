package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;
import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;
import com.ISEgram.post_management.domain.dto.PostDto;

// generated classes
import org.openapitools.model.Post;
import org.openapitools.model.Feed;
import org.openapitools.model.Preferences;
import org.openapitools.model.FeedPagination;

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

    public NewsfeedImpl(RestTemplate restTemplate, 
                        @Value("${user.management.service.url}") String userManagementUrl, 
                        @Value("${post.management.service.url}") String postManagementUrl)
                        {
        this.restTemplate = restTemplate;
        this.userManagementUrl = userManagementUrl;
        this.postManagementUrl = postManagementUrl;
    }

//fetching posts from post-management, further imp. needed 
    @Override
    public Feed getNewsfeed(Long userId, Preferences preferences, FeedPagination pagination){

        // Step 0: initialize
        Feed feed = new Feed();
            // unique Feed-ID
        String feedId = generateFeedId(userId);
        feed.setId(feedId);

        // Step 1: Get FollowerIDs for User
        
        List<Long> followerIds = getFollowerIds(userId);

            // list of Posts to fill for feed
        List<Post> allPosts = new ArrayList<>(); 

        // Step 2: Fetch Posts for each Follower

        // Loop over follower list
        for (Long followerId : followerIds){
            try{
                // Fetch Posts for Current User
                List<Post> followerPosts = getPostsfromUser(followerId);

                if (followerPosts != null && !followerPosts.isEmpty()){
                    allPosts.addAll(followerPosts);
                    log.info("Fetched {} posts for UserId={}", followerPosts.size(), followerId);
                }else {
                    log.info("No posts found for UserId={}", followerId);
                }
            } catch (Exception e){
                log.error("Error Fetching posts for followerId{}", followerId);
            }
        }


        // Step 3: Preferences and paginate
            // TODO: Preferences

        applyPreferences(allPosts, preferences); // TODO: filter Posts based on Preferences -> filter
            
        // TODO: Pagination
            // paginate posts
        List <Post> paginatedPosts = paginatePosts(allPosts, pagination);

            // set Pagination Information 
        pagination.setTotalPosts(allPosts.size());
        pagination.setTotalPages((int) Math.ceil((double) allPosts.size() / pagination.getTotalPosts()));
        feed.setPagination(pagination);

        int totalPosts = allPosts.size();
        int totalPages = (int) Math.ceil(totalPosts / (double) pagination.getTotalPosts());
        pagination.setCurrentPage(totalPages);

        // Step 4: Populate Feed object and return

        feed.setPosts(paginatedPosts);
        feed.setPagination(pagination);
        log.info("Generated newsfeed with id={} posts for UserId={}", feedId, userId);
        return feed;

        /*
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

        }catch(Exception exception){
            log.error("Error fetching posts userId={}", userId, exception);
            return Collections.emptyList();
        }
        */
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
        try{
            ResponseEntity<List<Post>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<Post>>() {}
                );
            if(!response.getStatusCode().is2xxSuccessful()){
                log.error("Failed fetching Posts for userId={}: {}", userId, response.getStatusCode());
                return Collections.emptyList();
            }else{
                return response.getBody();
            }
        }catch (Exception e){
            log.error("Error fetching posts for userId={}", userId, e);
            return Collections.emptyList();
        }
    }

    // generates unique Feed-ID
    private String generateFeedId(Long userId) {
        return "feed-" + userId + "-" + UUID.randomUUID().toString();
    }

    // apply given Preferences to Feed
    private void applyPreferences(List<Post> posts, Preferences preferences){
        // sort by preference
            // CHRONOLOGICAL
        if(preferences.getSort() == Preferences.SortEnum.CHRONOLOGICAL){
            posts.sort(Comparator.comparing(Post::getCreatedAt).reversed());
            // MOST LIKED
        } else if(preferences.getSort() == Preferences.SortEnum.MOST_LIKED){
            posts.sort(Comparator.comparing(Post::getLikesCount).reversed());
            // MOST COMMENTED
        } else if(preferences.getSort() == Preferences.SortEnum.MOST_COMMENTED){
            posts.sort(Comparator.comparing(Post::getCommentsCount).reversed());
        }
            // other filter options ...
    }

    // pagination
    private List<Post> paginatePosts(List<Post> posts, FeedPagination pagination){
        int start = (pagination.getCurrentPage() - 1) * pagination.getTotalPosts();
        int end = Math.min(start + pagination.getTotalPosts(), posts.size());
        if(start > posts.size()){
            return Collections.emptyList();
        }
        return posts.subList(start, end);
    }
}
