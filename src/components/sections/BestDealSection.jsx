import { motion } from 'framer-motion'
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight, scaleIn } from '../animation/AnimatedSection'
import { ParallaxCard } from '../animation/ParallaxCard'

function BestDealSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation={fadeInUp}>
          <div className="text-center mb-12">
            <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
              | Our Services
            </h6>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight">
              맞춤형 웹 개발 솔루션
            </h2>
          </div>
        </AnimatedSection>

        {/* 서비스 분야 탭 */}
        <div className="mb-8">
          <div className="flex justify-center">
            <div className="flex space-x-4 bg-white rounded-lg p-2 shadow-lg">
              {['웹사이트', 'E-Commerce', '모바일앱'].map((tab, index) => (
                <motion.button
                  key={tab}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    index === 0 ? 'bg-purple-600 text-white' : 'text-gray-600 hover:text-purple-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <ParallaxCard speed={0.8}>
              <AnimatedSection animation={fadeInLeft}>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">웹사이트 개발 상세 정보</h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    고객의 비즈니스 목표를 정확히 분석하여 맞춤형 웹사이트를 개발합니다. 
                    최신 웹 기술과 검증된 개발 방법론으로 성과를 내는 웹사이트를 구축합니다.
                  </p>
                  <div className="space-y-4">
                    {[
                      { label: '개발 기간', value: '4-6주' },
                      { label: '기술 스택', value: 'React, Node.js' },
                      { label: '반응형 디자인', value: '포함' },
                      { label: '유지보수', value: '1년 무상' },
                      { label: '프로젝트 상담', value: '무료' }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        className="flex justify-between py-2 border-b border-gray-200"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className="text-gray-600">{item.label}</span>
                        <span className="font-medium text-purple-600">{item.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </ParallaxCard>
          </div>

          <div>
            <ParallaxCard speed={0.5}>
              <AnimatedSection animation={scaleIn}>
                <motion.div 
                  className="relative rounded-lg overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Mungki 웹 개발"
                    className="w-full h-96 object-cover"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h5 className="text-lg font-semibold">전문 웹 개발</h5>
                    <p className="text-sm opacity-90">맞춤형 솔루션</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            </ParallaxCard>
          </div>

          <div>
            <ParallaxCard speed={1.2}>
              <AnimatedSection animation={fadeInRight}>
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white p-8 rounded-lg shadow-lg">
                  <h4 className="text-xl font-semibold mb-6">개발 서비스 가격</h4>
                  <div className="space-y-4 mb-8">
                    {[
                      { type: '기업 홈페이지', price: '200만원~' },
                      { type: 'E-Commerce', price: '350만원~' },
                      { type: '모바일 앱', price: '300만원~' }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        className="flex justify-between py-2"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span>{item.type}</span>
                        <span className="font-medium">{item.price}</span>
                      </motion.div>
                    ))}
                  </div>
                  <motion.button
                    className="w-full bg-white text-purple-600 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fa fa-rocket mr-2"></i>
                    프로젝트 시작하기
                  </motion.button>
                </div>
              </AnimatedSection>
            </ParallaxCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BestDealSection 