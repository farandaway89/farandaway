# 🍦 Baskin Robbins 31 Kiosk System

React 18과 Node.js 기반의 배스킨라빈스 키오스크 웹 애플리케이션입니다.

## 📋 프로젝트 개요

실제 매장 메뉴와 가격을 정확히 재현한 배스킨라빈스 키오스크 시스템으로, 브랜드 핑크 UI와 터치 최적화 인터페이스로 실제 키오스크 경험을 제공합니다.

### 프로젝트 정보
- **개발 기간**: 10일 (2025.05.29 - 2025.06.07)
- **팀 구성**: 5인
- **완성도**: 100%

## ✨ 핵심 기능

### 메뉴 시스템
- 🍨 **31종 아이스크림** - 5가지 사이즈 옵션 (싱글/더블/파인트/쿼터/하프갤런)
- 🎂 **8종 케이크** - 다양한 케이크 메뉴
- 🥤 **6종 음료** - 쉐이크 및 음료
- 🍫 **12종 토핑** - 아이스크림 커스터마이징

### 주문 프로세스
- ✅ **3단계 주문 플로우**: 메뉴 선택 → 장바구니 → 결제 완료
- 🛒 **실시간 장바구니 관리**: 수량 조절, 삭제, 금액 자동 계산
- 💳 **다양한 결제 방법**: 카드/현금/모바일 결제
- 📱 **주문 번호 발급**: 픽업 번호 시스템

### UI/UX 특징
- 🎨 **브랜드 핑크 컬러**: #FF1493, #FF69B4
- 👆 **터치 최적화**: 44px 이상 버튼 크기
- 📱 **반응형 디자인**: 모바일/태블릿/데스크톱 지원
- 🔍 **검색 및 필터링**: 카테고리별 필터링, 실시간 검색
- 🎭 **애니메이션**: 부드러운 트랜지션 및 피드백

## 🛠 기술 스택

### Frontend
- **React 18** - 최신 React 프레임워크
- **React Router v6** - SPA 라우팅
- **Context API** - 전역 상태 관리
- **Hooks** - useState, useEffect, useContext
- **CSS3** - Grid, Flexbox, Animations
- **Axios** - HTTP 클라이언트

### Backend
- **Node.js** - JavaScript 런타임
- **Express.js** - REST API 서버
- **CORS** - Cross-Origin 설정
- **Body-Parser** - 요청 파싱
- **JSON Database** - 메뉴 데이터베이스

## 📁 프로젝트 구조

```
farandaway/
├── frontend/                    # React 프론트엔드
│   ├── public/
│   │   └── index.html          # HTML 템플릿
│   ├── src/
│   │   ├── components/         # React 컴포넌트
│   │   │   ├── Header.js       # 헤더 및 주문 단계
│   │   │   ├── Header.css
│   │   │   ├── Menu.js         # 메뉴 리스트 및 필터링
│   │   │   ├── Menu.css
│   │   │   ├── MenuItem.js     # 개별 메뉴 아이템
│   │   │   ├── MenuItem.css
│   │   │   ├── Cart.js         # 장바구니
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.js     # 결제
│   │   │   ├── Checkout.css
│   │   │   ├── OrderComplete.js # 주문 완료
│   │   │   └── OrderComplete.css
│   │   ├── context/
│   │   │   └── CartContext.js  # 장바구니 Context API
│   │   ├── App.js              # 메인 App 컴포넌트
│   │   ├── App.css
│   │   ├── index.js            # React 진입점
│   │   └── index.css           # 글로벌 스타일
│   └── package.json
│
├── backend/                     # Node.js 백엔드
│   ├── data/
│   │   └── menu.json           # 메뉴 데이터베이스 (57 items)
│   ├── server.js               # Express 서버
│   └── package.json
│
└── README.md                    # 프로젝트 문서
```

## 🚀 설치 및 실행

### 사전 요구사항
- Node.js 14.x 이상
- npm 6.x 이상

### 1. 저장소 클론
```bash
git clone <repository-url>
cd farandaway
```

### 2. 백엔드 설정
```bash
cd backend
npm install
npm start
```
서버가 http://localhost:5000 에서 실행됩니다.

### 3. 프론트엔드 설정
새 터미널 창에서:
```bash
cd frontend
npm install
npm start
```
앱이 http://localhost:3000 에서 실행됩니다.

## 📡 API 엔드포인트

### 메뉴 조회
- `GET /api/menu` - 전체 메뉴 조회
- `GET /api/menu/:category` - 카테고리별 메뉴 조회 (iceCreams, cakes, drinks, toppings)
- `GET /api/search?q=검색어` - 메뉴 검색

### 주문 관리
- `POST /api/orders` - 주문 생성
  ```json
  {
    "items": [...],
    "totalAmount": 50000,
    "customerInfo": {
      "paymentMethod": "card"
    }
  }
  ```
- `GET /api/orders/:orderId` - 주문 조회

### 헬스 체크
- `GET /api/health` - 서버 상태 확인

## 🎯 주요 기능 구현

### 1. React Hooks 기반 상태 관리
```javascript
// CartContext.js - Context API를 통한 전역 상태 관리
- useState: 장바구니 상태 관리
- useEffect: 부수 효과 처리
- useContext: 전역 상태 접근
```

### 2. 컴포넌트 재사용성
```javascript
// MenuItem 컴포넌트 - 모든 메뉴 타입 지원
- 아이스크림: 사이즈 선택기
- 케이크/음료/토핑: 직접 추가
```

### 3. Virtual DOM 최적화
- React의 효율적인 렌더링
- 조건부 렌더링으로 성능 최적화
- 이벤트 위임 패턴

### 4. REST API 설계
```javascript
// Express.js 미들웨어 체인
- CORS 설정
- Body Parser
- Error Handling
- Request Logging
```

### 5. 반응형 디자인
```css
/* CSS Grid & Flexbox */
- Grid: 메뉴 레이아웃
- Flexbox: 컴포넌트 내부 배치
- Media Queries: 모바일 최적화
```

## 🎨 디자인 시스템

### 컬러 팔레트
```css
--primary-pink: #FF1493;      /* 메인 핑크 */
--secondary-pink: #FF69B4;    /* 서브 핑크 */
--background-light: #FFF0F7;  /* 연한 핑크 배경 */
--background-lighter: #FFE5F0; /* 더 연한 핑크 */
```

### 타이포그래피
- 기본 폰트: System Font Stack
- 제목: 24px - 32px (Bold)
- 본문: 14px - 18px (Regular)
- 버튼: 16px - 20px (Bold)

### 터치 타겟
- 최소 크기: 44px × 44px (iOS 가이드라인)
- 버튼 패딩: 12px - 20px
- 간격: 12px - 20px

## 📊 데이터 구조

### 메뉴 아이템
```json
{
  "id": "ic001",
  "name": "Very Berry Strawberry",
  "category": "iceCream",
  "description": "달콤한 딸기 아이스크림",
  "image": "🍓",
  "prices": {
    "single": 3500,
    "double": 5500,
    "pint": 8900,
    "quarter": 16900,
    "halfGallon": 32900
  }
}
```

### 장바구니 아이템
```json
{
  "id": "ic001",
  "name": "Very Berry Strawberry",
  "category": "iceCream",
  "image": "🍓",
  "price": 3500,
  "selectedSize": "single",
  "quantity": 2
}
```

## 🔧 개발 스크립트

### Frontend
```bash
npm start       # 개발 서버 시작
npm run build   # 프로덕션 빌드
npm test        # 테스트 실행
```

### Backend
```bash
npm start       # 서버 시작
npm run dev     # 개발 모드 (nodemon)
```

## 📈 성과

- ✅ **57개 메뉴 아이템** (31 아이스크림 + 8 케이크 + 6 음료 + 12 토핑)
- ✅ **10일 개발 기간** 내 100% 완성
- ✅ **3단계 주문 플로우** 완벽 구현
- ✅ **터치 최적화** UI/UX
- ✅ **실시간 장바구니** 관리
- ✅ **반응형 디자인** 지원

## 🔮 향후 개선 사항

- [ ] 데이터베이스 연동 (MongoDB, PostgreSQL)
- [ ] 관리자 페이지 (메뉴 관리, 주문 관리)
- [ ] 실제 결제 시스템 연동
- [ ] 영수증 출력 기능
- [ ] 다국어 지원 (i18n)
- [ ] 주문 이력 조회
- [ ] 쿠폰/할인 시스템
- [ ] PWA (Progressive Web App) 변환

## 📝 라이선스

MIT License

## 👥 팀 정보

- **팀 구성**: 5인
- **역할**: 팀장
- **개발 기간**: 10일

## 📞 문의

프로젝트에 대한 문의사항이나 버그 리포트는 이슈 탭을 이용해주세요.

---

**🍦 베스킨라빈스를 이용해주셔서 감사합니다! 🍦**
