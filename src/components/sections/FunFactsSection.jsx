import { motion } from 'framer-motion'
import { StaggerContainer, StaggerItem } from '../animation/AnimatedSection'
import { ParallaxCard } from '../animation/ParallaxCard'
import { RevealWrapper, CounterAnimation } from '../animation/RevealWrapper'

function FunFactsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <RevealWrapper animation="fadeInUp" delay={100}>
            <h6 className="text-purple-600 font-medium text-sm uppercase tracking-wider mb-2">
              | Our Achievements
            </h6>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold leading-tight">
              숫자로 보는 Mungki의 성장
            </h2>
          </RevealWrapper>
        </div>
        <ParallaxCard speed={1.0}>
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: 250, suffix: '+', label: '완성된\n프로젝트', icon: '🚀' },
                { number: 5, suffix: '', label: '년간의\n전문 경험', icon: '⏰' },
                { number: 120, suffix: '+', label: '만족한\n고객사', icon: '💼' },
                { number: 99, suffix: '%', label: '프로젝트\n성공률', icon: '🎯' }
              ].map((item, index) => (
                <StaggerItem key={index}>
                  <RevealWrapper animation="scaleIn" delay={index * 150}>
                    <motion.div 
                      className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                      whileHover={{ y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-4xl mb-4">{item.icon}</div>
                      <div className="text-5xl font-bold text-purple-600 mb-4">
                        <CounterAnimation
                          from={0}
                          to={item.number}
                          duration={2}
                          suffix={item.suffix}
                        />
                      </div>
                      <p className="text-gray-600 font-medium whitespace-pre-line">{item.label}</p>
                    </motion.div>
                  </RevealWrapper>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </ParallaxCard>
      </div>
    </section>
  )
}

export default FunFactsSection 