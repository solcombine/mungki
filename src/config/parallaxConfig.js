// 패럴랙스 효과 설정 중앙 관리
export const parallaxConfig = {
  // PropertiesPreviewSection 카드들
  propertiesCards: {
    enabled: true,
    speed: 0.4,
    direction: 'reverse', // 'normal' | 'reverse'
    offset: ["start end", "end start"],
    easing: 'easeInOut'
  },
  
  // HeroSection 배경 - JB금융그룹 스타일 3D 효과
  heroBackground: {
    enabled: true,
    speed: 0.2,
    direction: 'normal',
    type: '3d', // 새로운 3D 효과 타입
    depth: 150,
    perspective: 1200,
    rotateX: 5,
    rotateY: 2
  },
  
  // Featured Section - 멀티레이어 효과
  featuredSection: {
    enabled: true,
    speed: 0.3,
    direction: 'normal',
    type: 'multilayer',
    layers: [
      { speed: 0.2, blur: 0, zIndex: 3 },
      { speed: 0.5, blur: 1, zIndex: 2 },
      { speed: 0.8, blur: 3, zIndex: 1 }
    ]
  },
  
  // 섹션별 진입 애니메이션
  entranceAnimations: {
    enabled: true,
    direction: 'up', // 'up', 'down', 'left', 'right', 'fade'
    distance: 80,
    duration: 0.6,
    stagger: 0.1 // 여러 요소가 있을 때 순차 등장
  },
  
  // 웨이브 효과 (부드러운 곡선 움직임)
  waveEffect: {
    enabled: true,
    amplitude: 30,
    frequency: 1.5,
    phase: 0
  },
  
  // 기타 섹션들
  generalSections: {
    enabled: true,
    speed: 0.5,
    direction: 'normal'
  },
  
  // 전역 설정
  global: {
    enabled: true,
    smoothScroll: true,
    reducedMotion: false, // 접근성을 위한 모션 감소 옵션
    performance: 'high', // 'low', 'medium', 'high' - 성능 최적화 레벨
    easing: 'easeOutCubic' // 전역 easing 함수
  }
}

// 패럴랙스 타입별 기본값
export const parallaxDefaults = {
  normal: {
    transform: [0, 100], // [start, end] 값
    multiplier: 1
  },
  reverse: {
    transform: [100, -100], // [start, end] 값 (역방향)
    multiplier: 1
  },
  slow: {
    transform: [0, 50],
    multiplier: 0.5
  },
  fast: {
    transform: [0, 150],
    multiplier: 1.5
  },
  // JB금융그룹 스타일 새로운 타입들
  wave: {
    transform: [0, 1], // 웨이브는 0-1 범위 사용
    multiplier: 1
  },
  '3d': {
    transform: [100, -100],
    multiplier: 1,
    perspective: 1000,
    depth: 100
  },
  multilayer: {
    transform: [0, 200],
    multiplier: 1,
    layerCount: 3
  }
}

// JB금융그룹 스타일 프리셋
export const jbPresets = {
  hero3D: {
    type: '3d',
    depth: 200,
    perspective: 1500,
    rotateX: 8,
    rotateY: 4,
    scale: [0.9, 1.1]
  },
  
  cardStack: {
    type: 'multilayer',
    layers: [
      { speed: 0.3, blur: 0, scale: 1 },
      { speed: 0.6, blur: 2, scale: 0.95 },
      { speed: 0.9, blur: 4, scale: 0.9 }
    ]
  },
  
  smoothWave: {
    type: 'wave',
    amplitude: 40,
    frequency: 1.2,
    phase: 0
  }
}

// 특정 섹션의 패럴랙스 설정 가져오기
export const getParallaxConfig = (sectionName) => {
  return parallaxConfig[sectionName] || parallaxConfig.generalSections
}

// JB금융그룹 스타일 프리셋 가져오기
export const getJBPreset = (presetName) => {
  return jbPresets[presetName] || jbPresets.smoothWave
}

// 패럴랙스 변환값 계산
export const calculateParallaxTransform = (config) => {
  const { speed, direction, type = 'normal' } = config
  const defaults = parallaxDefaults[type] || parallaxDefaults.normal
  
  return [
    defaults.transform[0] * speed * defaults.multiplier,
    defaults.transform[1] * speed * defaults.multiplier
  ]
}

// 성능 최적화를 위한 설정
export const getOptimizedConfig = (performanceLevel = 'medium') => {
  const configs = {
    low: {
      enableBlur: false,
      enable3D: false,
      maxLayers: 2,
      reducedEasing: true
    },
    medium: {
      enableBlur: true,
      enable3D: true,
      maxLayers: 3,
      reducedEasing: false
    },
    high: {
      enableBlur: true,
      enable3D: true,
      maxLayers: 5,
      reducedEasing: false
    }
  }
  
  return configs[performanceLevel] || configs.medium
} 