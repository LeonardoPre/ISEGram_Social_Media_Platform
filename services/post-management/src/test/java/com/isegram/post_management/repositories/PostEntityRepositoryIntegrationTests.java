package com.isegram.post_management.repositories;

import com.isegram.post_management.TestDataUtil;
import com.isegram.post_management.domain.entities.PostEntity;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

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
        assertThat(result.get()).isEqualTo(post);
    }
}
