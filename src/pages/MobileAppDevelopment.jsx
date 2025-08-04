import { motion } from 'framer-motion'
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard } from '../components/animation/ParallaxCard'

function MobileAppDevelopment() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <AnimatedSection 
        animation={fadeInUp}
        className="py-32 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-blue-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              모바일 앱 개발
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              iOS/Android 네이티브 앱으로 사용자에게 최고의 모바일 경험을 제공합니다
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
                  네이티브 모바일 앱 개발
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  iOS와 Android 플랫폼에 최적화된 네이티브 앱을 개발합니다. 
                  뛰어난 성능과 사용자 경험을 제공하는 고품질 모바일 애플리케이션을 구현합니다.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: 'fab fa-apple', title: 'iOS 개발', desc: 'Swift, Objective-C' },
                    { icon: 'fab fa-android', title: 'Android 개발', desc: 'Kotlin, Java' },
                    { icon: 'fas fa-sync-alt', title: '크로스 플랫폼', desc: 'React Native, Flutter' },
                    { icon: 'fas fa-cloud', title: '백엔드 연동', desc: 'API 개발 및 연동' }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className={`${feature.icon} text-green-600 text-lg`}></i>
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
                <h3 className="text-2xl font-bold text-gray-900 mb-6">앱 개발 과정</h3>
                <div className="space-y-6">
                  {[
                    { step: '01', title: '컨셉 & 기획', desc: '앱 아이디어 구체화 및 기능 정의' },
                    { step: '02', title: 'UI/UX 설계', desc: '사용자 중심의 인터페이스 설계' },
                    { step: '03', title: '개발 & 구현', desc: '네이티브 또는 크로스 플랫폼 개발' },
                    { step: '04', title: '테스트 & 배포', desc: '품질 검증 및 스토어 등록' },
                    { step: '05', title: '운영 & 업데이트', desc: '지속적인 관리 및 기능 개선' }
                  ].map((process, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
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

      {/* 플랫폼 & 기술 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">지원 플랫폼 & 기술</h2>
              <p className="text-gray-600">다양한 플랫폼과 최신 기술로 최적의 모바일 앱을 제작합니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'iOS 개발',
                icon: 'fab fa-apple',
                color: 'from-gray-700 to-black',
                technologies: ['Swift', 'Objective-C', 'Xcode', 'Core Data', 'UIKit', 'SwiftUI']
              },
              {
                title: 'Android 개발',
                icon: 'fab fa-android',
                color: 'from-green-500 to-green-700',
                technologies: ['Kotlin', 'Java', 'Android Studio', 'Room', 'Jetpack Compose', 'Material Design']
              },
              {
                title: '크로스 플랫폼',
                icon: 'fas fa-sync-alt',
                color: 'from-blue-500 to-purple-600',
                technologies: ['React Native', 'Flutter', 'Expo', 'Xamarin', 'Ionic', 'Cordova']
              }
            ].map((platform, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg text-center"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${platform.color} flex items-center justify-center`}>
                  <i className={`${platform.icon} text-3xl text-white`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{platform.title}</h3>
                <div className="space-y-2">
                  {platform.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 앱 유형별 서비스 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation={fadeInUp}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">앱 유형별 전문 서비스</h2>
              <p className="text-gray-600">다양한 분야의 모바일 앱 개발 경험을 보유하고 있습니다</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '비즈니스 앱',
                icon: 'fas fa-briefcase',
                description: '업무 효율성을 높이는 기업용 애플리케이션',
                features: ['업무 관리', '팀 협업', '데이터 분석', 'CRM 연동'],
                color: 'blue'
              },
              {
                title: 'E-Commerce 앱',
                icon: 'fas fa-shopping-bag',
                description: '온라인 쇼핑을 위한 커머스 애플리케이션',
                features: ['상품 카탈로그', '결제 시스템', '주문 관리', '푸시 알림'],
                color: 'green'
              },
              {
                title: '소셜 미디어 앱',
                icon: 'fas fa-users',
                description: '소통과 공유를 위한 소셜 플랫폼',
                features: ['실시간 채팅', '미디어 공유', '팔로우 시스템', '알림 시스템'],
                color: 'purple'
              },
              {
                title: '헬스케어 앱',
                icon: 'fas fa-heartbeat',
                description: '건강 관리를 위한 의료 애플리케이션',
                features: ['건강 데이터', '운동 추적', '의료진 연결', '알림 기능'],
                color: 'red'
              },
              {
                title: '교육 앱',
                icon: 'fas fa-graduation-cap',
                description: '학습과 교육을 위한 교육용 애플리케이션',
                features: ['온라인 강의', '진도 관리', '퀴즈 시스템', '인증서 발급'],
                color: 'yellow'
              },
              {
                title: '게임 앱',
                icon: 'fas fa-gamepad',
                description: '엔터테인먼트를 위한 모바일 게임',
                features: ['게임 엔진', '멀티플레이어', '리더보드', '인앱 구매'],
                color: 'indigo'
              }
            ].map((appType, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`w-12 h-12 mb-4 rounded-lg bg-${appType.color}-100 flex items-center justify-center`}>
                  <i className={`${appType.icon} text-${appType.color}-600 text-xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{appType.title}</h3>
                <p className="text-gray-600 mb-4">{appType.description}</p>
                <div className="space-y-2">
                  {appType.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-check text-green-500 mr-2"></i>
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-6">
              모바일 앱 아이디어가 있으신가요?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              전문적인 모바일 앱 개발로 당신의 아이디어를 현실로 만들어드립니다
            </p>
            <motion.button
              className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              앱 개발 상담받기
            </motion.button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default MobileAppDevelopment 