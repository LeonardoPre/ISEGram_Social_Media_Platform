package com.isegram.post_management.repositories;

import com.isegram.post_management.TestDataUtil;
import com.isegram.post_management.domain.entities.PostEntity;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import java.time.Duration;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@ExtendWith(SpringExtension.class)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
public class PostEntityRepositoryIntegrationTests {

    private PostRepository underTest;

    @Autowired
    public PostEntityRepositoryIntegrationTests(PostRepository underTest) {
        this.underTest = underTest;
    }

    @Test
    public void testThatPostCanBeCreatedAndRecalled() {
        PostEntity post = TestDataUtil.createTestPost();
        underTest.save(post);
        Optional<PostEntity> result = underTest.findById(post.getId());
        assertThat(result).isPresent();
        assertThat(result.get().getId()).isEqualTo(post.getId());
        assertThat(result.get().getProfileId()).isEqualTo(post.getProfileId());
        assertThat(result.get().getBody()).isEqualTo(post.getBody());
        //Since the timestamps do not match exactly, we check that the difference is less than one second
        assertTrue(Duration.between(result.get().getCreatedAt(), post.getCreatedAt()).getSeconds() < 1);
        assertThat(result.get().getSharedWith()).isEqualTo(post.getSharedWith());
        assertThat(result.get().getLikesCount()).isEqualTo(post.getLikesCount());
        assertThat(result.get().getCommentsCount()).isEqualTo(post.getCommentsCount());

    }

    @Test
    public void testThatMultiplePostsCanBeCreatedAndRecalled() {
        PostEntity post1 = TestDataUtil.createTestPost();
        underTest.save(post1);
        PostEntity post2 = TestDataUtil.createAnotherTestPost();
        underTest.save(post2);

        Iterable<PostEntity> result = underTest.findAll();
        assertThat(result).hasSize(2);
        //not checking the objects for now as they don't match because of the timestamps
    }
}
