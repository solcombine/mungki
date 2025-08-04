import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// 최적화된 애니메이션 variants
export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 }
}

export const fadeInDown = {
  initial: { opacity: 0, y: -60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 }
}

export const fadeInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

export const staggerItem = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
}

// 카드 전용 슬라이드업 효과
export const slideUpCard = {
  initial: { opacity: 0, y: 80, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 }
}

// 강한 슬라이드업 효과
export const slideUpStrong = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: 1, y: 0 }
}

// 간단한 애니메이션 섹션
export const AnimatedSection = ({ 
  children, 
  animation = fadeInUp, 
  delay = 0, 
  className = "",
  threshold = 0.1,
  ...props 
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once: true, 
    margin: "-50px",
    amount: threshold 
  })

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={animation}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] // easeOutQuart
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// 패럴랙스 스크롤 효과
export const ParallaxElement = ({ 
  children, 
  speed = 0.5,
  className = "",
  direction = "up"
}) => {
  const ref = useRef(null)
  
  return (
    <motion.div
      ref={ref}
      style={{
        y: motion.useTransform(
          motion.useScroll().scrollY,
          [0, 1000],
          direction === "up" ? [0, -speed * 100] : [0, speed * 100]
        )
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 스태거 컨테이너 (성능 최적화)
export const StaggerContainer = ({ children, className = "", staggerDelay = 0.1 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const StaggerItem = ({ children, className = "", animation = slideUpCard }) => {
  return (
    <motion.div
      variants={animation}
      transition={{ 
        duration: 0.8, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 카드 전용 애니메이션 컴포넌트
export const AnimatedCard = ({ 
  children, 
  className = "", 
  delay = 0,
  hoverEffect = true 
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 80, scale: 0.95 }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={hoverEffect ? { 
        y: -10, 
        scale: 1.02,
        transition: { duration: 0.3 }
      } : {}}
      className={className}
    >
      {children}
    </motion.div>
  )
} 