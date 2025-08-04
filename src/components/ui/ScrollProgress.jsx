import { motion, useScroll, useSpring } from 'framer-motion'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

export const ScrollProgress = () => {
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const progressElement = (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 origin-left"
      style={{ 
        scaleX,
        background: 'linear-gradient(90deg, #7C3AED 0%, #A855F7 50%, #EC4899 100%)',
        zIndex: 999999,
        boxShadow: '0 2px 8px rgba(124, 58, 237, 0.3)',
        position: 'fixed !important',
        top: '0px !important',
        left: '0px !important',
        right: '0px !important',
        width: '100% !important',
        height: '4px !important',
        transformOrigin: 'left center',
        willChange: 'transform'
      }}
    />
  )

  if (!mounted || typeof window === 'undefined') {
    return null
  }

  return createPortal(progressElement, document.body)
}

export default ScrollProgress 