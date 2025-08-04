import { useEffect, useRef, useState } from 'react'

/**
 * IntersectionObserver 기반 스크롤 애니메이션 훅
 * JB금융그룹 스타일의 자연스러운 요소 등장 효과
 */
export const useScrollReveal = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0
  } = options

  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              setTimeout(() => setIsVisible(true), delay)
            } else {
              setIsVisible(true)
            }

            if (triggerOnce) {
              observer.unobserve(element)
            }
          } else if (!triggerOnce) {
            setIsVisible(false)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, delay])

  return [elementRef, isVisible]
}

/**
 * 순차적 애니메이션을 위한 훅
 */
export const useStaggerReveal = (itemCount, staggerDelay = 100) => {
  const [refs, setRefs] = useState([])
  const [visibleStates, setVisibleStates] = useState([])

  useEffect(() => {
    setRefs(Array(itemCount).fill(null).map(() => ({ current: null })))
    setVisibleStates(Array(itemCount).fill(false))
  }, [itemCount])

  useEffect(() => {
    if (refs.length === 0) return

    const observers = refs.map((ref, index) => {
      if (!ref.current) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                setVisibleStates(prev => {
                  const newStates = [...prev]
                  newStates[index] = true
                  return newStates
                })
              }, index * staggerDelay)
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      )

      observer.observe(ref.current)
      return observer
    })

    return () => {
      observers.forEach(observer => {
        if (observer) observer.disconnect()
      })
    }
  }, [refs, staggerDelay])

  return [refs, visibleStates]
} 