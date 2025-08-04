import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PopupBanner = ({ 
  isOpen = false,
  onClose,
  title = "홈페이지 맞춤제작",
  subtitle = "효율적인 고퀄리티 홈페이지 제작",
  price = "330,000",
  originalPrice = "440,000",
  seller = "웹마스터",
  tags = ["SEO 최적화", "1:1 당일 응답"],
  buttonText = "자세히 보기",
  onButtonClick,
  image = "/assets/images/featured.jpg",
  autoShow = true,
  showDelay = 3000,
  showOnce = true,
  badge = "PICKUP"
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)

  useEffect(() => {
    if (showOnce) {
      const shown = localStorage.getItem('popupBannerShown')
      const firstVisit = localStorage.getItem('firstVisit')
      
      // 이미 배너를 본 적이 있거나, 첫 방문이 아닌 경우
      if (shown || firstVisit) {
        setHasShown(true)
        return
      }
      
      // 첫 방문 기록
      localStorage.setItem('firstVisit', 'false')
    }

    if (autoShow && !hasShown) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, showDelay)
      return () => clearTimeout(timer)
    }
  }, [autoShow, showDelay, showOnce, hasShown])

  useEffect(() => {
    if (isOpen !== undefined) {
      setIsVisible(isOpen)
    }
  }, [isOpen])

  // ESC 키로 닫기
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isVisible) {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleEscKey)
    return () => document.removeEventListener('keydown', handleEscKey)
  }, [isVisible])

  const handleClose = () => {
    setIsVisible(false)
    if (showOnce) {
      localStorage.setItem('popupBannerShown', 'true')
      setHasShown(true)
    }
    if (onClose) onClose()
  }

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick()
    }
    handleClose()
  }

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2
      }
    }
  }

  if (hasShown && showOnce && !isOpen) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={handleClose}
        >
          <motion.div
            className="relative bg-white shadow-2xl overflow-hidden border border-gray-100"
            style={{ width: '660px' }}
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
          >


            {/* 카드 이미지 - 660x498px */}
            <div className="relative overflow-hidden" style={{ width: '660px', height: '498px' }}>
              {/* 몽환적인 배경 이미지 */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('/assets/images/background01.avif')`
                }}
              ></div>
              
                             {/* 딥 네이비 오버레이 */}
               <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-cyan-900/75 to-slate-900/80"></div>
              
              {/* PICKUP 배지 */}
              {badge && (
                <div className="absolute top-8 left-8">
                  <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {badge}
                  </div>
                </div>
              )}
              
              {/* 메인 광고 텍스트 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="space-y-3"
                >
                                     {/* 강조 텍스트 */}
                   <motion.div
                     initial={{ opacity: 0, y: -10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.4, duration: 0.5 }}
                     className="text-yellow-400 text-2xl font-bold tracking-[0.3em] font-scoredream-light"
                   >
                     트렌디한 디자인
                   </motion.div>
                   
                   {/* 메인 제목 */}
                   <motion.h3 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.5, duration: 0.6 }}
                     className="text-white font-normal text-7xl leading-tight drop-shadow-lg font-gmarket tracking-[0.4em] mt-4 text-center ml-4"
                     style={{ 
                       fontWeight: 'normal',
                       textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                     }}
                   >
                     <span className="text-yellow-400 text-8xl">홈페이지</span><br />
                     <span className="text-yellow-400 text-8xl">맞춤제작</span>
                   </motion.h3>
                  
                   {/* 서비스 태그들 */}
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.7, duration: 0.5 }}
                     className="flex items-center justify-center gap-3 mt-10 pt-5"
                   >
                     <span className="bg-blue-600 text-white px-7 py-2 rounded-full text-lg font-bold font-scdream shadow-lg whitespace-nowrap">
                       PC+모바일 반응형
                     </span>
                     <span className="bg-green-600 text-white px-7 py-2 rounded-full text-lg font-bold font-scdream shadow-lg whitespace-nowrap">
                       창업기
                     </span>
                     <span className="bg-purple-600 text-white px-7 py-2 rounded-full text-lg font-bold font-scdream shadow-lg whitespace-nowrap">
                       개인사업
                     </span>
                   </motion.div>
                   
                   {/* 강조 문구 */}
                   {/* <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 0.9, duration: 0.6 }}
                     className="text-gray-300 text-sm font-semibold mt-3 font-scdream tracking-wide"
                     style={{ 
                       textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
                     }}
                   >
                     빠르고, 확실한 고퀄리티
                   </motion.div> */}
                </motion.div>
                
                {/* 프리미엄 동그라미 파티클 효과 - 타이틀 영역 회피 */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: `${12 + (i % 3) * 4}px`,
                      height: `${12 + (i % 3) * 4}px`,
                      background: `linear-gradient(135deg, ${
                        i % 4 === 0 ? 'rgba(255, 215, 0, 0.7), rgba(255, 165, 0, 0.3)' : 
                        i % 4 === 1 ? 'rgba(135, 206, 235, 0.7), rgba(70, 130, 180, 0.3)' : 
                        i % 4 === 2 ? 'rgba(221, 160, 221, 0.7), rgba(147, 112, 219, 0.3)' : 
                        'rgba(152, 251, 152, 0.7), rgba(60, 179, 113, 0.3)'
                      })`,
                      // 타이틀 영역(중앙)을 피해서 코너와 가장자리에 배치
                      left: i < 4 ? `${5 + (i % 2) * 85}%` : `${15 + (i % 2) * 65}%`,
                      top: i < 4 ? `${10 + (i % 2) * 15}%` : `${75 + (i % 2) * 15}%`,
                      boxShadow: `0 0 ${6 + (i % 3) * 3}px ${
                        i % 4 === 0 ? 'rgba(255, 215, 0, 0.2)' : 
                        i % 4 === 1 ? 'rgba(135, 206, 235, 0.2)' : 
                        i % 4 === 2 ? 'rgba(221, 160, 221, 0.2)' : 
                        'rgba(152, 251, 152, 0.2)'
                      }`,
                      filter: 'blur(0.3px)',
                      backdropFilter: 'blur(1px)',
                      zIndex: 1
                    }}
                    animate={{ 
                      y: [-15, 15, -15],
                      x: [0, (i % 2 === 0 ? 3 : -3), 0],
                      opacity: [0.3, 0.7, 0.3],
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 4 + i * 0.3,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut"
                    }}
                  />
                ))}
                
                {/* 미세한 반짝이 파티클들 - 가장자리 배치 */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    className="absolute rounded-full"
                    style={{
                      width: `${3 + (i % 2) * 2}px`,
                      height: `${3 + (i % 2) * 2}px`,
                      background: `radial-gradient(circle, ${
                        i % 4 === 0 ? 'rgba(255, 255, 255, 0.8)' : 
                        i % 4 === 1 ? 'rgba(255, 255, 224, 0.7)' : 
                        i % 4 === 2 ? 'rgba(240, 248, 255, 0.7)' :
                        'rgba(255, 250, 240, 0.7)'
                      }, transparent)`,
                      // 상단과 하단 가장자리에만 배치
                      left: `${15 + (i % 4) * 20}%`,
                      top: i < 4 ? `${5 + (i % 2) * 10}%` : `${80 + (i % 2) * 10}%`,
                      boxShadow: `0 0 ${3 + (i % 2) * 2}px rgba(255, 255, 255, 0.4)`,
                      filter: 'blur(0.2px)',
                      zIndex: 1
                    }}
                    animate={{ 
                      y: [-8, 8, -8],
                      opacity: [0.2, 0.6, 0.2],
                      scale: [0.8, 1.3, 0.8]
                    }}
                    transition={{ 
                      duration: 2 + i * 0.15,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut"
                    }}
                  />
                ))}
                
                {/* 고급 글로우 오브 - 백그라운드 */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={`glow-${i}`}
                    className="absolute rounded-full"
                    style={{
                      width: `${25 + i * 8}px`,
                      height: `${25 + i * 8}px`,
                      background: `radial-gradient(circle, ${
                        i % 2 === 0 ? 
                        'rgba(255, 215, 0, 0.08), rgba(255, 215, 0, 0.03), transparent' :
                        'rgba(147, 112, 219, 0.08), rgba(147, 112, 219, 0.03), transparent'
                      })`,
                      // 코너에 배치하여 타이틀과 겹치지 않게
                      left: i === 0 ? '5%' : i === 1 ? '85%' : '50%',
                      top: i === 0 ? '15%' : i === 1 ? '20%' : '85%',
                      filter: 'blur(3px)',
                      zIndex: 0
                    }}
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ 
                      duration: 6 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.8,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PopupBanner 