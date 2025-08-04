import React from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'

/**
 * 기존 컴포넌트를 감싸서 스크롤 애니메이션을 적용하는 래퍼
 * 기존 구조를 변경하지 않고 애니메이션만 추가
 */
export const RevealWrapper = ({ 
  children, 
  animation = 'fadeInUp',
  duration = 0.6,
  delay = 0,
  threshold = 0.1,
  className = '',
  ...props 
}) => {
  const [ref, isVisible] = useScrollReveal({
    threshold,
    delay,
    triggerOnce: true
  })

  // JB금융그룹 스타일 애니메이션 변형들
  const animations = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    },
    fadeInUp: {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0 }
    },
    fadeInDown: {
      hidden: { opacity: 0, y: -40 },
      visible: { opacity: 1, y: 0 }
    },
    fadeInLeft: {
      hidden: { opacity: 0, x: -40 },
      visible: { opacity: 1, x: 0 }
    },
    fadeInRight: {
      hidden: { opacity: 0, x: 40 },
      visible: { opacity: 1, x: 0 }
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.9 },
      visible: { opacity: 1, scale: 1 }
    },
    slideInUp: {
      hidden: { opacity: 0, y: 60, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1 }
    },
    // JB금융그룹 스타일 고급 애니메이션
    jbFadeInUp: {
      hidden: { opacity: 0, y: 30, scale: 0.98 },
      visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
          duration: 0.8,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }
    }
  }

  const selectedAnimation = animations[animation] || animations.fadeInUp

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={selectedAnimation}
      transition={{ 
        duration,
        ease: "easeOut"
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * 카운터 애니메이션 컴포넌트
 */
export const CounterAnimation = ({ 
  from = 0, 
  to, 
  duration = 2, 
  suffix = '', 
  className = '' 
}) => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.5 })
  const [count, setCount] = React.useState(from)

  React.useEffect(() => {
    if (!isVisible) return

    let startTime = null
    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.round(from + (to - from) * easeOutQuart)
      
      setCount(currentCount)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [isVisible, from, to, duration])

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default RevealWrapper 