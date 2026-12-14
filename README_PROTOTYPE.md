# 꽁돈버킷 (KKongDon Bucket) - 프로토타입

개인 맞춤형 절세 및 금융상품 추천 서비스

## 📋 개요

꽁돈버킷은 사용자의 개인 정보와 금융 목표를 바탕으로 최적의 복지 혜택과 금융상품을 추천하는 웹 애플리케이션입니다.

### 주요 기능

- 🎯 개인화된 금융상품 추천
- 💰 복지 혜택 검색 및 추천  
- 🤖 AI 기반 상담 챗봇
- 📊 금융 목표별 상품 비교
- 📈 절세 방법 및 혜택 안내

## 🛠 기술 스택

### Frontend
- React.js
- Tailwind CSS
- Axios

### Backend  
- Node.js
- Express.js
- Google Generative AI (Gemini)

### 데이터
- CSV 기반 복지 데이터 (5,178개 항목)
- JSON 기반 금융상품 데이터
- 메모리 기반 데이터 저장

## 🚀 설치 및 실행

### 1. 저장소 클론
```bash
git clone <repository-url>
cd kkongdon-bucket
```

### 2. 의존성 설치

**서버 의존성 설치:**
```bash
cd server
npm install
```

**클라이언트 의존성 설치:**
```bash
cd ../client  
npm install
```

### 3. 환경 변수 설정

`server/.env` 파일을 생성하고 다음과 같이 설정:

```bash
# Gemini AI API Key (필수)
# https://makersuite.google.com/app/apikey 에서 발급
GEMINI_API_KEY=your_gemini_api_key_here

# 서버 설정
NODE_ENV=development
PORT=5000

# CORS 설정
FRONTEND_URL=http://localhost:3000
```

**⚠️ 중요: Gemini API 키 발급 방법**
1. [Google AI Studio](https://makersuite.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Create API Key" 버튼 클릭
4. 생성된 API 키를 `.env` 파일에 입력

### 4. 애플리케이션 실행

**서버 실행:**
```bash
cd server
npm start
```

**클라이언트 실행 (새 터미널):**
```bash
cd client
npm start
```

### 5. 접속

- **클라이언트**: http://localhost:3000
- **서버 API**: http://localhost:5000
- **헬스체크**: http://localhost:5000/health

## 📁 프로젝트 구조

```
kkongdon-bucket/
├── client/                 # React 프론트엔드
│   ├── src/
│   │   ├── App.js         # 메인 애플리케이션
│   │   ├── services/
│   │   │   └── api.js     # API 통신
│   │   └── index.js
│   └── public/
├── server/                 # Node.js 백엔드
│   ├── index.js           # 서버 진입점
│   ├── routes/            # API 라우트
│   │   ├── welfare.js     # 복지 정보 API
│   │   └── recommendation.js  # 추천 API
│   ├── services/          # 비즈니스 로직
│   │   ├── welfareDataService.js
│   │   ├── geminiService.js
│   │   └── ragService.js
│   └── data/              # 데이터 파일
│       └── processed_welfare_data.json
└── README.md
```

## 🔧 주요 API 엔드포인트

### 복지 정보
- `GET /api/welfare/search` - 복지 혜택 검색
- `GET /api/welfare/categories` - 복지 카테고리 목록

### 금융상품 추천
- `POST /api/recommendation/personal` - 개인화 추천
- `GET /api/recommendation/products` - 상품 목록

### 시스템
- `GET /health` - 서버 상태 확인
- `GET /` - API 정보

## 🎯 주요 기능 설명

### 1. 복지 혜택 검색
- 5,178개의 정부 및 지자체 복지 정책 검색
- 키워드, 카테고리별 필터링
- 대상자, 신청기간, 지원내용 상세 정보 제공

### 2. 개인화 금융상품 추천
- 나이, 소득, 금융 목표 기반 맞춤 추천
- KB은행 금융상품 데이터베이스 활용
- AI 기반 상세 설명 및 비교 분석

### 3. AI 상담 챗봇
- Google Gemini AI 활용
- 자연어 처리 기반 질의응답
- 복지 및 금융 전문 지식 제공

## 🔒 보안 및 개인정보

- API 키는 환경변수로 관리
- 개인정보는 세션 단위로만 사용 (저장하지 않음)
- CORS 정책 적용으로 안전한 API 접근

## 📊 데이터 소스

- **복지 데이터**: 공공데이터포털, 각 지자체 공식 데이터
- **금융상품**: KB은행 공식 상품 정보
- **AI 모델**: Google Gemini Pro

## 🚦 개발 모드 vs 프로덕션 모드

### 개발 모드
- 디버그 로그 출력
- 에러 메시지 상세 표시
- Hot reload 지원

### 프로덕션 모드
- 최적화된 빌드
- 에러 로그 최소화
- Vercel 배포 지원

## 🔧 문제 해결

### API 키 관련 오류
```bash
🔑 Gemini API: 환경변수 필요
```
→ `.env` 파일에 `GEMINI_API_KEY` 설정 확인

### 포트 충돌
```bash
포트 5000이 이미 사용 중입니다.
```
→ `.env`에서 `PORT=8000` 등으로 변경

### 복지 데이터 로딩 실패
```bash
복지 데이터 로딩 실패
```
→ `server/data/processed_welfare_data.json` 파일 존재 확인

## 📝 라이센스

이 프로젝트는 프로토타입 용도로 제작되었습니다.

## 👥 개발팀

- AI 기반 금융 추천 시스템 개발
- 복지 데이터 통합 및 검색 엔진 구현
- 사용자 친화적 UI/UX 설계

---

**⚠️ 프로토타입 주의사항**
- 실제 금융 거래나 계약 전 반드시 해당 기관에 직접 확인
- API 키는 개발/테스트 용도로만 사용
- 개인정보는 로컬에서만 처리되며 서버에 저장되지 않음
