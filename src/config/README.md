# 패럴랙스 효과 설정 가이드

## 📁 파일 구조
```
src/config/
├── parallaxConfig.js    # 패럴랙스 설정 중앙 관리
└── README.md           # 사용법 가이드
```

## 🎛️ 설정 방법

### 1. 기본 설정 (`parallaxConfig.js`)

```javascript
export const parallaxConfig = {
  propertiesCards: {
    enabled: true,           // 효과 활성화/비활성화
    speed: 0.4,             // 움직임 속도 (0.1 ~ 2.0)
    direction: 'reverse',    // 'normal' | 'reverse'
    offset: ["start end", "end start"],
    easing: 'easeInOut'
  }
}
```

### 2. 컴포넌트에서 사용

```jsx
import { ConfigurableParallaxCard } from '../ParallaxCard'

// 설정 이름으로 사용
<ConfigurableParallaxCard sectionName="propertiesCards">
  {children}
</ConfigurableParallaxCard>

// 커스텀 설정으로 사용
<ConfigurableParallaxCard customConfig={{
  enabled: true,
  speed: 0.6,
  direction: 'normal'
}}>
  {children}
</ConfigurableParallaxCard>
```

## ⚙️ 설정 옵션

### 기본 옵션
- **enabled**: `boolean` - 효과 활성화 여부
- **speed**: `number` - 움직임 속도 (0.1 ~ 2.0 권장)
- **direction**: `string` - 움직임 방향
  - `'normal'`: 스크롤과 같은 방향
  - `'reverse'`: 스크롤과 반대 방향
- **offset**: `array` - 효과 시작/종료 지점
- **easing**: `string` - 애니메이션 이징

### 방향별 효과
- **normal**: 스크롤 ↓ → 요소 ↓
- **reverse**: 스크롤 ↓ → 요소 ↑
- **slow**: 느린 움직임
- **fast**: 빠른 움직임

## 🎯 섹션별 설정

### PropertiesPreviewSection 카드
```javascript
propertiesCards: {
  enabled: true,
  speed: 0.4,        // 적당한 속도
  direction: 'reverse' // 역방향 효과
}
```

### Hero 배경
```javascript
heroBackground: {
  enabled: true,
  speed: 0.2,        // 느린 배경 움직임
  direction: 'normal'
}
```

## 🚀 빠른 수정 방법

### 속도 조절
```javascript
// 더 빠르게
speed: 0.6

// 더 느리게  
speed: 0.2

// 효과 끄기
enabled: false
```

### 방향 변경
```javascript
// 일반 방향
direction: 'normal'

// 역방향
direction: 'reverse'
```

### 전체 효과 끄기
```javascript
global: {
  enabled: false  // 모든 패럴랙스 효과 비활성화
}
```

## 💡 팁

1. **성능**: `speed` 값이 클수록 더 많은 계산이 필요합니다
2. **접근성**: `reducedMotion: true`로 설정하면 모션 감소 옵션 지원
3. **테스트**: 다양한 디바이스에서 테스트해보세요
4. **일관성**: 비슷한 요소들은 같은 설정을 사용하세요

## 🔧 문제 해결

### 효과가 보이지 않을 때
1. `global.enabled: true` 확인
2. 해당 섹션의 `enabled: true` 확인
3. `speed` 값이 너무 작지 않은지 확인

### 성능 문제
1. `speed` 값을 낮춰보세요
2. 불필요한 섹션은 `enabled: false`로 설정
3. `reducedMotion: true` 활용 