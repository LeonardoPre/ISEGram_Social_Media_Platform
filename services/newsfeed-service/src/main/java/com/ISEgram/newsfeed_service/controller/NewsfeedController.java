package com.ISEgram.newsfeed_service.controller;

import com.ISEgram.newsfeed_service.services.NewsfeedService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
//import org.springframework.stereotype.Service;
//import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import org.openapitools.model.Feed;
import org.openapitools.model.FeedPagination;
import org.openapitools.model.Post;
import org.openapitools.model.Preferences;

import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
public class NewsfeedController{
    private static final Logger log = LoggerFactory.getLogger(NewsfeedController.class);
    private NewsfeedService newsfeedService;

    @Autowired
    public NewsfeedController(NewsfeedService newsfeedService) {
        this.newsfeedService = newsfeedService;
    }

    @GetMapping("/feed")
    public Feed getNewsfeed(
        @RequestParam Long userId,
        @RequestParam(defaultValue = "1") int page,
        @RequestParam(defaultValue = "10") int size,        
        @RequestParam(defaultValue = "chronological") String sort,
        @RequestParam(required = false) String filter)
        
        {

        // validation
        if (userId == null || userId <= 0){
            throw new IllegalArgumentException("Illegal UserId");
        }

        if (page < 1){
            throw new IllegalArgumentException("Page must be greater than 0");
        }

        if (size < 1){
            throw new IllegalArgumentException("Size must be greater than 0");
        }
        
        // create preference-object
        Preferences preferences = new Preferences();
        preferences.setSort(Preferences.SortEnum.fromValue(sort));
        preferences.setFilter(filter);
        

        // create pagination-object
        FeedPagination pagination = new FeedPagination();
        pagination.setCurrentPage(page);
        pagination.setTotalPosts(size);  
        return newsfeedService.getNewsfeed(userId, preferences, pagination);
    }

    @GetMapping("/refresh")
    public ResponseEntity<List<Post>> refreshFeed(@RequestParam Long userId,
            @RequestParam(defaultValue = "chronological") String sort  //sorted chronologically as default
    ){
        if(userId < 1 || userId == null){
            throw new IllegalArgumentException("userId not valid");
        }

        Preferences preferences = new Preferences();
        preferences.setSort(Preferences.SortEnum.fromValue(sort));

        log.info("Refreshing the feed for userId={}, sort={}", userId, sort);

        List<Post> newFeed = newsfeedService.refreshFeed(userId, preferences);
        return ResponseEntity.ok(newFeed);
    }
}