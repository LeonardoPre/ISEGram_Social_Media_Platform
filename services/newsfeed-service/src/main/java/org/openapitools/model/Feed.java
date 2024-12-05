package org.openapitools.model;

import java.net.URI;
import java.util.Objects;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonCreator;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.openapitools.model.ExtraContent;
import org.openapitools.model.FeedPagination;
import org.openapitools.model.Post;
import org.openapitools.model.Preferences;
import org.openapitools.jackson.nullable.JsonNullable;
import java.time.OffsetDateTime;
import javax.validation.Valid;
import javax.validation.constraints.*;
import io.swagger.v3.oas.annotations.media.Schema;


import java.util.*;
import javax.annotation.Generated;

/**
 * Feed
 */

@Generated(value = "org.openapitools.codegen.languages.SpringCodegen", date = "2024-12-05T15:46:17.588906+01:00[Europe/Berlin]", comments = "Generator version: 7.10.0")
public class Feed {

  private String id;

  private Preferences preferences;

  @Valid
  private List<@Valid Post> posts = new ArrayList<>();

  @Valid
  private List<@Valid ExtraContent> extraContent = new ArrayList<>();

  private FeedPagination pagination;

  public Feed() {
    super();
  }

  /**
   * Constructor with only required parameters
   */
  public Feed(String id) {
    this.id = id;
  }

  public Feed id(String id) {
    this.id = id;
    return this;
  }

  /**
   * Unique Feed-ID
   * @return id
   */
  @NotNull 
  @Schema(name = "id", description = "Unique Feed-ID", requiredMode = Schema.RequiredMode.REQUIRED)
  @JsonProperty("id")
  public String getId() {
    return id;
  }

  public void setId(String id) {
    this.id = id;
  }

  public Feed preferences(Preferences preferences) {
    this.preferences = preferences;
    return this;
  }

  /**
   * Get preferences
   * @return preferences
   */
  @Valid 
  @Schema(name = "preferences", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("preferences")
  public Preferences getPreferences() {
    return preferences;
  }

  public void setPreferences(Preferences preferences) {
    this.preferences = preferences;
  }

  public Feed posts(List<@Valid Post> posts) {
    this.posts = posts;
    return this;
  }

  public Feed addPostsItem(Post postsItem) {
    if (this.posts == null) {
      this.posts = new ArrayList<>();
    }
    this.posts.add(postsItem);
    return this;
  }

  /**
   * List of posts in the feed (can be empty)
   * @return posts
   */
  @Valid 
  @Schema(name = "posts", description = "List of posts in the feed (can be empty)", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("posts")
  public List<@Valid Post> getPosts() {
    return posts;
  }

  public void setPosts(List<@Valid Post> posts) {
    this.posts = posts;
  }

  public Feed extraContent(List<@Valid ExtraContent> extraContent) {
    this.extraContent = extraContent;
    return this;
  }

  public Feed addExtraContentItem(ExtraContent extraContentItem) {
    if (this.extraContent == null) {
      this.extraContent = new ArrayList<>();
    }
    this.extraContent.add(extraContentItem);
    return this;
  }

  /**
   * List of extra Content like ads or polls or other
   * @return extraContent
   */
  @Valid 
  @Schema(name = "extraContent", description = "List of extra Content like ads or polls or other", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("extraContent")
  public List<@Valid ExtraContent> getExtraContent() {
    return extraContent;
  }

  public void setExtraContent(List<@Valid ExtraContent> extraContent) {
    this.extraContent = extraContent;
  }

  public Feed pagination(FeedPagination pagination) {
    this.pagination = pagination;
    return this;
  }

  /**
   * Get pagination
   * @return pagination
   */
  @Valid 
  @Schema(name = "pagination", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("pagination")
  public FeedPagination getPagination() {
    return pagination;
  }

  public void setPagination(FeedPagination pagination) {
    this.pagination = pagination;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }
    Feed feed = (Feed) o;
    return Objects.equals(this.id, feed.id) &&
        Objects.equals(this.preferences, feed.preferences) &&
        Objects.equals(this.posts, feed.posts) &&
        Objects.equals(this.extraContent, feed.extraContent) &&
        Objects.equals(this.pagination, feed.pagination);
  }

  @Override
  public int hashCode() {
    return Objects.hash(id, preferences, posts, extraContent, pagination);
  }

  @Override
  public String toString() {
    StringBuilder sb = new StringBuilder();
    sb.append("class Feed {\n");
    sb.append("    id: ").append(toIndentedString(id)).append("\n");
    sb.append("    preferences: ").append(toIndentedString(preferences)).append("\n");
    sb.append("    posts: ").append(toIndentedString(posts)).append("\n");
    sb.append("    extraContent: ").append(toIndentedString(extraContent)).append("\n");
    sb.append("    pagination: ").append(toIndentedString(pagination)).append("\n");
    sb.append("}");
    return sb.toString();
  }

  /**
   * Convert the given object to string with each line indented by 4 spaces
   * (except the first line).
   */
  private String toIndentedString(Object o) {
    if (o == null) {
      return "null";
    }
    return o.toString().replace("\n", "\n    ");
  }
}

