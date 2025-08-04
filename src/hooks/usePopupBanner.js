import { useState, useCallback } from 'react'

export const usePopupBanner = (options = {}) => {
  const {
    autoShow = true,
    showDelay = 3000,
    showOnce = true,
    storageKey = 'popupBannerShown'
  } = options

  const [isOpen, setIsOpen] = useState(false)
  const [config, setConfig] = useState({
    title: "특별 혜택 안내",
    content: "지금 예약하시면 특별할인 혜택을 받으실 수 있습니다!",
    buttonText: "자세히 보기",
    image: "/assets/images/doctor-professional.jpg",
    onButtonClick: null
  })

  const showBanner = useCallback((bannerConfig = {}) => {
    setConfig(prev => ({ ...prev, ...bannerConfig }))
    setIsOpen(true)
  }, [])

  const hideBanner = useCallback(() => {
    setIsOpen(false)
  }, [])

  const resetBanner = useCallback(() => {
    if (storageKey) {
      localStorage.removeItem(storageKey)
    }
  }, [storageKey])

  // 미리 정의된 배너 타입들
  const showHealthCheckBanner = useCallback(() => {
    showBanner({
      title: "🏥 건강검진 특별 할인",
      content: "지금 예약하시면 종합검진 20% 할인! 전문의와 함께하는 맞춤형 건강관리 서비스를 경험해보세요.",
      buttonText: "예약하기",
      image: "/assets/images/doctor-professional.jpg"
    })
  }, [showBanner])

  const showAppointmentBanner = useCallback(() => {
    showBanner({
      title: "📅 온라인 예약 시스템",
      content: "24시간 언제든지 온라인으로 간편하게 예약하세요. 대기시간 없이 빠른 진료를 받을 수 있습니다.",
      buttonText: "예약하기",
      image: "/assets/images/hospital-building.jpg"
    })
  }, [showBanner])

  const showEmergencyBanner = useCallback(() => {
    showBanner({
      title: "🚨 응급실 운영 안내",
      content: "24시간 응급실 운영 중입니다. 응급상황 시 언제든지 방문하세요.",
      buttonText: "위치 확인",
      image: "/assets/images/operating-room.jpg"
    })
  }, [showBanner])

  const showCoronaTestBanner = useCallback(() => {
    showBanner({
      title: "🦠 코로나19 검사 안내",
      content: "신속하고 정확한 코로나19 검사를 받으세요. 예약 필수, 당일 결과 확인 가능합니다.",
      buttonText: "검사 예약",
      image: "/assets/images/medical-lab.jpg"
    })
  }, [showBanner])

  return {
    isOpen,
    config,
    showBanner,
    hideBanner,
    resetBanner,
    // 미리 정의된 배너들
    showHealthCheckBanner,
    showAppointmentBanner,
    showEmergencyBanner,
    showCoronaTestBanner
  }
} 