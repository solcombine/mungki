import { AnimatedSection, StaggerContainer, StaggerItem, fadeInUp, fadeInLeft, fadeInRight, scaleIn } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard, FadeParallaxCard, MultiDirectionCard } from '../components/animation/ParallaxCard'
import { motion } from 'framer-motion'

function PropertyDetails() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <AnimatedSection 
        animation={fadeInUp}
        className="py-32 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-purple-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <nav className="text-sm mb-4">
            <a href="/" className="hover:text-purple-300 transition-colors duration-300">홈</a>
            <span className="mx-2">/</span>
            <span>Portfolio</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-black">Project Details</h1>
          <p className="text-xl mt-4 opacity-80 text-gray-600">모던 기업 홈페이지 개발 프로젝트</p>
        </div>
      </AnimatedSection>

      {/* Treatment Details Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-8 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-5">
              {/* Treatment Image */}
              <ParallaxCard speed={1.2}>
                <AnimatedSection animation={fadeInLeft} delay={0.2}>
                  <motion.div 
                    className="relative rounded-lg overflow-hidden mb-8"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                      alt="기업 홈페이지 프로젝트"
                      className="w-full h-96 object-cover"
                    />
                    <motion.div 
                      className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      웹사이트 개발
                    </motion.div>
                  </motion.div>
                </AnimatedSection>
              </ParallaxCard>

              {/* Treatment Info */}
              <FadeParallaxCard opacityRange={[0.7, 1]}>
                <AnimatedSection animation={fadeInLeft} delay={0.4}>
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      모던 기업 홈페이지 개발 프로젝트
                    </h2>
                    <div className="text-3xl font-bold text-purple-600 mb-6">200만원~</div>
                    
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600 leading-relaxed">
                        Mungki의 기업 홈페이지 개발 서비스는 클라이언트의 브랜드 아이덴티티를 
                        완벽하게 반영한 맞춤형 웹사이트를 제작합니다. 최신 웹 기술과 
                        사용자 경험 중심의 디자인으로 성과를 내는 웹사이트를 구축합니다.
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        단순한 정보 전달이 아닌, 비즈니스 목표 달성을 위한 
                        전략적 웹사이트 설계를 통해 온라인에서의 성공을 만들어드립니다.
                      </p>
                    </div>

                    {/* Project Features */}
                    <StaggerContainer>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">프로젝트 특징</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { icon: 'fa-clock', label: '개발 기간', value: '4-6주' },
                          { icon: 'fa-code', label: '기술 스택', value: 'React, Node.js' },
                          { icon: 'fa-mobile', label: '반응형', value: '모바일 최적화' },
                          { icon: 'fa-users', label: '개발팀', value: '전문 개발자 3명' },
                          { icon: 'fa-tools', label: '유지보수', value: '1년 무상' },
                          { icon: 'fa-chart-line', label: '성능 점수', value: '95점 이상' }
                        ].map((feature, index) => (
                          <StaggerItem key={index}>
                            <motion.div 
                              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-purple-500 transition-colors duration-300"
                              whileHover={{ scale: 1.05 }}
                            >
                              <i className={`fa ${feature.icon} text-purple-600`}></i>
                              <div>
                                <div className="text-sm text-gray-600">{feature.label}</div>
                                <div className="font-semibold text-gray-900">{feature.value}</div>
                              </div>
                            </motion.div>
                          </StaggerItem>
                        ))}
                      </div>
                    </StaggerContainer>

                    {/* Development Process */}
                    <div className="mt-8">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">개발 과정</h3>
                      <div className="space-y-3">
                        {[
                          { step: '1단계', title: '요구사항 분석', desc: '클라이언트 니즈 파악 및 프로젝트 범위 정의' },
                          { step: '2단계', title: '설계 및 기획', desc: '사용자 경험 설계 및 기술 아키텍처 구성' },
                          { step: '3단계', title: '개발 및 구현', desc: '최신 기술 스택을 활용한 웹사이트 개발' },
                          { step: '4단계', title: '테스트 및 배포', desc: '품질 검증 후 실서버 배포 및 운영 지원' }
                        ].map((process, index) => (
                          <motion.div 
                            key={index}
                            className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + (index * 0.1) }}
                          >
                            <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{process.title}</h4>
                              <p className="text-sm text-gray-600">{process.desc}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </FadeParallaxCard>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-3">
              {/* Treatment Package */}
              <div className="mb-8">
                <ScaleParallaxCard scaleRange={[0.95, 1.05]}>
                  <AnimatedSection animation={fadeInRight} delay={0.8}>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">프로젝트 패키지</h3>
                        <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                          추천
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-600">기본 개발</span>
                          <span className="font-semibold">200만원</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-600">디자인 작업</span>
                          <span className="font-semibold">80만원</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-600">반응형 최적화</span>
                          <span className="font-semibold">50만원</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-t-2 border-purple-100">
                          <span className="text-lg font-semibold text-gray-900">총 금액</span>
                          <span className="text-2xl font-bold text-purple-600">330만원</span>
                        </div>
                      </div>
                      <motion.button
                        className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <i className="fa fa-rocket mr-2"></i>
                        프로젝트 시작하기
                      </motion.button>
                    </div>
                  </AnimatedSection>
                </ScaleParallaxCard>
              </div>

              {/* Developer Info */}
              <div className="mt-8">
                <AnimatedSection animation={fadeInRight} delay={1.0}>
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">담당 개발자</h3>
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
                        alt="개발자"
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">김민수 팀장</h4>
                        <p className="text-sm text-gray-600">풀스택 개발자</p>
                        <p className="text-sm text-purple-600">웹 개발 전문</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>• 컴퓨터공학과 졸업</p>
                      <p>• React/Node.js 전문가</p>
                      <p>• 웹 개발 8년 경력</p>
                      <p>• 100+ 프로젝트 완료</p>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PropertyDetails 