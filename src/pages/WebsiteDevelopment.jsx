import { motion } from 'framer-motion'
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard } from '../components/animation/ParallaxCard'

function WebsiteDevelopment() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <AnimatedSection 
        animation={fadeInUp}
        className="py-32 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              웹사이트 개발
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              반응형 웹사이트 제작으로 당신의 비즈니스를 디지털 세상에 완벽하게 구현합니다
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* 서비스 개요 */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation={fadeInLeft}>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  전문적인 웹사이트 개발 서비스
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  최신 웹 기술과 트렌드를 반영한 반응형 웹사이트를 제작합니다. 
                  사용자 경험을 최우선으로 고려하여 직관적이고 아름다운 웹사이트를 구현합니다.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: 'fas fa-mobile-alt', title: '반응형 디자인', desc: 'PC, 태블릿, 모바일 최적화' },
                    { icon: 'fas fa-bolt', title: '빠른 로딩', desc: '성능 최적화로 빠른 속도' },
                    { icon: 'fas fa-search', title: 'SEO 최적화', desc: '검색엔진 상위 노출' },
                    { icon: 'fas fa-shield-alt', title: '보안 강화', desc: '안전한 웹사이트 구축' }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <i className={`${feature.icon} text-blue-600 text-lg`}></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation={fadeInRight}>
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">개발 프로세스</h3>
                <div className="space-y-6">
                  {[
                    { step: '01', title: '요구사항 분석', desc: '비즈니스 목표와 요구사항 파악' },
                    { step: '02', title: '기획 & 설계', desc: 'UI/UX 설계 및 기능 정의' },
                    { step: '03', title: '개발 & 구현', desc: '최신 기술로 웹사이트 개발' },
                    { step: '04', title: '테스트 & 배포', desc: '품질 검증 후 서비스 런칭' },
                    { step: '05', title: '유지보수', desc: '지속적인 관리 및 업데이트' }
                  ].map((process, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {process.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{process.title}</h4>
                        <p className="text-sm text-gray-600">{process.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 기술 스택 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">사용 기술</h2>
              <p className="text-gray-600">최신 웹 기술로 안정적이고 확장 가능한 웹사이트를 구축합니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: 'React', icon: 'fab fa-react', color: 'text-blue-500' },
              { name: 'Vue.js', icon: 'fab fa-vuejs', color: 'text-green-500' },
              { name: 'Angular', icon: 'fab fa-angular', color: 'text-red-500' },
              { name: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-600' },
              { name: 'PHP', icon: 'fab fa-php', color: 'text-purple-600' },
              { name: 'WordPress', icon: 'fab fa-wordpress', color: 'text-blue-600' }
            ].map((tech, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-50 rounded-lg flex items-center justify-center">
                  <i className={`${tech.icon} text-3xl ${tech.color}`}></i>
                </div>
                <h4 className="font-medium text-gray-900">{tech.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 포트폴리오 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">웹사이트 개발 포트폴리오</h2>
              <p className="text-gray-600">다양한 업종의 웹사이트 개발 경험을 보유하고 있습니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: '기업 홈페이지', 
                category: '코퍼레이트', 
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['반응형 디자인', 'CMS 구축', 'SEO 최적화']
              },
              { 
                title: '온라인 쇼핑몰', 
                category: 'E-Commerce', 
                image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['결제 시스템', '상품 관리', '주문 관리']
              },
              { 
                title: '포트폴리오 사이트', 
                category: '개인/작가', 
                image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['갤러리 시스템', '블로그', '연락처 폼']
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}></div>
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-medium mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{project.title}</h3>
                  <div className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <i className="fas fa-check text-green-500 mr-2"></i>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-6">
              프로젝트를 시작할 준비가 되셨나요?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              전문적인 웹사이트 개발 서비스로 당신의 비즈니스를 성공으로 이끌어드립니다
            </p>
            <motion.button
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              무료 상담 신청하기
            </motion.button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default WebsiteDevelopment 