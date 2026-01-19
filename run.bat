@echo off
chcp 65001 >nul
echo =========================================
echo   WorldTripClub 시작
echo =========================================
echo.

REM Maven 확인
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Maven이 설치되어 있지 않습니다.
    echo Maven을 먼저 설치해주세요: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)

REM Java 확인
where java >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Java가 설치되어 있지 않습니다.
    echo JDK 17 이상을 설치해주세요.
    pause
    exit /b 1
)

echo ✅ 환경 확인 완료
echo.

REM 이전 빌드 정리
echo 🧹 이전 빌드 정리 중...
call mvn clean >nul 2>nul

REM 프로젝트 빌드
echo 🔨 프로젝트 빌드 중...
call mvn install -DskipTests

if %ERRORLEVEL% EQU 0 (
    echo ✅ 빌드 완료
    echo.
    echo 🚀 애플리케이션 시작 중...
    echo.
    echo =========================================
    echo   접속 정보
    echo =========================================
    echo   웹사이트: http://localhost:8080
    echo   H2 콘솔: http://localhost:8080/h2-console
    echo =========================================
    echo.
    echo ⚠️  종료하려면 Ctrl+C를 누르세요
    echo.
    
    REM Spring Boot 애플리케이션 실행
    call mvn spring-boot:run
) else (
    echo ❌ 빌드 실패
    pause
    exit /b 1
)
