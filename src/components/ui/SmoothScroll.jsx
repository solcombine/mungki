import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * 부드러운 스크롤 컴포넌트 - JB금융그룹 스타일
 * Lenis를 사용한 프리미엄 부드러운 스크롤 경험
 */
const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null)

  useEffect(() => {
    // Lenis 초기화 - JB금융그룹 웹사이트와 유사한 설정
    lenisRef.current = new Lenis({
      duration: 1.2, // 스크롤 지속 시간 (초)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // 부드러운 easing
      direction: 'vertical', // 세로 스크롤
      gestureDirection: 'vertical', // 제스처 방향
      smooth: true, // 부드러운 스크롤 활성화
      mouseMultiplier: 1, // 마우스 휠 감도
      smoothTouch: false, // 터치에서는 네이티브 스크롤 사용
      touchMultiplier: 2, // 터치 감도
      infinite: false, // 무한 스크롤 비활성화
    })

    // 애니메이션 프레임으로 Lenis 업데이트
    function raf(time) {
      lenisRef.current?.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // 스크롤바 커스터마이징
    const style = document.createElement('style')
    style.textContent = `
      /* JB금융그룹 스타일 스크롤바 */
      ::-webkit-scrollbar {
        width: 8px;
      }
      
      ::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 4px;
      }
      
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #007ba7 0%, #005a7a 100%);
        border-radius: 4px;
        transition: background 0.3s ease;
      }
      
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, #005a7a 0%, #004a64 100%);
      }

      /* 부드러운 애니메이션 최적화 */
      html.lenis {
        height: auto;
      }

      .lenis.lenis-smooth {
        scroll-behavior: auto;
      }

      .lenis.lenis-smooth [data-lenis-prevent] {
        overscroll-behavior: contain;
      }

      .lenis.lenis-stopped {
        overflow: hidden;
      }

      .lenis.lenis-scrolling iframe {
        pointer-events: none;
      }
    `
    
    document.head.appendChild(style)
    
    return () => {
      lenisRef.current?.destroy()
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div className="smooth-scroll-container">
      {children}
    </div>
  )
}

export default SmoothScroll 