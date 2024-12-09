package com.ISEgram.newsfeed_service.controller;

import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;
import com.ISEgram.newsfeed_service.services.NewsfeedService;

import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import org.openapitools.model.Feed;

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
        @RequestParam(defaultValue = "chronological") String sort){
        
        return newsfeedService.getNewsfeed(userId,page, size, sort);
    }
}