package com.ISEgram.newsfeed_service.services;

import java.util.List;

import com.ISEgram.newsfeed_service.model.NewsfeedPostDto;

public interface NewsfeedService {

    List<NewsfeedPostDto> getNewsfeed(Long userId, int page,int size, String sort);
    
}
