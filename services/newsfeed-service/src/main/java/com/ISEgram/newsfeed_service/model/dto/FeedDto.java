package com.ISEgram.newsfeed_service.model.dto;
import java.util.List;

import org.openapitools.model.ExtraContent;

import com.ISEgram.newsfeed_service.model.dto.NewsfeedPostDto;

public class FeedDto {
    private String id;
    private Preferences prefenrences;
    private List<NewsfeedPostDto> posts; 
    private List<ExtraContent> extraContent;

    public static class Preferences{
        private String sort;
        private String filter;

    }
}
