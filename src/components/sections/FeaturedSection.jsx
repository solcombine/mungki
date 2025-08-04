import { motion } from 'framer-motion'
import { AnimatedSection, StaggerContainer, StaggerItem, fadeInLeft, fadeInRight, scaleIn } from '../animation/AnimatedSection'
import { ParallaxCard, LayeredParallaxCard, StaggeredParallaxCard, SeparatedParallaxCard } from '../animation/ParallaxCard'
import { RevealWrapper } from '../animation/RevealWrapper'

function FeaturedSection() {
  // JB금융그룹 스타일 패럴렉스 설정
  const jbStyleSettings = {
    imageCard: {
      backgroundSpeed: 0.4,
      contentSpeed: 0.7
    },
    textCard: {
      staggerIndex: 1,
      baseSpeed: 0.5
    },
    infoCard: {
      textSpeed: 0.6,
      imageSpeed: 0.9
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 첫 번째 카드 - 웹 개발 작업 공간 */}
          <div className="lg:col-span-4">
            <ParallaxCard speed={0.5}>
              <RevealWrapper animation="fadeInLeft" delay={100}>
                <AnimatedSection animation={fadeInLeft}>
                  <motion.div 
                    className="relative rounded-lg overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-80 flex items-center justify-center relative">
                      {/* 코드 에디터 모습 재현 */}
                      <div className="bg-gray-900 rounded-lg p-4 m-4 w-full h-full relative overflow-hidden">
                        <div className="flex gap-2 mb-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <div className="space-y-2 text-xs font-mono">
                          <div className="text-purple-400">&lt;div className="hero"&gt;</div>
                          <div className="text-blue-400 ml-4">&lt;h1&gt;Mungki&lt;/h1&gt;</div>
                          <div className="text-green-400 ml-4">&lt;p&gt;Creative Web Solutions&lt;/p&gt;</div>
                          <div className="text-purple-400">&lt;/div&gt;</div>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </AnimatedSection>
              </RevealWrapper>
            </ParallaxCard>
          </div>
          
          {/* 두 번째 카드 - 서비스 소개 섹션 */}
          <div className="lg:col-span-5">
            <ParallaxCard speed={0.3}>
              <RevealWrapper animation="jbFadeInUp" delay={200}>
                <AnimatedSection animation={fadeInRight}>
                  <div className="section-heading mb-8">
                    <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
                      | Web Development
                    </h6>
                    <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight">
                      Your Vision, <em className="text-purple-600">Our Code</em>
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Mungki는 최신 웹 기술과 창의적인 디자인으로 당신의 비즈니스를 온라인에서 빛나게 합니다. 
                    반응형 웹사이트부터 복잡한 웹 애플리케이션까지, 모든 프로젝트를 완벽하게 구현합니다.
                  </p>
                  
                  {/* 서비스 문의 */}
                  <div className="space-y-4">
                    <motion.div 
                      className="border-b border-gray-200"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button className="w-full text-left py-4 flex justify-between items-center font-medium text-gray-900 hover:text-purple-600 transition-colors duration-300">
                        <span>어떤 기술 스택을 사용하나요?</span>
                        <i className="fa fa-angle-down"></i>
                      </button>
                    </motion.div>
                    <motion.div 
                      className="border-b border-gray-200"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button className="w-full text-left py-4 flex justify-between items-center font-medium text-gray-900 hover:text-purple-600 transition-colors duration-300">
                        <span>프로젝트 기간은 얼마나 걸리나요?</span>
                        <i className="fa fa-angle-down"></i>
                      </button>
                    </motion.div>
                  </div>
                </AnimatedSection>
              </RevealWrapper>
            </ParallaxCard>
          </div>

          {/* 세 번째 카드 - 서비스 특징 섹션 */}
          <div className="lg:col-span-3">
            <ParallaxCard speed={0.7}>
              <RevealWrapper animation="scaleIn" delay={400}>
                <AnimatedSection animation={scaleIn}>
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6">
                    <StaggerContainer>
                      <div className="space-y-6">
                        {[
                          { icon: '⚡', title: '빠른 개발', subtitle: '효율적인 워크플로우' },
                          { icon: '🎨', title: '모던 디자인', subtitle: '트렌디한 UI/UX' },
                          { icon: '💰', title: '합리적 가격', subtitle: '투명한 견적 시스템' },
                          { icon: '🔧', title: '유지보수', subtitle: '지속적인 기술 지원' }
                        ].map((item, index) => (
                          <StaggerItem key={index}>
                            <motion.div 
                              className="flex items-center gap-4"
                              whileHover={{ scale: 1.05, x: 10 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="text-3xl">
                                {item.icon}
                              </div>
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                                <span className="text-sm text-gray-600">{item.subtitle}</span>
                              </div>
                            </motion.div>
                          </StaggerItem>
                        ))}
                      </div>
                    </StaggerContainer>
                  </div>
                </AnimatedSection>
              </RevealWrapper>
            </ParallaxCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedSection 