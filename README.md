# 🐵 Mungki - Creative Web Solutions

전문 웹 개발팀과 최신 기술로 최고의 웹 솔루션을 제공하는 Mungki의 공식 웹사이트입니다.

## ✨ 특징

- **현대적 디자인**: 깔끔하고 전문적인 웹 개발 회사 웹사이트
- **Tailwind CSS**: 빠른 UI 개발을 위한 유틸리티 우선 CSS 프레임워크
- **스크롤 애니메이션**: Framer Motion을 활용한 트렌디한 스크롤 기반 애니메이션
- **반응형**: 모바일 우선 반응형 디자인
- **고성능**: Vite로 구축된 초고속 개발 및 빌드 환경
- **JB금융그룹 스타일**: 부드러운 스크롤링과 프리미엄 UX

## 🎨 애니메이션 기능

- **스크롤 진행바**: 스크롤 중 시각적 진행 표시기
- **플로팅 요소**: 애니메이션 배경 요소들
- **페이지 전환**: 페이지 간 부드러운 전환 효과
- **패럴랙스 효과**: 스크롤 시 깊이감과 움직임
- **스태거 애니메이션**: 순차적 아이템 애니메이션
- **호버 효과**: 인터랙티브 마이크로 애니메이션

## 🚀 시작하기

### 필수 조건
- Node.js (v16 이상)
- npm 또는 yarn

### 설치

1. 저장소 클론
```bash
git clone https://github.com/mungki/mungki-website.git
cd mungki
```

2. 의존성 설치
```bash
npm install
```

3. 개발 서버 시작
```bash
npm run dev
```

4. 브라우저에서 [http://localhost:5173](http://localhost:5173) 열기

## 🛠️ 기술 스택

- **React 19** - UI 라이브러리
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링
- **Framer Motion** - 애니메이션
- **React Router** - 라우팅
- **Lenis** - 부드러운 스크롤링

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── animation/       # 애니메이션 컴포넌트
│   │   ├── AnimatedSection.jsx    # 애니메이션 래퍼
│   │   ├── FloatingElements.jsx   # 배경 애니메이션
│   │   ├── ParallaxCard.jsx       # 패럴랙스 효과
│   │   └── RevealWrapper.jsx      # 스크롤 애니메이션
│   ├── layout/          # 레이아웃 컴포넌트
│   │   ├── Header.jsx             # 네비게이션
│   │   └── Footer.jsx             # 푸터
│   ├── sections/        # 섹션 컴포넌트
│   │   ├── HeroSection.jsx        # 히어로 섹션
│   │   ├── FeaturedSection.jsx    # 특징 섹션
│   │   ├── PropertiesPreviewSection.jsx # 서비스 미리보기
│   │   ├── VideoSection.jsx       # 비디오 섹션
│   │   ├── BestDealSection.jsx    # 베스트 딜 섹션
│   │   └── FunFactsSection.jsx    # 통계 섹션
│   └── ui/              # UI 컴포넌트
│       ├── PageTransition.jsx     # 페이지 전환
│       ├── ScrollProgress.jsx     # 스크롤 진행바
│       └── SmoothScroll.jsx       # 부드러운 스크롤
├── pages/              # 페이지 컴포넌트
│   ├── Home.jsx        # 홈페이지
│   ├── Properties.jsx  # 서비스 페이지
│   ├── PropertyDetails.jsx # 서비스 상세
│   └── Contact.jsx     # 연락처
├── hooks/              # 커스텀 훅
├── config/             # 설정 파일
└── assets/             # 정적 자산
```

## 🎯 핵심 컴포넌트

### AnimatedSection
스크롤 트리거 애니메이션을 위한 래퍼 컴포넌트:
- `fadeInUp`, `fadeInLeft`, `fadeInRight`
- `scaleIn`, `staggerContainer`

### ParallaxCard
다양한 패럴랙스 효과를 제공하는 컴포넌트들

### SmoothScroll
Lenis를 활용한 JB금융그룹 스타일의 부드러운 스크롤링

## 📱 페이지 구성

- **Home**: 패럴랙스 효과와 특징 하이라이트가 있는 히어로 섹션
- **Services**: 필터 애니메이션이 있는 서비스 목록
- **Portfolio**: 인터랙티브 요소가 있는 상세 프로젝트 뷰
- **Contact**: 부드러운 애니메이션이 있는 연락처 폼

## 🎨 브랜딩

- **컬러**: 보라색 그라데이션 (#9333ea → #7c3aed)
- **로고**: 원숭이 모티브의 친근한 캐릭터
- **폰트**: Poppins (Google Fonts)
- **스타일**: 모던하고 전문적인 디자인

## 🚀 배포

프로덕션용 빌드:
```bash
npm run build
```

빌드된 파일들은 `dist` 디렉토리에 생성되며 배포 준비가 완료됩니다.

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

---

**Mungki** - 당신의 아이디어를 멋진 웹사이트로 만들어드립니다 🚀
