# 2026 사순절 묵상 앱

내곡초원교회를 위한 사순절 묵상 웹 애플리케이션입니다.

## 빠른 시작

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

## 배포 방법

### GitHub Pages로 배포 (무료, 추천)

자동 배포가 설정되어 있습니다. 자세한 내용은 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)를 참조하세요.

**간단 요약:**
1. GitHub 저장소 생성
2. 코드 푸시
3. GitHub Secrets 설정 (Supabase 환경 변수)
4. GitHub Pages 활성화
5. 자동 배포 시작!

### Vercel로 배포 (대안)

1. https://vercel.com 에서 GitHub 계정으로 로그인
2. GitHub 저장소 선택
3. 환경 변수 설정:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. "Deploy" 클릭

## 기능

- 47일간의 사순절 묵상 (2월 18일 ~ 4월 5일)
- 주간별 테마와 배경 이미지
- 날짜 기반 잠금 기능
- 찬송가/복음송 링크
- 개인 묵상 노트 저장
- 반응형 디자인

## 기술 스택

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- Lucide React Icons
