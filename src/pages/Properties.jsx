import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedSection, StaggerContainer, StaggerItem, AnimatedCard, fadeInUp, fadeInLeft, fadeInRight, scaleIn, slideUpCard } from '../components/animation/AnimatedSection'
import { ParallaxCard } from '../components/animation/ParallaxCard'

function Properties() {
  const [activeFilter, setActiveFilter] = useState('전체')
  const [currentPage, setCurrentPage] = useState(1)

  const filters = ['전체', '웹사이트', '모바일앱', 'E-Commerce', '포트폴리오']
  
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: '웹사이트',
      type: '웹사이트',
      price: '200만원~',
      title: '모던 기업 홈페이지',
      specs: { duration: '4-6주', tech: 'React, Node.js', responsive: '모바일 최적화', maintenance: '1년 무상', result: '성능 95점' }
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'E-Commerce',
      type: 'E-Commerce',
      price: '350만원~',
      title: '프리미엄 온라인 스토어',
      specs: { duration: '6-8주', tech: 'Next.js, Shopify', responsive: '반응형 디자인', maintenance: '2년 무상', result: '전환율 3.2%' }
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: '포트폴리오',
      type: '포트폴리오',
      price: '150만원~',
      title: '아티스트 포트폴리오 사이트',
      specs: { duration: '3-4주', tech: 'Vue.js, GSAP', responsive: '인터랙티브 UI', maintenance: '6개월 무상', result: '사용성 98점' }
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: '모바일앱',
      type: '모바일앱',
      price: '300만원~',
      title: '음식 배달 앱',
      specs: { duration: '8-10주', tech: 'React Native', responsive: 'iOS/Android', maintenance: '1년 무상', result: '다운로드 50K+' }
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: '웹사이트',
      type: '웹사이트',
      price: '400만원~',
      title: '부동산 검색 플랫폼',
      specs: { duration: '10-12주', tech: 'Angular, Spring', responsive: '지도 연동', maintenance: '2년 무상', result: '월 방문자 100K+' }
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'E-Commerce',
      type: 'E-Commerce',
      price: '500만원~',
      title: '다중 판매자 마켓플레이스',
      specs: { duration: '12-16주', tech: 'Laravel, MySQL', responsive: '관리자 패널', maintenance: '3년 무상', result: '거래액 10억+' }
    }
  ]

  const filteredProjects = activeFilter === '전체' 
    ? projects 
    : projects.filter(project => project.type === activeFilter)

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
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-purple-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.nav 
            className="text-sm mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a href="/" className="hover:text-purple-300 transition-colors duration-300">홈</a>
            <span className="mx-2">/</span>
            <span>Services</span>
          </motion.nav>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p 
            className="text-xl mt-4 opacity-80 text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Mungki의 전문 웹 개발 서비스를 만나보세요
          </motion.p>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-3">
                | Our Services
              </h6>
              <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight mb-4">
                맞춤형 웹 개발 솔루션
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                고객의 비즈니스 목표에 맞는 전문적인 웹 개발 서비스를 제공합니다
              </p>
            </div>
          </AnimatedSection>

          {/* Filter Tabs */}
          <AnimatedSection animation={fadeInUp} delay={0.2}>
            <div className="flex justify-center mb-16">
              <div className="flex flex-wrap justify-center gap-3 bg-white rounded-xl p-3 shadow-lg border border-gray-100">
                {filters.map((filter) => (
                  <motion.button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeFilter === filter 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' 
                        : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    layout
                  >
                    {filter}
                  </motion.button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Projects Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {filteredProjects.map((project, index) => (
              <ParallaxCard key={project.id} speed={1.2}>
                <AnimatedCard
                  delay={index * 0.1}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-purple-100 transition-all duration-300 border border-gray-100"
                >
                                      <div className="relative group">
                    <motion.img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <motion.div 
                      className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: (index * 0.1) + 0.3 }}
                    >
                      {project.category}
                    </motion.div>
                    <motion.div
                      className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <i className="fa fa-star text-purple-600"></i>
                    </motion.div>
                  </div>
                  
                  <div className="p-8">
                    <motion.h3 
                      className="text-2xl font-bold text-purple-600 mb-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: (index * 0.1) + 0.2 }}
                    >
                      {project.price}
                    </motion.h3>
                    <h4 className="text-lg font-semibold text-gray-900 mb-6 line-clamp-2">
                      {project.title}
                    </h4>
                    
                    {/* Project Specs */}
                    <div className="grid grid-cols-1 gap-3 text-sm text-gray-600 mb-8">
                      {Object.entries(project.specs).map(([key, value], specIndex) => (
                        <motion.div 
                          key={key}
                          className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.1) + (specIndex * 0.05) + 0.4 }}
                        >
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className={`fa ${
                              key === 'duration' ? 'fa-clock' :
                              key === 'tech' ? 'fa-code' :
                              key === 'responsive' ? 'fa-mobile' :
                              key === 'maintenance' ? 'fa-tools' :
                              key === 'result' ? 'fa-chart-line' : 'fa-info'
                            } text-purple-600 text-sm`}></i>
                          </div>
                          <div className="flex-1">
                            <span className="block text-xs text-gray-500 uppercase tracking-wide">
                              {key === 'duration' ? '기간' :
                               key === 'tech' ? '기술' :
                               key === 'responsive' ? '특징' :
                               key === 'maintenance' ? '유지보수' :
                               key === 'result' ? '성과' : key}
                            </span>
                            <span className="text-purple-600 font-semibold">{value}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <motion.button
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      프로젝트 상세보기
                    </motion.button>
                  </div>
                </AnimatedCard>
              </ParallaxCard>
            ))}
          </div>

          {/* CTA Section */}
          <AnimatedSection animation={fadeInUp} delay={0.6}>
            <div className="mt-32 text-center">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white shadow-2xl">
                <h3 className="text-3xl font-bold mb-6">프로젝트를 시작할 준비가 되셨나요?</h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Mungki와 함께 당신의 아이디어를 멋진 웹사이트로 만들어보세요
                </p>
                <motion.button
                  className="bg-white text-purple-600 px-10 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  무료 상담 신청하기
                </motion.button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default Properties 