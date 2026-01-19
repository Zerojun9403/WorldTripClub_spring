# WorldTripClub - 세계여행 커뮤니티 플랫폼

스프링 부트 기반의 세계여행 정보 및 커뮤니티 웹 애플리케이션입니다.

## 주요 기능

### 1. 🌍 국가 정보
- 전 세계 200개 이상 국가의 여행 정보
- 비자, 날씨, 문화 정보 제공
- 인터랙티브 세계 지도

### 2. 💱 실시간 환율 정보
- 주요 통화 간 실시간 환율 계산
- 간편한 환율 변환 계산기

### 3. 📝 여행 커뮤니티 게시판
- 카테고리별 게시글 작성 (여행후기, 질문, 정보공유, 동행구함)
- 게시글 검색 기능
- 조회수 자동 카운트
- 실시간 게시글 목록 업데이트

### 4. 🤖 AI 여행 도우미 챗봇
- 여행 관련 질문 실시간 응답
- 여행지 추천
- 비자 정보 안내
- 여행 예산 가이드
- 여행 준비물 체크리스트

## 기술 스택

### Backend
- **Java 17**
- **Spring Boot 3.1.5**
  - Spring Data JPA
  - Spring Web
  - Spring WebFlux (WebClient)
- **H2 Database** (개발용)
- **MySQL** (운영용 지원)
- **Lombok**

### Frontend
- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Fetch API**

## 프로젝트 구조

```
world-trip-club/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/worldtripclub/
│   │   │       ├── WorldTripClubApplication.java
│   │   │       ├── controller/
│   │   │       │   ├── PostController.java
│   │   │       │   └── ChatController.java
│   │   │       ├── service/
│   │   │       │   ├── PostService.java
│   │   │       │   └── ChatService.java
│   │   │       ├── repository/
│   │   │       │   └── PostRepository.java
│   │   │       ├── entity/
│   │   │       │   └── Post.java
│   │   │       ├── dto/
│   │   │       │   ├── PostDto.java
│   │   │       │   └── ChatDto.java
│   │   │       └── config/
│   │   │           └── WebConfig.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── country.html
│   │           ├── css/
│   │           ├── js/
│   │           └── images/
│   └── test/
└── pom.xml
```

## 설치 및 실행 방법

### 사전 요구사항
- JDK 17 이상
- Maven 3.6 이상

### 1. 프로젝트 클론 또는 다운로드

### 2. 프로젝트 디렉토리로 이동
```bash
cd integrated-worldtripclub
```

### 3. Maven 빌드
```bash
mvn clean install
```

### 4. 애플리케이션 실행
```bash
mvn spring-boot:run
```

또는

```bash
java -jar target/world-trip-club-1.0.0.jar
```

### 5. 브라우저에서 접속
```
http://localhost:8080
```

## API 엔드포인트

### 게시판 API

#### 전체 게시글 조회
```
GET /api/posts
```

#### 게시글 상세 조회
```
GET /api/posts/{id}
```

#### 게시글 작성
```
POST /api/posts
Content-Type: application/json

{
  "title": "제목",
  "content": "내용",
  "author": "작성자",
  "category": "카테고리"
}
```

#### 게시글 수정
```
PUT /api/posts/{id}
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용",
  "category": "카테고리"
}
```

#### 게시글 삭제
```
DELETE /api/posts/{id}
```

#### 게시글 검색
```
GET /api/posts/search?keyword={검색어}
```

#### 카테고리별 게시글 조회
```
GET /api/posts/category/{카테고리}
```

### 챗봇 API

#### 메시지 전송
```
POST /api/chat
Content-Type: application/json

{
  "message": "여행지 추천해줘"
}
```

## 데이터베이스 설정

### H2 Database (기본 설정)
- 콘솔: http://localhost:8080/h2-console
- JDBC URL: jdbc:h2:mem:worldtripclub
- Username: sa
- Password: (비어있음)

### MySQL 사용 (운영 환경)
`application.properties` 파일 수정:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/worldtripclub
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

## AI 챗봇 설정 (선택사항)

OpenAI API를 사용하려면 `application.properties`에 API 키 추가:
```properties
openai.api.key=your_openai_api_key
```

API 키가 없으면 내장된 간단한 응답 시스템이 작동합니다.

## 주요 기능 사용법

### 게시판 사용
1. 메인 페이지 접속
2. "게시판" 메뉴 클릭
3. "글쓰기" 버튼으로 게시글 작성
4. 카테고리 필터로 원하는 게시글 찾기
5. 검색 기능으로 키워드 검색

### AI 챗봇 사용
1. 우측 하단 챗봇 버튼 클릭
2. 여행 관련 질문 입력
3. AI의 답변 확인

### 환율 계산
1. 메인 페이지의 환율 섹션 이동
2. 출발/도착 통화 선택
3. 금액 입력 후 계산

## 개발 환경 설정

### 프로파일 설정
- 개발: `spring.profiles.active=dev`
- 운영: `spring.profiles.active=prod`

### Hot Reload
Spring Boot DevTools가 포함되어 있어 자동 재시작 지원

## 트러블슈팅

### 포트 충돌
다른 포트 사용 시 `application.properties`에서 변경:
```properties
server.port=8081
```

### CORS 이슈
`WebConfig.java`에서 허용 도메인 수정

### 데이터베이스 연결 실패
H2 콘솔에서 연결 상태 확인

## 라이선스
이 프로젝트는 교육용으로 제작되었습니다.

## 기여
버그 리포트나 기능 제안은 이슈로 등록해주세요.

## 연락처
프로젝트 관련 문의: worldtripclub@example.com

---

**Happy Traveling! 🌍✈️**
