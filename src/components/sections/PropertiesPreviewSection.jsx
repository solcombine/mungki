import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnimatedSection, AnimatedCard, fadeInUp } from '../animation/AnimatedSection'
import { ConfigurableParallaxCard } from '../animation/ParallaxCard'

function PropertiesPreviewSection() {
  const [showAll, setShowAll] = useState(false)
  
  const portfolios = [
    {
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'E-Commerce',
      tech: 'React, Node.js',
      title: '모던 온라인 스토어',
      specs: { duration: '6주', features: '결제시스템', responsive: '모바일 최적화', maintenance: '1년 무상', hosting: '포함' }
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Corporate',
      tech: 'Next.js, Tailwind',
      title: '기업 홈페이지 리뉴얼',
      specs: { duration: '4주', features: 'CMS 관리', responsive: '반응형 디자인', maintenance: '6개월 무상', hosting: '포함' }
    },
    {
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Portfolio',
      tech: 'Vue.js, GSAP',
      title: '크리에이티브 포트폴리오',
      specs: { duration: '3주', features: '인터랙티브 UI', responsive: '애니메이션', maintenance: '3개월 무상', hosting: '포함' }
    },
    {
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Healthcare',
      tech: 'React Native, Firebase',
      title: '의료진 예약 시스템',
      specs: { duration: '8주', features: '예약관리', responsive: '모바일 앱', maintenance: '1년 무상', hosting: '클라우드' }
    },
    {
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Education',
      tech: 'Laravel, MySQL',
      title: '온라인 교육 플랫폼',
      specs: { duration: '10주', features: '동영상 스트리밍', responsive: '학습관리', maintenance: '1년 무상', hosting: '포함' }
    },
    {
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Restaurant',
      tech: 'WordPress, WooCommerce',
      title: '레스토랑 주문 시스템',
      specs: { duration: '5주', features: '온라인 주문', responsive: '테이블 예약', maintenance: '6개월 무상', hosting: '포함' }
    },
    {
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Real Estate',
      tech: 'Angular, Express',
      title: '부동산 중개 플랫폼',
      specs: { duration: '12주', features: '매물검색', responsive: '지도연동', maintenance: '1년 무상', hosting: '클라우드' }
    },
    {
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Fintech',
      tech: 'Flutter, Django',
      title: '금융 서비스 앱',
      specs: { duration: '16주', features: '보안인증', responsive: '크로스플랫폼', maintenance: '2년 무상', hosting: '보안서버' }
    },
    {
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Travel',
      tech: 'Nuxt.js, Strapi',
      title: '여행 예약 플랫폼',
      specs: { duration: '14주', features: '실시간 예약', responsive: 'PWA 지원', maintenance: '1년 무상', hosting: '글로벌 CDN' }
    }
  ]

  const displayedPortfolios = showAll ? portfolios : portfolios.slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation={fadeInUp}>
          <div className="text-center mb-12">
            <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
              | Recent Projects
            </h6>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight">
              Mungki의 최신 프로젝트
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {displayedPortfolios.map((portfolio, index) => (
            <ConfigurableParallaxCard key={index} sectionName="propertiesCards">
              <AnimatedCard 
                delay={index * 0.2}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative group">
                  <motion.img 
                    src={portfolio.image} 
                    alt={portfolio.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <motion.div 
                    className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: (index * 0.2) + 0.5, duration: 0.3 }}
                  >
                    {portfolio.category}
                  </motion.div>
                </div>
                <div className="p-6">
                  <motion.h3 
                    className="text-2xl font-bold text-purple-600 mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: (index * 0.2) + 0.3 }}
                  >
                    {portfolio.tech}
                  </motion.h3>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">{portfolio.title}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-6">
                    <div>개발 기간: <span className="font-medium text-purple-600">{portfolio.specs.duration}</span></div>
                    <div>주요 기능: <span className="font-medium text-purple-600">{portfolio.specs.features}</span></div>
                    <div>특징: <span className="font-medium text-purple-600">{portfolio.specs.responsive}</span></div>
                    <div>유지보수: <span className="font-medium text-purple-600">{portfolio.specs.maintenance}</span></div>
                    <div className="col-span-2">호스팅: <span className="font-medium text-purple-600">{portfolio.specs.hosting}</span></div>
                  </div>
                  <motion.button
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    프로젝트 상세보기
                  </motion.button>
                </div>
              </AnimatedCard>
            </ConfigurableParallaxCard>
          ))}
        </div>

        {/* 더보기/접기 버튼 */}
        <AnimatedSection animation={fadeInUp} delay={0.5}>
          <div className="text-center">
            <motion.button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {showAll ? (
                <>
                  <i className="fas fa-chevron-up mr-2"></i>
                  포트폴리오 접기
                </>
              ) : (
                <>
                  <i className="fas fa-chevron-down mr-2"></i>
                  더 많은 프로젝트 보기 ({portfolios.length - 3}개 더)
                </>
              )}
            </motion.button>
            
            {/* 프로젝트 통계 */}
            <div className="mt-8 flex justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                <span>총 <span className="font-semibold text-purple-600">{portfolios.length}개</span> 프로젝트</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <span><span className="font-semibold text-green-600">9개</span> 업종 경험</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <span><span className="font-semibold text-blue-600">100%</span> 성공률</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default PropertiesPreviewSection 