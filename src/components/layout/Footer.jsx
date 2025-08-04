import { motion } from 'framer-motion'
import { AnimatedSection, fadeInUp } from '../animation/AnimatedSection'
import { ParallaxCard } from '../animation/ParallaxCard'

function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* 그라데이션 배경 */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"></div>
      
      {/* 배경 패턴 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-purple-400 rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border border-purple-300 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-purple-500 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 border border-purple-400 rounded-full"></div>
      </div>

      <div className="relative z-10">
        {/* 메인 풋터 */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* 상단 섹션 - 회사 소개 */}
            <AnimatedSection animation={fadeInUp}>
              <div className="text-center mb-16">
                <motion.div 
                  className="inline-flex items-center space-x-3 mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">M</span>
                  </div>
                  <h2 className="text-4xl font-bold font-cookie bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Mungki
                  </h2>
                </motion.div>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
                  창의적인 웹 솔루션으로 당신의 비전을 현실로 만들어드립니다. 
                  최신 기술과 전문성으로 완성하는 디지털 경험을 선사합니다.
                </p>
              </div>
            </AnimatedSection>

            {/* 메인 콘텐츠 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              
              {/* 서비스 */}
              <ParallaxCard speed={0.6}>
                <AnimatedSection animation={fadeInUp} delay={0.1}>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                      <div className="w-2 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full mr-3"></div>
                      서비스
                    </h3>
                    <div className="space-y-3">
                      {[
                        { name: '웹사이트 개발', icon: 'fas fa-code' },
                        { name: 'E-Commerce', icon: 'fas fa-shopping-cart' },
                        { name: '모바일 앱', icon: 'fas fa-mobile-alt' },
                        { name: 'UI/UX 디자인', icon: 'fas fa-paint-brush' },
                        { name: 'SEO 최적화', icon: 'fas fa-search' },
                        { name: '웹 유지보수', icon: 'fas fa-tools' }
                      ].map((service, index) => (
                        <motion.div 
                          key={index}
                          className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer group"
                          whileHover={{ x: 5 }}
                        >
                          <i className={`${service.icon} text-purple-400 group-hover:text-purple-300 transition-colors`}></i>
                          <span className="text-sm">{service.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </ParallaxCard>

              {/* 업무 시간 */}
              <ParallaxCard speed={1.2}>
                <AnimatedSection animation={fadeInUp} delay={0.3}>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                      <div className="w-2 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full mr-3"></div>
                      업무 시간
                    </h3>
                    <div className="space-y-3">
                      {[
                        { day: '평일', time: '09:00 - 18:00', active: true },
                        { day: '토요일', time: '10:00 - 15:00', active: true },
                        { day: '점심시간', time: '12:00 - 13:00', active: false },
                        { day: '휴무일', time: '일요일, 공휴일', active: false }
                      ].map((schedule, index) => (
                        <motion.div 
                          key={index}
                          className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                          whileHover={{ scale: 1.02 }}
                        >
                          <span className={`font-medium text-sm ${schedule.active ? 'text-white' : 'text-red-400'}`}>
                            {schedule.day}
                          </span>
                          <span className="text-gray-300 text-sm">{schedule.time}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </ParallaxCard>

              {/* 소셜 미디어 & 정책 */}
              <ParallaxCard speed={1.5}>
                <AnimatedSection animation={fadeInUp} delay={0.4}>
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                      <div className="w-2 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full mr-3"></div>
                      소셜 미디어
                    </h3>
                    
                    {/* 소셜 미디어 */}
                    <div className="flex space-x-3">
                      {[
                        { icon: 'fab fa-instagram', href: '#', name: '인스타그램', color: 'from-pink-500 to-purple-500' },
                        { icon: 'fab fa-facebook', href: '#', name: '페이스북', color: 'from-blue-600 to-blue-700' },
                        { icon: 'fab fa-youtube', href: '#', name: '유튜브', color: 'from-red-500 to-red-600' },
                        { icon: 'fab fa-github', href: '#', name: '깃허브', color: 'from-gray-700 to-gray-800' }
                      ].map((social, index) => (
                        <motion.a
                          key={index}
                          href={social.href}
                          title={social.name}
                          className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <i className={`${social.icon} text-lg`}></i>
                        </motion.a>
                      ))}
                    </div>

                    {/* 정책 링크 */}
                    <div className="space-y-2">
                      {[
                        '개인정보처리방침', 
                        '이용약관', 
                        '개발팀소개'
                      ].map((item, index) => (
                        <motion.a
                          key={index}
                          href="#"
                          className="block text-gray-300 hover:text-purple-400 transition-colors duration-300 text-sm py-1"
                          whileHover={{ x: 5 }}
                        >
                          {item}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </ParallaxCard>
            </div>
          </div>
        </section>

        {/* 하단 풋터 */}
        <div className="border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <AnimatedSection animation={fadeInUp}>
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                
                {/* 저작권 정보 */}
                <motion.div 
                  className="text-center md:text-left"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-gray-400 text-sm">
                    © 2024 <span className="text-purple-400 font-semibold">Mungki</span>. All rights reserved.
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Made with ❤️ in Seoul, Korea
                  </p>
                </motion.div>
                
                {/* 인증 마크 */}
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className="flex items-center space-x-2 text-gray-400 text-xs"
                    whileHover={{ scale: 1.05 }}
                  >
                    <i className="fas fa-shield-alt text-green-400"></i>
                    <span>SSL 보안</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-2 text-gray-400 text-xs"
                    whileHover={{ scale: 1.05 }}
                  >
                    <i className="fas fa-mobile-alt text-blue-400"></i>
                    <span>모바일 최적화</span>
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 