package com.worldtripclub.service;

import com.worldtripclub.dto.PostDto;
import com.worldtripclub.entity.Post;
import com.worldtripclub.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PostService {
    
    private final PostRepository postRepository;
    
    @Autowired
    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }
    
    @Transactional(readOnly = true)
    public List<PostDto> getAllPosts() {
        return postRepository.findByOrderByCreatedAtDesc()
            .stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public PostDto getPostById(Long id) {
        Post post = postRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("게시글을 찾을 수 없습니다."));
        post.increaseViewCount();
        postRepository.save(post);
        return convertToDto(post);
    }
    
    @Transactional
    public PostDto createPost(PostDto postDto) {
        Post post = new Post();
        post.setTitle(postDto.getTitle());
        post.setContent(postDto.getContent());
        post.setAuthor(postDto.getAuthor());
        post.setCategory(postDto.getCategory());
        post.setViewCount(0);
        
        Post savedPost = postRepository.save(post);
        return convertToDto(savedPost);
    }
    
    @Transactional
    public PostDto updatePost(Long id, PostDto postDto) {
        Post post = postRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("게시글을 찾을 수 없습니다."));
        
        post.setTitle(postDto.getTitle());
        post.setContent(postDto.getContent());
        post.setCategory(postDto.getCategory());
        
        Post updatedPost = postRepository.save(post);
        return convertToDto(updatedPost);
    }
    
    @Transactional
    public void deletePost(Long id) {
        postRepository.deleteById(id);
    }
    
    @Transactional(readOnly = true)
    public List<PostDto> searchPosts(String keyword) {
        return postRepository.findByTitleContainingOrContentContainingOrderByCreatedAtDesc(keyword, keyword)
            .stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<PostDto> getPostsByCategory(String category) {
        return postRepository.findByCategoryOrderByCreatedAtDesc(category)
            .stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }
    
    private PostDto convertToDto(Post post) {
        PostDto dto = new PostDto();
        dto.setId(post.getId());
        dto.setTitle(post.getTitle());
        dto.setContent(post.getContent());
        dto.setAuthor(post.getAuthor());
        dto.setCreatedAt(post.getCreatedAt());
        dto.setUpdatedAt(post.getUpdatedAt());
        dto.setViewCount(post.getViewCount());
        dto.setCategory(post.getCategory());
        return dto;
    }
}
