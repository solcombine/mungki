import { motion } from 'framer-motion'

// 간단한 플로팅 도형들 (성능 최적화)
export const FloatingShapes = () => {
  const shapes = [
    { id: 1, size: 40, x: '10%', y: '20%' },
    { id: 2, size: 30, x: '85%', y: '15%' },
    { id: 3, size: 50, x: '90%', y: '70%' }
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-primary/5"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [-10, 10, -10],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

// 마우스 팔로워 효과
export const MouseFollower = () => {
  return (
    <>
      <motion.div
        className="fixed w-4 h-4 bg-primary rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          left: 0,
          top: 0,
          x: motion.useMotionValue(0),
          y: motion.useMotionValue(0),
        }}
      />
      <motion.div
        className="fixed w-8 h-8 border-2 border-primary rounded-full pointer-events-none z-40 mix-blend-difference"
        animate={{
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.1,
        }}
        style={{
          left: 0,
          top: 0,
          x: motion.useMotionValue(0),
          y: motion.useMotionValue(0),
        }}
      />
    </>
  )
}

// 스크롤 기반 패럴랙스 텍스트
export const ParallaxText = ({ children, speed = 0.5, className = "" }) => {
  return (
    <motion.div
      className={className}
      style={{
        y: motion.useTransform(
          motion.useScroll().scrollY,
          [0, 1000],
          [0, speed * 100]
        ),
      }}
    >
      {children}
    </motion.div>
  )
}

// 글리치 효과
export const GlitchText = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{
        textShadow: [
          "0 0 0 transparent",
          "2px 0 0 #ff0000, -2px 0 0 #00ff00",
          "0 0 0 transparent",
        ],
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  )
}

export default FloatingShapes 