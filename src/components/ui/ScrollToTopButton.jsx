import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
      
      // 300px 이상 스크롤되면 버튼 표시
      setIsVisible(scrollTop > 300)
      
      // 직접 DOM 조작으로 위치 강제 고정
      if (buttonRef.current) {
        buttonRef.current.style.position = 'fixed'
        buttonRef.current.style.bottom = '30px'
        buttonRef.current.style.right = '30px'
        buttonRef.current.style.zIndex = '9998'
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // 초기 실행
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    // 여러 방법으로 스크롤 시도
    try {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } catch (error) {
      // 기본 방법이 실패하면 대체 방법 사용
      const startPosition = window.pageYOffset
      const duration = 1000
      let startTime = null

      function animation(currentTime) {
        if (startTime === null) startTime = currentTime
        const timeElapsed = currentTime - startTime
        const run = easeInOutQuad(timeElapsed, startPosition, -startPosition, duration)
        window.scrollTo(0, run)
        if (timeElapsed < duration) requestAnimationFrame(animation)
      }

      function easeInOutQuad(t, b, c, d) {
        t /= d / 2
        if (t < 1) return c / 2 * t * t + b
        t--
        return -c / 2 * (t * (t - 2) - 1) + b
      }

      requestAnimationFrame(animation)
    }
  }

  const buttonElement = (
    <button
      ref={buttonRef}
      onClick={scrollToTop}
      style={{
        position: 'fixed !important',
        bottom: '30px !important',
        right: '30px !important',
        width: '56px',
        height: '56px',
        backgroundColor: '#7C3AED', // Purple-600
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        cursor: 'pointer',
        fontSize: '20px',
        fontWeight: 'bold',
        zIndex: 9998,
        boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
        transition: 'all 0.3s ease',
        display: isVisible ? 'flex' : 'none',
        alignItems: 'center',
        justifyContent: 'center',
        outline: 'none',
        // CSS 리셋
        transform: 'none !important',
        willChange: 'auto !important',
        margin: '0 !important',
        padding: '0 !important',
        // 호버 효과
        backdropFilter: 'blur(10px)'
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = '#8B5CF6' // Purple-500
        e.target.style.transform = 'scale(1.1) translateY(-2px)'
        e.target.style.boxShadow = '0 8px 25px rgba(124, 58, 237, 0.4)'
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = '#7C3AED' // Purple-600
        e.target.style.transform = 'scale(1) translateY(0)'
        e.target.style.boxShadow = '0 4px 20px rgba(124, 58, 237, 0.3)'
      }}
      title="맨 위로 스크롤"
      aria-label="맨 위로 스크롤"
    >
      <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <path 
          d="M12 19V5M5 12L12 5L19 12" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )

  // 브라우저에서만 portal 사용
  if (!mounted || typeof window === 'undefined') {
    return null
  }

  return createPortal(buttonElement, document.body)
}

export default ScrollToTopButton 