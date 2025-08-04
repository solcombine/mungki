// Section Components
import {
  Preloader,
  HeroSection,
  FeaturedSection,
  VideoSection,
  FunFactsSection,
  BestDealSection,
  PropertiesPreviewSection
} from '../components/sections'
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard } from '../components/animation/ParallaxCard'
import { motion } from 'framer-motion'

function Home() {
  return (
    <>
      {/* Preloader */}
      <Preloader />

      {/* Main Banner */}
      <section id="home" className="min-h-screen">
        <HeroSection />
      </section>

      {/* Featured Section */}
      <section id="services" className="py-20">
        <FeaturedSection />
      </section>

      {/* Video Section */}
      <div className="py-10">
        <VideoSection />
      </div>

      {/* Fun Facts Section */}
      <section className="py-20">
        <FunFactsSection />
      </section>

      {/* Best Deal Section */}
      <section className="py-20">
        <BestDealSection />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
                | About Mungki
              </h6>
              <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight">
                창의적인 웹 솔루션으로 성공을 만들어갑니다
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* 왼쪽: 회사 소개 */}
            <div>
              <AnimatedSection animation={fadeInLeft}>
                <div className="space-y-8">
                  <div className="bg-white rounded-xl p-8 shadow-lg">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-building text-purple-600 text-xl"></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">회사 소개</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      Mungki는 최신 웹 기술과 창의적인 디자인으로 고객의 비즈니스 성공을 돕는 전문 개발팀입니다. 
                      고객 만족을 최우선으로 하며, 혁신적인 솔루션을 제공합니다.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-8 shadow-lg">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-users text-blue-600 text-xl"></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">전문가 팀</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      경험 많은 개발자와 디자이너들로 구성된 팀이 프로젝트의 기획부터 완성까지 
                      체계적이고 전문적인 서비스를 제공합니다.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* 오른쪽: 비전 & 통계 */}
            <div>
              <AnimatedSection animation={fadeInRight}>
                <div className="space-y-8">
                  <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-8 text-white">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-bullseye text-white text-xl"></i>
                      </div>
                      <h3 className="text-xl font-bold">비전 & 미션</h3>
                    </div>
                    <p className="text-white/90 leading-relaxed mb-6">
                      디지털 혁신을 통해 고객의 성공을 이끌어내고, 
                      웹 기술로 더 나은 미래를 만들어가겠습니다.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-300">100+</div>
                        <div className="text-sm text-white/80">완료 프로젝트</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-300">5년</div>
                        <div className="text-sm text-white/80">개발 경험</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-8 shadow-lg">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-history text-green-600 text-xl"></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">성장 과정</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-600 rounded-full mr-4"></div>
                        <span className="text-gray-600">2019년 - 개발팀 시작</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-600 rounded-full mr-4"></div>
                        <span className="text-gray-600">2021년 - 전문 개발사 설립</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-600 rounded-full mr-4"></div>
                        <span className="text-gray-600">2024년 - 100+ 프로젝트 완료</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>

          {/* 핵심 가치 */}
          <AnimatedSection animation={fadeInUp} delay={0.5}>
            <div className="mt-20">
              <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">
                Mungki의 핵심 가치
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: 'fas fa-lightbulb',
                    title: '혁신',
                    description: '최신 기술과 창의적 아이디어로 혁신적인 솔루션을 제공합니다.',
                    color: 'from-yellow-400 to-orange-500'
                  },
                  {
                    icon: 'fas fa-handshake',
                    title: '신뢰',
                    description: '투명한 소통과 약속 이행으로 고객과의 신뢰를 구축합니다.',
                    color: 'from-blue-400 to-purple-500'
                  },
                  {
                    icon: 'fas fa-chart-line',
                    title: '성장',
                    description: '고객의 성공과 함께 지속적인 성장을 추구합니다.',
                    color: 'from-green-400 to-teal-500'
                  }
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-lg text-center"
                    whileHover={{ y: -5 }}
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center`}>
                      <i className={`${value.icon} text-white text-xl`}></i>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Properties Preview */}
      <section id="portfolio" className="py-20">
        <PropertiesPreviewSection />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
                | Contact Us
              </h6>
              <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight mb-4">
                프로젝트 상담 신청
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                아이디어를 현실로 만들어보세요. 전문 상담을 통해 최적의 솔루션을 제안해드립니다.
              </p>
            </div>
          </AnimatedSection>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Contact Methods */}
            <AnimatedSection animation={fadeInLeft}>
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">연락 방법</h3>
                  <div className="space-y-4">
                    {[
                      {
                        icon: 'fas fa-envelope',
                        title: '이메일 상담',
                        content: '24시간 언제든 문의 가능',
                        info: '이메일 주소 준비 중',
                        color: 'blue'
                      },
                      {
                        icon: 'fas fa-phone',
                        title: '전화 상담',
                        content: '평일 09:00 - 18:00',
                        info: '연락처 준비 중',
                        color: 'green'
                      },
                      {
                        icon: 'fas fa-map-marker-alt',
                        title: '방문 상담',
                        content: '사전 예약 후 방문 가능',
                        info: '서울시 강남구',
                        color: 'purple'
                      }
                    ].map((contact, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
                        whileHover={{ y: -2 }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className={`w-12 h-12 rounded-lg bg-${contact.color}-100 flex items-center justify-center flex-shrink-0`}>
                          <i className={`${contact.icon} text-${contact.color}-600 text-lg`}></i>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{contact.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{contact.content}</p>
                          <p className="text-sm font-medium text-gray-800">{contact.info}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Service Features */}
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">🎯 서비스 특징</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: '⚡', text: '빠른 응답' },
                      { icon: '🛡️', text: '안전한 거래' },
                      { icon: '📞', text: '지속 지원' },
                      { icon: '🏆', text: '품질 보장' }
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="text-lg">{feature.icon}</span>
                        <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Right: CTA Card */}
            <AnimatedSection animation={fadeInRight}>
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-rocket text-white text-2xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    프로젝트를 시작하세요
                  </h3>
                  <p className="text-gray-600">
                    무료 상담을 통해 프로젝트의 가능성을 확인해보세요
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-gray-50 rounded-xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">100+</div>
                    <div className="text-xs text-gray-500">완료 프로젝트</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">5년</div>
                    <div className="text-xs text-gray-500">개발 경험</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">24H</div>
                    <div className="text-xs text-gray-500">빠른 응답</div>
                  </div>
                </div>

                {/* Process Steps */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">🚀 간단한 진행 과정</h4>
                  <div className="space-y-3">
                    {[
                      '상담 신청 및 요구사항 논의',
                      '프로젝트 계획 및 견적 제안',
                      '계약 체결 및 개발 시작',
                      '완료 및 지속적인 지원'
                    ].map((step, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center text-xs font-bold text-purple-600">
                          {index + 1}
                        </div>
                        <span className="text-sm text-gray-600">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="text-center">
                  <motion.button
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg mb-4"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <i className="fas fa-paper-plane mr-2"></i>
                    무료 상담 신청하기
                  </motion.button>
                  <p className="text-xs text-gray-500">
                    💬 상담료는 무료이며, 부담 없이 연락 주세요
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Bottom Info */}
          <AnimatedSection animation={fadeInUp} delay={0.3}>
            <div className="mt-16 text-center">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-4xl mx-auto">
                <h4 className="font-bold text-gray-900 mb-3">🤝 상담 안내</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  프로젝트의 규모와 복잡도에 관계없이 전문적인 상담을 제공합니다. 
                  아이디어 단계부터 구체적인 요구사항까지, 모든 단계에서 최적의 솔루션을 제안해드립니다.
                  <span className="font-medium text-purple-600"> 상담은 언제나 무료</span>이니 부담 없이 연락해주세요.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}

export default Home 