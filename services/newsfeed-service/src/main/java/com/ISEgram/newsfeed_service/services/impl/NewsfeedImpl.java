package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;
import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;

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
import java.time.OffsetDateTime;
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

    @Override
    public Feed getNewsfeed(Long userId, Preferences preferences, FeedPagination pagination){
        
        // Step 0: initialize
        Feed feed = new Feed();
            // unique Feed-ID
        String feedId = generateFeedId(userId);
       
        feed.setId(feedId);
        feed.setPagination(pagination);

        // Step 1: Get FollowerIDs for User
        List<Long> followerIds = getFollowerIds(userId);        

        // list of Posts to fill for feed
        List<Post> allPosts = new ArrayList<>(); 

        //List<Post> allPosts = getPostsfromUser(followerIds, pagination.getCurrentPage(), pagination.getTotalPosts(), preferences.getSort().toString());

        // Step 2: Fetch Posts for each Follower (if Followed someone)

        // Loop over follower list
        if(!followerIds.isEmpty()){
            // if User follows someone
            for (Long followerId : followerIds){
                try{
                    // Fetch Posts for Current User
                    List<Post> followerPosts = getPostsFromUser(followerId);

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
            allPosts = getAllPosts();    
        }else{
            // if User doesnt follow anyone
            allPosts = getAllPosts();
            log.info("No followers found. Fetched available Posts");
        }
        


        // Step 3: Preferences and paginate
            // TODO: Preferences

        applyPreferences(allPosts, preferences); // TODO: filter Posts based on Preferences -> filter
            
        // TODO: Pagination
            // paginate posts
        List <Post> paginatedPosts = paginatePosts(allPosts, pagination);

            // set Pagination Information 
        int totalPosts = allPosts.size();
        pagination.setTotalPosts(totalPosts);
        pagination.setTotalPages((int) Math.ceil((double) allPosts.size() / pagination.getTotalPosts()));
        
        feed.setPosts(paginatedPosts);

        // Step 4: Populate Feed object and return

        log.info("Generated newsfeed with id={} posts for UserId={}", feedId, userId);
        return feed;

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
    private List<Post> getPostsFromUser(Long userId) {
        String url = String.format("%s/posts/user/%d", postManagementUrl, userId);
        return fetchPosts(url); // Nutzt die bereits bestehende Methode fetchPosts
    }

    private List<Post> getAllPosts(){
        String url = postManagementUrl + "/posts";
        return fetchPosts(url);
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
        int currentPage;
        if(pagination.getCurrentPage() < 1){
            currentPage = 1;
        }else{
            currentPage = pagination.getCurrentPage();
        }
        int postsPerPage = Math.max(10, pagination.getTotalPosts()); //upper limit of 10 for displayed posts

        int start = (currentPage - 1) * postsPerPage;
        int end = Math.min(start + postsPerPage, posts.size()); //e.g. if there are less than 10 posts
        
        if(start >= posts.size()){
            return Collections.emptyList();
        }
        return posts.subList(start, end);
    }


    // fetch list of posts of url
    private List<Post> fetchPosts(String url) {
        try {
            log.info("Fetching posts from URL={}", url);
            ResponseEntity<List<Post>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<Post>>() {}
            );
            if (!response.getStatusCode().is2xxSuccessful()) {
                log.error("Failed fetching posts: {}", response.getStatusCode());
                return Collections.emptyList();
            }
            return response.getBody();
        } catch (Exception e) {
            log.error("Error fetching posts from URL={}", url, e);
            return Collections.emptyList();
        }
    }
    
    @Override
    public List<Post> refreshFeed(Long userId, Preferences preferences){
        List<Post> allPosts = getAllPosts();
        
        applyPreferences(allPosts, preferences);
        return allPosts;
        }
        

}
