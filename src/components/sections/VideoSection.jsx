import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnimatedSection, fadeInUp } from '../animation/AnimatedSection'
import { ParallaxCard } from '../animation/ParallaxCard'

function VideoSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  const openVideo = () => {
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
  }

  return (
    <>
      <section className="py-20 bg-cover bg-center bg-no-repeat relative" 
               style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-purple-900/80"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ParallaxCard speed={0.6}>
            <AnimatedSection animation={fadeInUp}>
              <div className="max-w-2xl mx-auto">
                <h6 className="text-purple-300 font-medium text-sm uppercase tracking-wider mb-2">
                  | 회사 소개 영상
                </h6>
                <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-8">
                  Mungki Web Studio를 만나보세요
                </h2>
                <p className="text-white/90 text-lg mb-8">
                  최신 기술과 전문 개발팀이 제공하는 맞춤형 웹 솔루션을 영상으로 확인해보세요
                </p>
                <motion.button
                  onClick={openVideo}
                  className="bg-purple-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl hover:bg-purple-700 transition-all duration-300 mx-auto shadow-2xl"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0 rgba(147, 51, 234, 0.7)",
                      "0 0 0 20px rgba(147, 51, 234, 0)",
                    ]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <i className="fa fa-play"></i>
                </motion.button>
              </div>
            </AnimatedSection>
          </ParallaxCard>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video">
            <button
              onClick={closeVideo}
              className="absolute -top-12 right-0 text-white text-2xl hover:text-purple-400 transition-colors duration-300"
            >
              <i className="fa fa-times"></i>
            </button>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/UB1O30fR-EE?autoplay=1"
              title="웹 개발 - HTML, CSS, JavaScript 소개"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            ></iframe>
          </div>
        </div>
      )}
    </>
  )
}

export default VideoSection 