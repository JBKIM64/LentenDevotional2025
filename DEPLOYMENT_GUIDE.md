# GitHub Pages 배포 가이드

이 가이드는 사순절 묵상 앱을 GitHub Pages로 배포하는 방법을 설명합니다.

## 1단계: GitHub 저장소 생성

1. https://github.com 접속
2. 로그인 후 우측 상단 "+" 버튼 클릭 → "New repository" 선택
3. 저장소 정보 입력:
   - Repository name: `lenten-devotional-2026` (원하는 이름)
   - Description: "2026 사순절 묵상 앱"
   - Public 선택 (무료 GitHub Pages는 Public 저장소만 지원)
4. "Create repository" 클릭

## 2단계: 로컬 프로젝트를 GitHub에 푸시

터미널에서 다음 명령어 실행:

```bash
# Git 초기화 (아직 안 되어 있다면)
git init

# 모든 파일 추가
git add .

# 첫 커밋 생성
git commit -m "Initial commit: 사순절 묵상 앱"

# GitHub 저장소 연결 (YOUR_USERNAME을 실제 GitHub 사용자명으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/lenten-devotional-2026.git

# main 브랜치로 푸시
git branch -M main
git push -u origin main
```

## 3단계: GitHub Secrets 설정

GitHub 저장소에서 환경 변수를 안전하게 설정:

1. GitHub 저장소 페이지로 이동
2. "Settings" 탭 클릭
3. 좌측 메뉴에서 "Secrets and variables" → "Actions" 클릭
4. "New repository secret" 버튼 클릭
5. 다음 두 개의 Secret 추가:

   **첫 번째 Secret:**
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://nylvruiqkbdfsflzqibp.supabase.co`

   **두 번째 Secret:**
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55bHZydWlxa2JkZnNmbHpxaWJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzODQ2MjksImV4cCI6MjA4Njk2MDYyOX0.Rzb5lBQWD4lQcwSKnSkEIXFkoNkRomW3NvitN2Q9sPc`

## 4단계: GitHub Pages 활성화

1. 저장소 "Settings" 탭 클릭
2. 좌측 메뉴에서 "Pages" 클릭
3. Source 섹션에서:
   - Source: "GitHub Actions" 선택
4. 설정 완료!

## 5단계: 배포 확인

1. "Actions" 탭으로 이동
2. "Deploy to GitHub Pages" 워크플로우가 자동 실행됨
3. 워크플로우가 성공하면 (초록색 체크 표시)
4. "Settings" → "Pages"에서 배포된 URL 확인
   - 형식: `https://YOUR_USERNAME.github.io/lenten-devotional-2026/`

## 자동 배포

이제부터 `main` 브랜치에 푸시할 때마다 자동으로 배포됩니다:

```bash
git add .
git commit -m "업데이트 설명"
git push
```

## 문제 해결

### 배포가 실패하는 경우

1. "Actions" 탭에서 실패한 워크플로우 클릭
2. 에러 메시지 확인
3. 주로 발생하는 문제:
   - Secrets가 올바르게 설정되지 않음
   - GitHub Pages가 활성화되지 않음
   - 저장소가 Private으로 설정됨 (Public으로 변경 필요)

### 페이지가 표시되지 않는 경우

1. 브라우저 캐시 삭제 후 재시도
2. URL이 정확한지 확인
3. GitHub Pages 설정에서 URL 다시 확인

## Vercel 배포 (대안)

GitHub Pages 대신 Vercel을 사용하려면:

1. https://vercel.com 접속
2. GitHub 계정으로 로그인
3. "Import Project" 클릭
4. GitHub 저장소 선택
5. 환경 변수 추가:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. "Deploy" 클릭

Vercel의 장점:
- 더 빠른 배포
- 자동 HTTPS
- 더 나은 성능
- Preview 배포 지원

## 도메인 연결 (선택사항)

자체 도메인을 사용하려면:

1. 도메인 구매 (예: naegokchowon.com)
2. GitHub Pages 설정에서 "Custom domain" 입력
3. DNS 설정에서 CNAME 레코드 추가

자세한 내용: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
