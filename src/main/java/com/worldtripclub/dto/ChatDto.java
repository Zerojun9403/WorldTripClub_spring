package com.worldtripclub.dto;

import lombok.*;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatRequestDto {
    private String message;
    private List<ChatMessageDto> history;
}

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
class ChatMessageDto {
    private String role; // "user" or "assistant"
    private String content;
}

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
class ChatResponseDto {
    private String response;
    private boolean success;
    private String error;
}
