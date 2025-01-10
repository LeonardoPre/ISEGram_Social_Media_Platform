package com.ISEgram.newsfeed_service.services;

import java.util.List;

import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;

import org.openapitools.model.Feed;
import org.openapitools.model.FeedPagination;
import org.openapitools.model.Post;
import org.openapitools.model.Preferences;

public interface NewsfeedService {

    Feed getNewsfeed(Long userId, Preferences preferences, FeedPagination pagination);
    List<Post> refreshFeed(Long userId, Preferences preferences);
    
}
