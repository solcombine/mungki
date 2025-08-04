# PopupBanner 컴포넌트 사용법

의료 웹사이트를 위한 모던하고 반응형 팝업 배너 컴포넌트입니다.

## 기본 사용법

```jsx
import PopupBanner from './components/ui/PopupBanner'

function App() {
  const handleButtonClick = () => {
    console.log('배너 버튼 클릭됨')
    // 페이지 이동이나 다른 액션 수행
  }

  return (
    <div>
      <PopupBanner
        title="🏥 건강검진 특별 할인"
        content="지금 예약하시면 종합검진 20% 할인!"
        buttonText="예약하기"
        onButtonClick={handleButtonClick}
        autoShow={true}
        showDelay={3000}
      />
    </div>
  )
}
```

## Props

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `isOpen` | boolean | false | 팝업 열림/닫힘 상태 (외부에서 제어할 때) |
| `onClose` | function | - | 팝업이 닫힐 때 호출되는 콜백 |
| `title` | string | "특별 혜택 안내" | 팝업 제목 |
| `content` | string | "지금 예약하시면..." | 팝업 내용 |
| `buttonText` | string | "자세히 보기" | 액션 버튼 텍스트 |
| `onButtonClick` | function | - | 액션 버튼 클릭 시 콜백 |
| `image` | string | "/assets/images/doctor-professional.jpg" | 배너 이미지 URL |
| `autoShow` | boolean | true | 자동으로 팝업 표시 여부 |
| `showDelay` | number | 3000 | 자동 표시 지연 시간 (ms) |
| `showOnce` | boolean | true | 한 번만 표시할지 여부 |

## 고급 사용법 (usePopupBanner 훅 사용)

```jsx
import { usePopupBanner } from '../hooks/usePopupBanner'
import PopupBanner from './PopupBanner'

function MyComponent() {
  const {
    isOpen,
    config,
    showHealthCheckBanner,
    showAppointmentBanner,
    hideBanner
  } = usePopupBanner()

  return (
    <div>
      <button onClick={showHealthCheckBanner}>
        건강검진 배너 보기
      </button>
      
      <PopupBanner
        isOpen={isOpen}
        onClose={hideBanner}
        {...config}
      />
    </div>
  )
}
```

## 미리 정의된 배너 타입

### 1. 건강검진 배너
```jsx
showHealthCheckBanner()
```

### 2. 예약 시스템 배너
```jsx
showAppointmentBanner()
```

### 3. 응급실 안내 배너
```jsx
showEmergencyBanner()
```

### 4. 코로나 검사 배너
```jsx
showCoronaTestBanner()
```

## 커스텀 배너

```jsx
const { showBanner } = usePopupBanner()

const showCustomBanner = () => {
  showBanner({
    title: "🎉 새로운 서비스 오픈",
    content: "더 나은 의료 서비스를 위해 새로운 시설을 오픈했습니다.",
    buttonText: "둘러보기",
    image: "/assets/images/your-image.jpg",
    onButtonClick: () => {
      window.location.href = '/new-service'
    }
  })
}
```

## 스타일링

컴포넌트는 Tailwind CSS를 사용하여 스타일링되어 있습니다. 필요에 따라 클래스명을 수정하여 디자인을 변경할 수 있습니다.

### 주요 스타일 특징
- 반응형 디자인 (모바일/데스크톱 최적화)
- 부드러운 애니메이션 (Framer Motion)
- 접근성 고려 (키보드 ESC로 닫기)
- 그라데이션과 그림자 효과
- 의료 테마에 맞는 색상 (Teal 계열)

## 브라우저 지원

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 의존성

- React 16.8+
- Framer Motion
- Tailwind CSS 