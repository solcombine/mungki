import { motion } from 'framer-motion'
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard } from '../components/animation/ParallaxCard'

function EcommerceSolution() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <AnimatedSection 
        animation={fadeInUp}
        className="py-32 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              E-Commerce 솔루션
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              온라인 쇼핑몰 구축으로 당신의 비즈니스를 디지털 커머스 시장으로 확장시킵니다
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
                  전문적인 온라인 쇼핑몰 구축
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  안전하고 사용자 친화적인 E-Commerce 플랫폼을 구축합니다. 
                  결제 시스템부터 재고 관리까지 완벽한 온라인 비즈니스 솔루션을 제공합니다.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: 'fas fa-shopping-cart', title: '쇼핑카트 시스템', desc: '직관적인 구매 프로세스' },
                    { icon: 'fas fa-credit-card', title: '안전한 결제', desc: '다양한 결제 수단 지원' },
                    { icon: 'fas fa-boxes', title: '재고 관리', desc: '실시간 재고 추적 시스템' },
                    { icon: 'fas fa-chart-line', title: '판매 분석', desc: '상세한 매출 리포트' }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <i className={`${feature.icon} text-purple-600 text-lg`}></i>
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
                <h3 className="text-2xl font-bold text-gray-900 mb-6">구축 프로세스</h3>
                <div className="space-y-6">
                  {[
                    { step: '01', title: '비즈니스 분석', desc: '사업 모델 및 요구사항 분석' },
                    { step: '02', title: '시스템 설계', desc: 'DB 설계 및 아키텍처 구성' },
                    { step: '03', title: '개발 & 통합', desc: '쇼핑몰 개발 및 시스템 연동' },
                    { step: '04', title: '테스트 & 보안', desc: '결제 테스트 및 보안 강화' },
                    { step: '05', title: '런칭 & 운영', desc: '서비스 런칭 및 지속 관리' }
                  ].map((process, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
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

      {/* 핵심 기능 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">E-Commerce 핵심 기능</h2>
              <p className="text-gray-600">성공적인 온라인 비즈니스를 위한 필수 기능들을 제공합니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '상품 관리 시스템',
                icon: 'fas fa-box',
                features: ['상품 등록/수정', '카테고리 관리', '옵션/변형 관리', '이미지 갤러리', '재고 추적', 'SEO 최적화'],
                color: 'blue'
              },
              {
                title: '주문 관리 시스템',
                icon: 'fas fa-clipboard-list',
                features: ['주문 처리', '배송 관리', '주문 상태 추적', '반품/교환', '주문 통계', '알림 시스템'],
                color: 'green'
              },
              {
                title: '결제 시스템',
                icon: 'fas fa-credit-card',
                features: ['신용카드 결제', '계좌이체', '무통장입금', '간편결제', 'PG사 연동', '보안 인증'],
                color: 'purple'
              },
              {
                title: '회원 관리',
                icon: 'fas fa-users',
                features: ['회원가입/로그인', '마이페이지', '적립금 관리', '쿠폰 시스템', '등급 관리', 'SNS 연동'],
                color: 'red'
              },
              {
                title: '마케팅 도구',
                icon: 'fas fa-bullhorn',
                features: ['할인 쿠폰', '이벤트 관리', '추천 상품', '리뷰 시스템', '위시리스트', '알림 메시지'],
                color: 'yellow'
              },
              {
                title: '분석 & 리포트',
                icon: 'fas fa-chart-bar',
                features: ['매출 분석', '방문자 통계', '상품 분석', '고객 분석', '트렌드 리포트', 'KPI 대시보드'],
                color: 'indigo'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`w-12 h-12 mb-4 rounded-lg bg-${feature.color}-100 flex items-center justify-center`}>
                  <i className={`${feature.icon} text-${feature.color}-600 text-xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <div className="space-y-2">
                  {feature.features.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-check text-green-500 mr-2"></i>
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 플랫폼 & 기술 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">지원 플랫폼 & 기술</h2>
              <p className="text-gray-600">다양한 E-Commerce 플랫폼과 최신 기술을 활용합니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                category: '오픈소스 플랫폼',
                icon: 'fas fa-code',
                platforms: ['WooCommerce', 'Magento', 'OpenCart', 'PrestaShop'],
                color: 'blue'
              },
              {
                category: '클라우드 솔루션',
                icon: 'fas fa-cloud',
                platforms: ['Shopify', 'BigCommerce', 'Squarespace', 'Wix'],
                color: 'green'
              },
              {
                category: '커스텀 개발',
                icon: 'fas fa-cogs',
                platforms: ['Laravel', 'Django', 'Node.js', 'React'],
                color: 'purple'
              },
              {
                category: '결제 & 배송',
                icon: 'fas fa-truck',
                platforms: ['KG이니시스', '토스페이먼츠', '네이버페이', '택배사 API'],
                color: 'red'
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg text-center"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${tech.color}-100 flex items-center justify-center`}>
                  <i className={`${tech.icon} text-${tech.color}-600 text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{tech.category}</h3>
                <div className="space-y-2">
                  {tech.platforms.map((platform, platformIndex) => (
                    <span key={platformIndex} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mr-1 mb-2">
                      {platform}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 성공 사례 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">E-Commerce 성공 사례</h2>
              <p className="text-gray-600">다양한 업종의 온라인 쇼핑몰 구축 경험을 보유하고 있습니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: '패션 쇼핑몰',
                category: '의류/패션',
                image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['size 옵션 관리', '스타일링 추천', '시즌별 상품 관리', '브랜드 필터링'],
                stats: { products: '2,000+', sales: '월 5천만원', users: '10,000+' }
              },
              {
                title: '전자제품 몰',
                category: '가전/전자',
                image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['상품 비교 기능', '기술 사양 표시', 'A/S 관리', '리뷰 시스템'],
                stats: { products: '1,500+', sales: '월 8천만원', users: '15,000+' }
              },
              {
                title: '식품 쇼핑몰',
                category: '식품/건강',
                image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                features: ['유통기한 관리', '냉장/냉동 배송', '정기 주문', '영양 정보'],
                stats: { products: '800+', sales: '월 3천만원', users: '8,000+' }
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
                  <div className="text-sm text-purple-600 font-medium mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{project.title}</h3>
                  
                  <div className="space-y-2 mb-6">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <i className="fas fa-check text-green-500 mr-2"></i>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{project.stats.products}</div>
                      <div className="text-xs text-gray-500">상품 수</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{project.stats.sales}</div>
                      <div className="text-xs text-gray-500">매출</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{project.stats.users}</div>
                      <div className="text-xs text-gray-500">회원 수</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-6">
              온라인 비즈니스를 시작할 때입니다
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              전문적인 E-Commerce 솔루션으로 성공적인 온라인 쇼핑몰을 구축하세요
            </p>
            <motion.button
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              쇼핑몰 구축 상담받기
            </motion.button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default EcommerceSolution 