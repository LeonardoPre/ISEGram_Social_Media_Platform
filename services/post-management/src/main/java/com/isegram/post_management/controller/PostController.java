package com.isegram.post_management.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PostController {

    @RequestMapping("/posts")
    public String displayPost() {
        return "Here are all the posts we have in Isegram";
    }
}
