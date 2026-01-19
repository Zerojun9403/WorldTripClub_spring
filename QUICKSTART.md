# 🚀 빠른 시작 가이드

## 1단계: 사전 준비

### Java 설치 (JDK 17 이상)
- Windows: https://adoptium.net/ 에서 다운로드
- macOS: `brew install openjdk@17`
- Linux: `sudo apt install openjdk-17-jdk`

### Maven 설치
- Windows: https://maven.apache.org/download.cgi 에서 다운로드
- macOS: `brew install maven`
- Linux: `sudo apt install maven`

## 2단계: 프로젝트 실행

### Windows
```cmd
run.bat
```

### macOS/Linux
```bash
./run.sh
```

또는 직접 실행:
```bash
mvn spring-boot:run
```

## 3단계: 브라우저 접속

```
http://localhost:8080
```

## 주요 기능

### 📝 게시판
1. 메인 페이지에서 "게시판" 클릭
2. "글쓰기" 버튼으로 새 게시글 작성
3. 카테고리 필터로 원하는 글 찾기

### 🤖 AI 챗봇
1. 우측 하단 챗봇 버튼 (💬) 클릭
2. 여행 관련 질문 입력
   - "여행지 추천해줘"
   - "비자 정보 알려줘"
   - "여행 예산 궁금해"
   - "여행 준비물 알려줘"

### 💱 환율 계산
1. 메인 페이지의 "환율정보" 섹션으로 스크롤
2. 출발/도착 통화 선택
3. 금액 입력 후 "환율 계산" 버튼

### 🌍 국가 정보
1. 상단 메뉴에서 "국가정보" 클릭
2. 세계 지도에서 관심 국가 선택

## 데이터베이스 접속 (개발자용)

H2 콘솔: http://localhost:8080/h2-console

- JDBC URL: `jdbc:h2:mem:worldtripclub`
- Username: `sa`
- Password: (비어있음)

## 문제 해결

### 포트 이미 사용 중
`application.properties`에서 포트 변경:
```properties
server.port=8081
```

### 빌드 실패
```bash
mvn clean install
```

### 캐시 문제
브라우저에서 Ctrl+F5 (강력 새로고침)

## 개발 모드

코드 수정 후 자동 재시작 (DevTools):
```bash
mvn spring-boot:run
```

파일 저장 시 자동으로 서버가 재시작됩니다.

## 추가 설정

### OpenAI 챗봇 (선택)
`application.properties`에 API 키 추가:
```properties
openai.api.key=your_api_key_here
```

### MySQL 연결 (운영 환경)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/worldtripclub
spring.datasource.username=root
spring.datasource.password=password
```

## 지원

문제가 발생하면 README.md의 "트러블슈팅" 섹션을 참고하세요.

---

즐거운 여행 되세요! 🌍✈️
