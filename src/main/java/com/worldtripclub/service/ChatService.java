package com.worldtripclub.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.HashMap;
import java.util.Map;

@Service
public class ChatService {
    
    private final WebClient webClient;
    
    @Value("${openai.api.key:}")
    private String apiKey;
    
    public ChatService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder
            .baseUrl("https://api.openai.com/v1")
            .build();
    }
    
    public Mono<String> sendMessage(String message) {
        // OpenAI API를 사용하는 경우
        if (apiKey != null && !apiKey.isEmpty()) {
            return callOpenAI(message);
        } else {
            // API 키가 없는 경우 간단한 응답 생성
            return Mono.just(generateSimpleResponse(message));
        }
    }
    
    private Mono<String> callOpenAI(String message) {
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", "gpt-3.5-turbo");
        requestBody.put("messages", new Object[]{
            Map.of("role", "system", "content", "당신은 세계여행 전문가입니다. 사용자의 여행 관련 질문에 친절하고 상세하게 답변해주세요."),
            Map.of("role", "user", "content", message)
        });
        requestBody.put("max_tokens", 500);
        
        return webClient.post()
            .uri("/chat/completions")
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .bodyValue(requestBody)
            .retrieve()
            .bodyToMono(Map.class)
            .map(response -> {
                Map<String, Object> choices = (Map<String, Object>) ((java.util.List<?>) response.get("choices")).get(0);
                Map<String, Object> messageObj = (Map<String, Object>) choices.get("message");
                return (String) messageObj.get("content");
            })
            .onErrorResume(e -> Mono.just("죄송합니다. 응답을 생성하는 중 오류가 발생했습니다."));
    }
    
    private String generateSimpleResponse(String message) {
        String lowerMessage = message.toLowerCase();
        
        if (lowerMessage.contains("안녕") || lowerMessage.contains("hello")) {
            return "안녕하세요! WorldTripClub 여행 도우미입니다. 무엇을 도와드릴까요?";
        } else if (lowerMessage.contains("추천") || lowerMessage.contains("여행지")) {
            return "여행지 추천을 원하시는군요! 어떤 스타일의 여행을 선호하시나요? 예를 들어:\n" +
                   "- 자연과 힐링을 원하신다면: 뉴질랜드, 스위스, 노르웨이\n" +
                   "- 문화와 역사를 즐기고 싶다면: 이탈리아, 그리스, 일본\n" +
                   "- 도시 탐험을 원하신다면: 파리, 런던, 뉴욕\n" +
                   "구체적인 선호사항을 알려주시면 더 자세한 추천을 해드릴게요!";
        } else if (lowerMessage.contains("비자") || lowerMessage.contains("visa")) {
            return "비자 정보가 필요하시군요! 각 국가마다 비자 정책이 다릅니다.\n" +
                   "- 단기 관광: 대부분의 유럽 국가는 90일 무비자\n" +
                   "- 장기 체류: 워킹홀리데이 비자 또는 장기 비자 필요\n" +
                   "구체적인 국가를 말씀해주시면 더 자세한 정보를 드릴게요!";
        } else if (lowerMessage.contains("예산") || lowerMessage.contains("비용")) {
            return "여행 예산에 대해 궁금하시군요!\n" +
                   "일반적인 하루 예산 (1인 기준):\n" +
                   "- 동남아시아: 3~5만원\n" +
                   "- 유럽: 10~15만원\n" +
                   "- 미국/캐나다: 15~20만원\n" +
                   "숙박, 식사, 관광 수준에 따라 달라질 수 있습니다.";
        } else if (lowerMessage.contains("준비물") || lowerMessage.contains("짐")) {
            return "여행 준비물 체크리스트:\n" +
                   "✓ 여권, 비자\n" +
                   "✓ 항공권, 숙소 예약 확인서\n" +
                   "✓ 여행자 보험\n" +
                   "✓ 신용카드, 현금\n" +
                   "✓ 충전기, 어댑터\n" +
                   "✓ 상비약, 세면도구\n" +
                   "✓ 계절에 맞는 옷\n" +
                   "목적지에 따라 추가 준비물이 필요할 수 있습니다!";
        } else {
            return "WorldTripClub 여행 도우미입니다. 다음과 같은 질문을 해보세요:\n" +
                   "- 여행지 추천해줘\n" +
                   "- 비자 정보 알려줘\n" +
                   "- 여행 예산이 궁금해\n" +
                   "- 여행 준비물 알려줘";
        }
    }
}
