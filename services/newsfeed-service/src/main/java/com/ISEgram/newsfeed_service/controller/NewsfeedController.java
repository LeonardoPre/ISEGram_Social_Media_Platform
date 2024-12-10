package com.ISEgram.newsfeed_service.controller;

import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;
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
import org.openapitools.model.Preferences;

import java.util.List;


@RestController
public class NewsfeedController{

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
}