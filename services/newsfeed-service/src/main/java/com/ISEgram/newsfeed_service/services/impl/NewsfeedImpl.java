package com.ISEgram.newsfeed_service.services.impl;

import com.ISEgram.newsfeed_service.services.NewsfeedService;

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

        Feed feed = new Feed();
       
        feed.setId(generateFeedId(userId));
        feed.setPagination(pagination);

        List<Long> followeeIds = getFolloweeIds(userId);  // Get FollowerIDs for User      
        log.info("Followee ids for user userId={}: {}", userId, followeeIds);

        List<Post> allPosts = new ArrayList<>(); 

        // Step 2: Fetch Posts for each Follower (if Followed someone)

        // Loop over follower list
        if(!followeeIds.isEmpty()){
            // if User follows someone
            for (Long followeeId : followeeIds){
                try{
                    // Fetch Posts for Current User
                    List<Post> followeePosts = getPostsFromUser(followeeId);
                    log.info("Retrieved {} posts from followeeId={}", followeePosts.size(), followeeId);
                    if (followeePosts != null && !followeePosts.isEmpty()){
                        allPosts.addAll(followeePosts);
                        log.info("Fetched {} posts for followeeId={}", followeePosts.size(), followeeId);
                    }else {
                        log.info("No posts found for followeeId={}", followeeId);
                    }
                } catch (Exception e){
                    log.error("Error Fetching posts for followeeId{}", followeeId);
                }
            }   
        }else{ // if User doesn't follow anyone
            allPosts = getAllPosts();
            log.info("No followees are found. Fetched available Posts");
        }

        // Step 3: Preferences and paginate
        log.info("Before applying preferences: total posts={}", allPosts.size());
        applyPreferences(allPosts, preferences);
        log.info("After applying preferences: total posts={}", allPosts.size());

            
        // paginate posts
        List <Post> paginatedPosts = paginatePosts(allPosts, pagination);
        log.info("Pagination result: returning {} posts on page {} with size {}", 
             paginatedPosts.size(), pagination.getCurrentPage(), pagination.getTotalPosts());


        // set Pagination Information 
        int totalPosts = allPosts.size();
        pagination.setTotalPosts(totalPosts);
        pagination.setTotalPages((int) Math.ceil((double) allPosts.size() / pagination.getTotalPosts()));
        
        feed.setPosts(paginatedPosts);

        // Step 4: Populate Feed object and return

        log.info("Newsfeed for userId={} and totalPosts={}", userId, allPosts.size()); //logs 
        return feed;

    }

// retrieve followee IDs for a specific User    
private List<Long> getFolloweeIds(Long userId) {
    String url = String.format("%s/profiles/%d/following", userManagementUrl, userId); //new endpoint from user-service

    try {
        log.info("Fetching followees for userId={} from URL={}", userId, url);

        ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
            url,
            HttpMethod.GET,
            null,
            new ParameterizedTypeReference<List<Map<String, Object>>>() {}
        );

        if (!response.getStatusCode().is2xxSuccessful()) {
            log.error("Failed fetching followees for userId={}: {}", userId, response.getStatusCode());
            throw new RuntimeException("Error fetching followees from user-management-service");
        }

        // Extract followee IDs from the response
        return response.getBody().stream()
                .map(profile -> Long.valueOf(profile.get("id").toString()))
                .collect(Collectors.toList());

    } catch (Exception exception) {
        log.error("Error fetching followees for userId={}", userId, exception);
        return Collections.emptyList();
    }
}


    // retrieve all Posts of a User by ID
    private List<Post> getPostsFromUser(Long userId) {
        String url = String.format("%s/user/%d", postManagementUrl, userId); //fixed format
        return fetchPosts(url);
    }
    

    private List<Post> getAllPosts() {
        String url = String.format("%s/posts", postManagementUrl);
        return fetchPosts(url);
    }
    
    
    // generates unique Feed-ID
    private String generateFeedId(Long userId) {
        return "feed-" + userId + "-" + UUID.randomUUID().toString();
    }

    // apply given Preferences to Feed
    private void applyPreferences(List<Post> posts, Preferences preferences) {
        // sort by preference
        if (preferences.getSort() == Preferences.SortEnum.CHRONOLOGICAL) {
            posts.sort(Comparator.comparing(
                Post::getCreatedAt, Comparator.nullsLast(Comparator.naturalOrder())
            ).reversed());
        } 
        else if (preferences.getSort() == Preferences.SortEnum.MOST_LIKED) {
            posts.sort(Comparator.comparing(
                Post::getLikesCount, Comparator.nullsLast(Comparator.naturalOrder())
            ).reversed());
        } 
        else if (preferences.getSort() == Preferences.SortEnum.MOST_COMMENTED) {
            posts.sort(Comparator.comparing(
                Post::getCommentsCount, Comparator.nullsLast(Comparator.naturalOrder())
            ).reversed());
        }
    }
    

    // pagination
    private List<Post> paginatePosts(List<Post> posts, FeedPagination pagination){
        int currentPage;
        if(pagination.getCurrentPage() < 1){
            currentPage = 1;
        }else{
            currentPage = pagination.getCurrentPage();
        }
        int postsPerPage = pagination.getTotalPosts(); 

        int start = (currentPage - 1) * postsPerPage;
        int end = Math.min(start + postsPerPage, posts.size()); //e.g. if there are less than 10 posts
        
        if(start >= posts.size()){
            return Collections.emptyList();
        }
        pagination.setTotalPosts(posts.size());
        pagination.setTotalPages((int) Math.ceil((double) posts.size() / postsPerPage));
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
