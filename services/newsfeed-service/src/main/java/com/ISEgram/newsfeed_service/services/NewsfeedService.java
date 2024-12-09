package com.ISEgram.newsfeed_service.services;

import java.util.List;

import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;

import org.openapitools.model.Feed;

public interface NewsfeedService {

    Feed getNewsfeed(Long userId, int page,int size, String sort);
    
}
