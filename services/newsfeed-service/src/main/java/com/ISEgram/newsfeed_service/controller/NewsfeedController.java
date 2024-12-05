package com.isegram.newsfeed_service.controller;

import com.isegram.newsfeed_service.model.NewsfeedPostDto;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Arrays;

@RestController
public class NewsfeedController{

    @Autowired
    public NewsfeedController(NewsfeedService newsfeedService) {
        this.newsfeedService = newsfeedService;
    }

    @GetMapping("/feed")
    public List<NewsfeedPostDto> getNewsfeed(
        @RequestParam Long userId,
        @RequestParam(defaultValue = "1") int page,
        @RequestParam(defaultValue = "10") int size,        
        @RequestParam(defaultValue = "chronological") String sort){
        
        return newsfeedService.getNewsfeed(userId,page, size, sort);
    }
}