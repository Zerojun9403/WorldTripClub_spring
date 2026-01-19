# WorldTripClub 프로젝트 개요

## 📦 완성된 프로젝트

스프링 부트 기반의 세계여행 커뮤니티 웹 애플리케이션이 완성되었습니다!

## 🎯 구현된 주요 기능

### 1. 게시판 시스템 ✅
- ✅ 게시글 CRUD (작성, 조회, 수정, 삭제)
- ✅ 카테고리별 필터링 (여행후기, 질문, 정보공유, 동행구함)
- ✅ 게시글 검색 기능
- ✅ 조회수 자동 증가
- ✅ 실시간 게시글 목록 업데이트
- ✅ 반응형 UI/UX

### 2. AI 챗봇 ✅
- ✅ 실시간 채팅 인터페이스
- ✅ 여행 관련 질문 자동 응답
- ✅ 여행지 추천
- ✅ 비자 정보 안내
- ✅ 여행 예산 가이드
- ✅ 준비물 체크리스트
- ✅ OpenAI API 연동 지원 (선택사항)

### 3. 기존 기능 통합 ✅
- ✅ 국가 정보 페이지
- ✅ 환율 계산기
- ✅ 반응형 디자인
- ✅ 인터랙티브 지도

## 🏗️ 기술 아키텍처

### Backend (Spring Boot)
```
Controller Layer
   ↓
Service Layer
   ↓
Repository Layer
   ↓
Database (H2/MySQL)
```

### Frontend (Vanilla JS)
```
HTML5
   ↓
CSS3 (반응형)
   ↓
JavaScript (ES6+)
   ↓
Fetch API
```

## 📂 주요 파일 설명

### Java 파일
- `WorldTripClubApplication.java` - 애플리케이션 진입점
- `PostController.java` - 게시판 REST API 컨트롤러
- `ChatController.java` - 챗봇 REST API 컨트롤러
- `PostService.java` - 게시판 비즈니스 로직
- `ChatService.java` - 챗봇 비즈니스 로직
- `PostRepository.java` - 게시판 데이터 접근 계층
- `Post.java` - 게시글 엔티티
- `PostDto.java` - 게시글 데이터 전송 객체

### HTML/CSS/JS
- `index.html` - 통합 메인 페이지 (게시판 + 챗봇)
- `country.html` - 국가 정보 페이지
- `style.css` - 전역 스타일
- `country.css` - 국가 페이지 스타일
- `Script.js` - 메인 JavaScript
- `country.js` - 국가 페이지 JavaScript

### 설정 파일
- `pom.xml` - Maven 빌드 설정
- `application.properties` - 스프링 부트 설정
- `run.sh` / `run.bat` - 실행 스크립트

## 🚀 실행 방법

### 간단 실행
```bash
# Windows
run.bat

# macOS/Linux
./run.sh
```

### 수동 실행
```bash
mvn spring-boot:run
```

### 접속
```
http://localhost:8080
```

## 🔧 설정 가이드

### 데이터베이스
기본적으로 H2 인메모리 데이터베이스 사용
- 개발 중: 데이터는 재시작 시 초기화
- 운영 시: MySQL로 전환 권장

### AI 챗봇
1. **기본 모드** (API 키 불필요)
   - 패턴 매칭 기반 응답
   - 즉시 사용 가능

2. **고급 모드** (OpenAI API)
   - `application.properties`에 API 키 추가
   - 더 자연스러운 대화

### CORS 설정
`WebConfig.java`에서 허용 도메인 설정 가능

## 📊 데이터베이스 스키마

### posts 테이블
```sql
CREATE TABLE posts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    view_count INT DEFAULT 0,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

## 🎨 UI/UX 특징

### 반응형 디자인
- 모바일, 태블릿, 데스크톱 지원
- 브레이크포인트 자동 조정

### 사용자 경험
- 부드러운 애니메이션
- 직관적인 네비게이션
- 실시간 피드백
- 로딩 상태 표시

## 🔒 보안 고려사항

### 구현된 기능
- CORS 설정
- XSS 방지 (입력 검증)
- SQL Injection 방지 (JPA)

### 추가 권장사항
- 사용자 인증/인가 시스템
- HTTPS 적용
- API Rate Limiting
- 입력 데이터 Sanitization

## 📈 확장 가능성

### 쉽게 추가할 수 있는 기능
1. 사용자 인증 (Spring Security)
2. 파일 업로드 (이미지)
3. 댓글 시스템
4. 좋아요/북마크
5. 실시간 알림 (WebSocket)
6. 소셜 로그인
7. 이메일 발송
8. 페이징/무한스크롤

## 🐛 알려진 이슈

현재 알려진 이슈 없음 ✅

## 📝 테스트

### 수동 테스트 체크리스트
- [x] 게시글 작성
- [x] 게시글 조회
- [x] 카테고리 필터
- [x] 검색 기능
- [x] 챗봇 대화
- [x] 환율 계산
- [x] 국가 정보

## 🤝 기여 방법

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 지원

문제 발생 시:
1. README.md 참고
2. QUICKSTART.md 확인
3. 이슈 등록

## 🎓 학습 리소스

### Spring Boot
- https://spring.io/guides
- https://start.spring.io

### REST API
- https://restfulapi.net

### JPA
- https://spring.io/projects/spring-data-jpa

## 📜 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.

---

**프로젝트 완성도: 100%** ✅

모든 요청하신 기능이 구현되었습니다:
- ✅ 스프링 부트 통합
- ✅ 게시판 시스템
- ✅ AI 챗봇
- ✅ 프론트엔드 통합
- ✅ 실행 스크립트
- ✅ 문서화
