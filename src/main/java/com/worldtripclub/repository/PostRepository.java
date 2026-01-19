package com.worldtripclub.repository;

import com.worldtripclub.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    
    List<Post> findByOrderByCreatedAtDesc();
    
    List<Post> findByCategoryOrderByCreatedAtDesc(String category);
    
    List<Post> findByTitleContainingOrContentContainingOrderByCreatedAtDesc(
        String title, String content);
}
