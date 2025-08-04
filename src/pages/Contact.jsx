import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight } from '../components/animation/AnimatedSection'
import { ParallaxCard, ScaleParallaxCard, FadeParallaxCard } from '../components/animation/ParallaxCard'

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <AnimatedSection 
        animation={fadeInUp}
        className="py-32 relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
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
            <span>Contact</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="text-xl mt-4 opacity-90">Mungki와 함께 성공적인 웹 프로젝트를 시작해보세요</p>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <ParallaxCard speed={1.8}>
              <AnimatedSection animation={fadeInUp} delay={0.2}>
                <div className="bg-white rounded-lg p-12 shadow-lg">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">연락처 정보 준비 중</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    현재 연락처 정보를 업데이트하고 있습니다.<br />
                    곧 새로운 연락 방법을 안내해드리겠습니다.
                  </p>
                  <div className="mt-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full">
                      <i className="fa fa-tools text-purple-600 text-xl"></i>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </ParallaxCard>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact 