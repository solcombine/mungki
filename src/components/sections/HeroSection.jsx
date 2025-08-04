import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

function HeroSection() {
  const [currentBg, setCurrentBg] = useState(0)
  
  // 웹 개발/디자인 관련 그라디언트 배경들
  const backgroundGradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundGradients.length)
    }, 6000) // 6초마다 배경 변경
    
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* 동적 그라디언트 배경 */}
      {backgroundGradients.map((gradient, index) => (
        <motion.div
          key={index}
          className="absolute inset-0"
          style={{ background: gradient }}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: currentBg === index ? 1 : 0
          }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      ))}
      
      {/* 웹 개발 테마 패턴 오버레이 */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='7' cy='7' r='2'/%3E%3Ccircle cx='37' cy='37' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* 플로팅 코드 아이콘 효과 */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/20 text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.6, 0.1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['</', '{', '}', '<>', '💻', '🎨', '⚡', '✨'][i % 8]}
          </motion.div>
        ))}
      </div>

      {/* 콘텐츠 */}
      <div className="relative h-full flex items-center justify-center text-center text-white z-10">
        <motion.div 
          className="max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.span 
            className="block text-lg md:text-xl font-light mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Creative <em className="font-normal">Web Solutions</em>
          </motion.span>
          
          <motion.h2 
            className="text-4xl md:text-6xl font-bold leading-tight mb-6 drop-shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <motion.span
              className="font-cookie"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(255,255,255,0.5)",
                  "0 0 30px rgba(168,85,247,0.8)",
                  "0 0 20px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Mungki
            </motion.span>
            <br/>
            <span className="text-3xl md:text-4xl">Web Studio</span>
          </motion.h2>

          <motion.p 
            className="text-xl md:text-2xl font-light opacity-90 drop-shadow-md mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            당신의 아이디어를 멋진 웹사이트로 만들어드립니다
          </motion.p>

          {/* CTA 버튼들 */}
          <motion.div 
            className="space-x-4 flex flex-col sm:flex-row gap-4 sm:gap-0 items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            <motion.button
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 10px 25px rgba(168,85,247,0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.getElementById('contact')
                if (contactSection) {
                  contactSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                  })
                }
              }}
            >
              프로젝트 시작하기
            </motion.button>
            <motion.button
              className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-medium transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(255,255,255,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const portfolioSection = document.getElementById('portfolio')
                if (portfolioSection) {
                  portfolioSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                  })
                }
              }}
            >
              포트폴리오 보기
            </motion.button>
          </motion.div>

          {/* 스크롤 인디케이터 */}
          <motion.div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
            {/* 마우스 모양 스크롤 인디케이터 */}
            <motion.div
              className="relative w-7 h-12 border-2 border-white/60 rounded-full flex justify-center overflow-hidden backdrop-blur-sm bg-white/10"
              animate={{ 
                borderColor: ["rgba(255,255,255,0.6)", "rgba(168,85,247,0.8)", "rgba(255,255,255,0.6)"],
                boxShadow: [
                  "0 0 10px rgba(255,255,255,0.2)",
                  "0 0 20px rgba(168,85,247,0.4)",
                  "0 0 10px rgba(255,255,255,0.2)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {/* 스크롤 휠 애니메이션 */}
              <motion.div 
                className="w-1.5 h-4 bg-gradient-to-b from-white to-purple-300 rounded-full mt-2"
                animate={{ 
                  y: [0, 8, 0],
                  opacity: [1, 0.3, 1],
                  scale: [1, 0.8, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* 추가 효과: 내부 글로우 */}
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                  background: [
                    "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
                    "radial-gradient(circle at center, rgba(168,85,247,0.2) 0%, transparent 70%)",
                    "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* 텍스트와 화살표 */}
            <motion.div 
              className="mt-3 text-center"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <motion.p 
                className="text-white/80 text-sm font-light tracking-wider group-hover:text-white transition-colors duration-300"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(255,255,255,0.3)",
                    "0 0 15px rgba(168,85,247,0.5)",
                    "0 0 10px rgba(255,255,255,0.3)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Scroll to explore
              </motion.p>
              
              {/* 아래 방향 화살표들 */}
              <div className="flex flex-col items-center mt-1 space-y-1">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className="w-0 h-0 border-l-2 border-r-2 border-t-3 border-transparent border-t-white/60"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      y: [0, 2, 0],
                      borderTopColor: [
                        "rgba(255,255,255,0.6)",
                        "rgba(168,85,247,0.8)",
                        "rgba(255,255,255,0.6)"
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                      ease: "easeInOut"
                    }}
                    style={{
                      borderLeftWidth: '3px',
                      borderRightWidth: '3px',
                      borderTopWidth: '6px',
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* 주변 파티클 효과 */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white/40 rounded-full"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.5, 0.5],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection 