import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

function TestHeader() {
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      const newScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
      setScrollY(newScrollY)
      
      // 직접 DOM 조작으로 위치 강제 고정
      if (headerRef.current) {
        headerRef.current.style.position = 'fixed'
        headerRef.current.style.top = '0px'
        headerRef.current.style.left = '0px'
        headerRef.current.style.right = '0px'
        headerRef.current.style.zIndex = '999999'
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    
    // 초기 실행
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const headerElement = (
    <div 
      ref={headerRef}
      style={{
        position: 'fixed !important',
        top: '0px !important',
        left: '0px !important',
        right: '0px !important',
        width: '100vw',
        minWidth: '100vw',
        maxWidth: '100vw',
        height: '60px',
        minHeight: '60px',
        maxHeight: '60px',
        backgroundColor: scrollY > 100 ? '#8B0000' : '#FF0000',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '16px',
        fontWeight: 'bold',
        boxShadow: '0 4px 20px rgba(0,0,0,0.8)',
        margin: '0 !important',
        padding: '10px !important',
        border: '2px solid yellow !important',
        outline: 'none',
        transition: 'background-color 0.3s ease',
        // CSS 리셋 및 강제 고정
        transform: 'none !important',
        willChange: 'auto !important',
        backfaceVisibility: 'visible !important',
        contain: 'none !important',
        isolation: 'auto !important',
        mixBlendMode: 'normal !important',
        filter: 'none !important',
        clip: 'auto !important',
        clipPath: 'none !important',
        mask: 'none !important',
        maskImage: 'none !important'
      }}
    >
      🔥 SUPER FIXED HEADER - 스크롤: {scrollY}px {scrollY > 100 ? '(빨간색→진한빨간색)' : '(빨간색)'} 
      <br />
      {headerRef.current ? '✅ REF 있음' : '❌ REF 없음'}
    </div>
  )

  // 브라우저에서만 portal 사용
  if (!mounted || typeof window === 'undefined') {
    return null
  }

  return createPortal(headerElement, document.body)
}

export default TestHeader 