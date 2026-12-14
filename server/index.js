require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// 라우트 import
const welfareRoutes = require('./routes/welfare');
const recommendationRoutes = require('./routes/recommendation');

// 서비스 import 
const welfareDataService = require('./services/welfareDataService');

const app = express();
const PORT = process.env.PORT || 8000;

// CORS 설정
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'https://kkongdon-bucket.vercel.app',
    'https://*.vercel.app',
    process.env.FRONTEND_URL
  ].filter(Boolean),
  credentials: true,
  optionsSuccessStatus: 200
};

// 미들웨어
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    features: {
      chatbot: process.env.GEMINI_API_KEY ? 'enabled' : 'fallback',
      database: 'memory',
      cors: 'enabled'
    },
    endpoints: ['/api/welfare', '/api/chatbot', '/api/bucket', '/api/finance', '/api/recommendation']
  });
});

// API 라우트
app.use('/api/welfare', welfareRoutes);
app.use('/api/recommendation', recommendationRoutes);

// 루트 엔드포인트
app.get('/', (req, res) => {
  res.json({ 
    message: '꽁돈버킷 API 서버가 실행 중입니다!',
    version: '1.0.0',
    endpoints: {
      welfare: '/api/welfare',
      chatbot: '/api/chatbot',
      bucket: '/api/bucket',
      finance: '/api/finance',
      recommendation: '/api/recommendation'
    }
  });
});

// 404 처리
app.use('*', (req, res) => {
  res.status(404).json({ error: 'API 엔드포인트를 찾을 수 없습니다.' });
});

// 에러 핸들링
app.use((error, req, res, next) => {
  console.error('서버 오류:', error);
  res.status(500).json({ 
    error: '내부 서버 오류가 발생했습니다.',
    message: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// 서버 시작
const server = app.listen(PORT, () => {
  console.log(`🚀 서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`📍 환경: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔑 Gemini API: ${process.env.GEMINI_API_KEY ? '설정됨' : '환경변수 필요'}`);
  
  // 복지 데이터 로딩 (백그라운드)
  setTimeout(async () => {
    try {
      console.log('복지 데이터 로딩 중...');
      await welfareDataService.loadWelfareData();
      const count = welfareDataService.getDataCount();
      console.log(`✅ 복지 데이터 로딩 완료: ${count}개 항목`);
    } catch (error) {
      console.error('복지 데이터 로딩 실패:', error.message);
    }
  }, 1000);
});

// 서버 에러 처리
server.on('error', (error) => {
  console.error('서버 에러:', error);
  if (error.code === 'EADDRINUSE') {
    console.error(`포트 ${PORT}이 이미 사용 중입니다.`);
  }
});

// Vercel 서버리스 함수용 export
module.exports = app;
