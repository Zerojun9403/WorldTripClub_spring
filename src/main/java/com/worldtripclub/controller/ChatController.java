package com.worldtripclub.controller;

import com.worldtripclub.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {
    
    private final ChatService chatService;
    
    @Autowired
    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }
    
    @PostMapping
    public Mono<ResponseEntity<Map<String, String>>> sendMessage(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        
        if (message == null || message.trim().isEmpty()) {
            return Mono.just(ResponseEntity.badRequest()
                .body(Map.of("error", "메시지를 입력해주세요.")));
        }
        
        return chatService.sendMessage(message)
            .map(response -> ResponseEntity.ok(Map.of("response", response)))
            .onErrorResume(e -> Mono.just(ResponseEntity.internalServerError()
                .body(Map.of("error", "응답 생성 중 오류가 발생했습니다."))));
    }
}
