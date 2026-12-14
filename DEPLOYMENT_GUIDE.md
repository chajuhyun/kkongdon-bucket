# 🚀 꽁돈버킷 배포 가이드

## Vercel 배포 (권장)

### 1. Vercel 계정 준비
- [Vercel](https://vercel.com) 가입
- GitHub 연동

### 2. 프로젝트 배포
```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 루트에서 배포
vercel

# 환경 변수 설정
vercel env add GEMINI_API_KEY
```

### 3. 환경 변수 설정 (Vercel Dashboard)
- `GEMINI_API_KEY`: Google AI API 키
- `NODE_ENV`: production

## Railway 배포

### 1. Railway 계정 준비
- [Railway](https://railway.app) 가입

### 2. 프로젝트 배포
```bash
# Railway CLI 설치
npm install -g @railway/cli

# 로그인
railway login

# 프로젝트 초기화
railway init

# 배포
railway up
```

## 로컬 프로덕션 테스트

### 1. 프로덕션 빌드
```bash
# 클라이언트 빌드
cd client
npm run build

# 서버 프로덕션 모드
cd ../server
NODE_ENV=production npm start
```

### 2. 환경 변수 설정
```bash
# server/.env
NODE_ENV=production
PORT=5000
GEMINI_API_KEY=your_api_key
FRONTEND_URL=https://your-domain.vercel.app
```

## 주의사항

1. **API 키 보안**
   - 절대 Git에 커밋하지 말 것
   - 환경변수로만 관리

2. **CORS 설정**
   - 프로덕션 도메인을 CORS에 추가
   - `server/index.js`의 corsOptions 확인

3. **데이터 파일**
   - `server/data/` 폴더의 JSON 파일이 배포에 포함되는지 확인

## 트러블슈팅

### Vercel 배포 실패
- `vercel.json` 설정 확인
- Node.js 버전 호환성 확인

### API 호출 실패
- CORS 설정 확인
- API 키 환경변수 설정 확인

### 데이터 로딩 실패
- JSON 파일 경로 확인
- 파일 크기 제한 확인 (Vercel: 25MB)
