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
 * FeedFeedIdPreferencesPut200Response
 */

@JsonTypeName("_feed__feedId__preferences_put_200_response")
@Generated(value = "org.openapitools.codegen.languages.SpringCodegen", date = "2024-12-05T15:46:17.588906+01:00[Europe/Berlin]", comments = "Generator version: 7.10.0")
public class FeedFeedIdPreferencesPut200Response {

  private String feedId;

  public FeedFeedIdPreferencesPut200Response feedId(String feedId) {
    this.feedId = feedId;
    return this;
  }

  /**
   * ID of updated Feed
   * @return feedId
   */
  
  @Schema(name = "feedId", description = "ID of updated Feed", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
  @JsonProperty("feedId")
  public String getFeedId() {
    return feedId;
  }

  public void setFeedId(String feedId) {
    this.feedId = feedId;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }
    FeedFeedIdPreferencesPut200Response feedFeedIdPreferencesPut200Response = (FeedFeedIdPreferencesPut200Response) o;
    return Objects.equals(this.feedId, feedFeedIdPreferencesPut200Response.feedId);
  }

  @Override
  public int hashCode() {
    return Objects.hash(feedId);
  }

  @Override
  public String toString() {
    StringBuilder sb = new StringBuilder();
    sb.append("class FeedFeedIdPreferencesPut200Response {\n");
    sb.append("    feedId: ").append(toIndentedString(feedId)).append("\n");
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

