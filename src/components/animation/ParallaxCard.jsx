import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { getParallaxConfig, calculateParallaxTransform, parallaxConfig } from '../../config/parallaxConfig'

// 설정 기반 범용 패럴랙스 카드
export const ConfigurableParallaxCard = ({ 
  children, 
  sectionName = 'generalSections',
  customConfig = null,
  className = "" 
}) => {
  const ref = useRef(null)
  
  // 설정 가져오기
  const config = customConfig || getParallaxConfig(sectionName)
  
  // 전역 설정 확인
  if (!parallaxConfig.global.enabled || !config.enabled) {
    return <div className={className}>{children}</div>
  }
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: config.offset || ["start end", "end start"]
  })
  
  // 변환값 계산
  const transformValues = calculateParallaxTransform(config)
  const y = useTransform(scrollYProgress, [0, 1], transformValues)
  
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 기본 패럴랙스 카드

export const ParallaxCard = ({ 
  children, 
  speed = 0.5, 
  yRange = null, 
  scrollOffset = ["start end", "end start"],
  scrollProgress = [0, 1],
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: scrollOffset
  })
  
  // yRange가 제공되면 직접 사용하고, 그렇지 않으면 speed를 기반으로 계산
  const y = yRange 
    ? useTransform(scrollYProgress, scrollProgress, yRange)
    : useTransform(scrollYProgress, scrollProgress, [0, speed * 100])
  
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// JB금융그룹 스타일 레이어드 패럴렉스 카드
export const LayeredParallaxCard = ({ 
  children, 
  backgroundSpeed = 0.3, 
  contentSpeed = 0.6,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["-300px end", "300px start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, backgroundSpeed * 200])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, contentSpeed * 150])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])
  
  return (
    <motion.div
      ref={ref}
      style={{ y: backgroundY, opacity }}
      className={`relative ${className}`}
    >
      <motion.div style={{ y: contentY }}>
        {children}
      </motion.div>
    </motion.div>
  )
}

// JB금융그룹 스타일 섹션별 차등 패럴렉스
export const StaggeredParallaxCard = ({ 
  children, 
  staggerIndex = 0,
  baseSpeed = 0.4,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["-200px end", "200px start"]
  })
  
  // 인덱스에 따라 다른 속도와 지연 적용
  const speed = baseSpeed + (staggerIndex * 0.2)
  const delay = staggerIndex * 0.1
  
  const y = useTransform(
    scrollYProgress, 
    [0, 1], 
    [speed * 100, -speed * 100]
  )
  
  const opacity = useTransform(
    scrollYProgress, 
    [delay, delay + 0.3, 0.7 - delay, 1 - delay], 
    [0, 1, 1, 0]
  )
  
  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// JB금융그룹 스타일 텍스트-이미지 분리 패럴렉스
export const SeparatedParallaxCard = ({ 
  children, 
  textSpeed = 0.5,
  imageSpeed = 0.8,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["-250px end", "250px start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [textSpeed * 80, -textSpeed * 80])
  
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 다양한 방향으로 움직이는 패럴랙스 카드
export const MultiDirectionCard = ({ children, direction = 'up', speed = 50, className = "" }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const transforms = {
    up: useTransform(scrollYProgress, [0, 1], [speed, -speed]),
    down: useTransform(scrollYProgress, [0, 1], [-speed, speed]),
    left: useTransform(scrollYProgress, [0, 1], [speed, -speed]),
    right: useTransform(scrollYProgress, [0, 1], [-speed, speed])
  }
  
  const style = direction === 'left' || direction === 'right' 
    ? { x: transforms[direction] }
    : { y: transforms[direction] }
  
  return (
    <motion.div
      ref={ref}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 회전하면서 움직이는 패럴랙스 카드
export const RotatingParallaxCard = ({ children, rotationSpeed = 0.5, moveSpeed = 0.3, className = "" }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, moveSpeed * 100])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotationSpeed * 360])
  
  return (
    <motion.div
      ref={ref}
      style={{ y, rotate }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 스케일이 변하는 패럴랙스 카드
export const ScaleParallaxCard = ({ children, scaleRange = [0.8, 1.2], className = "" }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange)
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  
  return (
    <motion.div
      ref={ref}
      style={{ scale, y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 투명도가 변하는 패럴랙스 카드
export const FadeParallaxCard = ({ children, opacityRange = [0.3, 1], className = "" }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [opacityRange[0], opacityRange[1], opacityRange[1], opacityRange[0]])
  const y = useTransform(scrollYProgress, [0, 1], [30, -30])
  
  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 복합 효과 패럴랙스 카드
export const ComplexParallaxCard = ({ 
  children, 
  ySpeed = 0.5, 
  rotateSpeed = 0.2, 
  scaleRange = [0.9, 1.1],
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, ySpeed * 100])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotateSpeed * 360])
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange)
  
  return (
    <motion.div
      ref={ref}
      style={{ y, rotate, scale }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 역방향 패럴랙스 카드 (스크롤 아래로 내리면 위로 올라감)
export const ReverseParallaxCard = ({ 
  children, 
  speed = 0.5, 
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  // 역방향 움직임: 스크롤 아래로 내리면 카드가 위로 올라감
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100])
  
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// JB금융그룹 스타일 3D 패럴렉스 카드
export const JBStyleParallaxCard = ({ 
  children, 
  depth = 100, 
  perspective = 1000,
  rotateX = 0,
  rotateY = 0,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["-300px end", "300px start"]
  })
  
  // 3D 변환 효과
  const y = useTransform(scrollYProgress, [0, 1], [depth, -depth])
  const rotateXValue = useTransform(scrollYProgress, [0, 1], [rotateX, -rotateX])
  const rotateYValue = useTransform(scrollYProgress, [0, 1], [rotateY, -rotateY])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6])
  
  return (
    <motion.div
      ref={ref}
      style={{ 
        y,
        rotateX: rotateXValue,
        rotateY: rotateYValue,
        scale,
        opacity,
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d'
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 멀티 레이어 패럴렉스 (JB금융그룹 스타일)
export const MultiLayerParallaxCard = ({ 
  children, 
  layers = [
    { speed: 0.2, blur: 0 },
    { speed: 0.5, blur: 2 },
    { speed: 0.8, blur: 4 }
  ],
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["-400px end", "400px start"]
  })
  
  return (
    <div ref={ref} className={`relative ${className}`}>
      {layers.map((layer, index) => {
        const y = useTransform(scrollYProgress, [0, 1], [0, layer.speed * 200])
        const blur = layer.blur
        
        return (
          <motion.div
            key={index}
            style={{ 
              y,
              filter: blur ? `blur(${blur}px)` : 'none',
              position: index > 0 ? 'absolute' : 'relative',
              top: 0,
              left: 0,
              width: '100%',
              zIndex: layers.length - index
            }}
          >
            {typeof children === 'function' ? children(index) : children}
          </motion.div>
        )
      })}
    </div>
  )
}

// 웨이브 효과 패럴렉스 (JB금융그룹의 부드러운 움직임 구현)
export const WaveParallaxCard = ({ 
  children, 
  amplitude = 50, 
  frequency = 2,
  phase = 0,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    (latest) => Math.sin((latest * frequency + phase) * Math.PI) * amplitude
  )
  
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    (latest) => Math.cos((latest * frequency + phase) * Math.PI) * (amplitude * 0.5)
  )
  
  return (
    <motion.div
      ref={ref}
      style={{ y, x }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 섹션별 진입 애니메이션 패럴렉스
export const EntranceParallaxCard = ({ 
  children, 
  direction = 'up', // 'up', 'down', 'left', 'right', 'fade'
  distance = 100,
  duration = 0.8,
  className = "" 
}) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "start 20%"]
  })
  
  const getTransform = () => {
    switch(direction) {
      case 'up':
        return {
          y: useTransform(scrollYProgress, [0, 1], [distance, 0]),
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1])
        }
      case 'down':
        return {
          y: useTransform(scrollYProgress, [0, 1], [-distance, 0]),
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1])
        }
      case 'left':
        return {
          x: useTransform(scrollYProgress, [0, 1], [distance, 0]),
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1])
        }
      case 'right':
        return {
          x: useTransform(scrollYProgress, [0, 1], [-distance, 0]),
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1])
        }
      case 'fade':
        return {
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1]),
          scale: useTransform(scrollYProgress, [0, 1], [0.8, 1])
        }
      default:
        return { opacity: useTransform(scrollYProgress, [0, 1], [0, 1]) }
    }
  }
  
  const transforms = getTransform()
  
  return (
    <motion.div
      ref={ref}
      style={transforms}
      transition={{ duration, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default ParallaxCard 