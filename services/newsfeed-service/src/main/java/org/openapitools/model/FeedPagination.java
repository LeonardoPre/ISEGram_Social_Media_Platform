package org.openapitools.model;

import java.net.URI;
import java.util.Objects;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonTypeName;
import org.openapitools.jackson.nullable.JsonNullable;
import java.time.OffsetDateTime;
import javax.validation.Valid;
import javax.validation.constraints.*;
import io.swagger.v3.oas.annotations.media.Schema;


import java.util.*;
import javax.annotation.Generated;

/**
 * FeedPagination
 */

@JsonTypeName("Feed_pagination")
@Generated(value = "org.openapitools.codegen.languages.SpringCodegen", date = "2024-12-05T15:46:17.588906+01:00[Europe/Berlin]", comments = "Generator version: 7.10.0")
public class FeedPagination {

  private Integer currentPage;

  private Integer totalPages;

  private Integer totalPosts;

  public FeedPagination currentPage(Integer currentPage) {
    this.currentPage = currentPage;
    return this;
  }

  /**
   * Get currentPage
   * @return currentPage
   */
  
  @Schema(name = "currentPage", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("currentPage")
  public Integer getCurrentPage() {
    return currentPage;
  }

  public void setCurrentPage(Integer currentPage) {
    this.currentPage = currentPage;
  }

  public FeedPagination totalPages(Integer totalPages) {
    this.totalPages = totalPages;
    return this;
  }

  /**
   * Get totalPages
   * @return totalPages
   */
  
  @Schema(name = "totalPages", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("totalPages")
  public Integer getTotalPages() {
    return totalPages;
  }

  public void setTotalPages(Integer totalPages) {
    this.totalPages = totalPages;
  }

  public FeedPagination totalPosts(Integer totalPosts) {
    this.totalPosts = totalPosts;
    return this;
  }

  /**
   * Get totalPosts
   * @return totalPosts
   */
  
  @Schema(name = "totalPosts", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("totalPosts")
  public Integer getTotalPosts() {
    return totalPosts;
  }

  public void setTotalPosts(Integer totalPosts) {
    this.totalPosts = totalPosts;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }
    FeedPagination feedPagination = (FeedPagination) o;
    return Objects.equals(this.currentPage, feedPagination.currentPage) &&
        Objects.equals(this.totalPages, feedPagination.totalPages) &&
        Objects.equals(this.totalPosts, feedPagination.totalPosts);
  }

  @Override
  public int hashCode() {
    return Objects.hash(currentPage, totalPages, totalPosts);
  }

  @Override
  public String toString() {
    StringBuilder sb = new StringBuilder();
    sb.append("class FeedPagination {\n");
    sb.append("    currentPage: ").append(toIndentedString(currentPage)).append("\n");
    sb.append("    totalPages: ").append(toIndentedString(totalPages)).append("\n");
    sb.append("    totalPosts: ").append(toIndentedString(totalPosts)).append("\n");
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

