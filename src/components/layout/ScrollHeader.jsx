import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'

function ScrollHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState(null)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const headerRef = useRef(null)

  // 메뉴 구조 정의 (서브메뉴 포함) - 총 5개 서브메뉴
  const menuItems = [
    { 
      name: 'Home', 
      sectionId: 'home',
      hasDropdown: false
    },
    { 
      name: 'Services', 
      sectionId: 'services',
      hasDropdown: true,
      submenu: [
        { name: '웹사이트 개발', icon: 'fas fa-code', description: '반응형 웹사이트 제작' },
        { name: '모바일 앱 개발', icon: 'fas fa-mobile-alt', description: 'iOS/Android 네이티브 앱' },
        { name: 'E-Commerce 솔루션', icon: 'fas fa-shopping-cart', description: '온라인 쇼핑몰 구축' }
      ]
    },
    { 
      name: 'Portfolio', 
      sectionId: 'portfolio',
      hasDropdown: false
    },
    { 
      name: 'About', 
      sectionId: 'about',
      hasDropdown: false
    },
    { 
      name: 'Contact', 
      sectionId: 'contact',
      hasDropdown: false
    }
  ]

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      const newScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
      setScrolled(newScrollY > 50)
      
      // 현재 보이는 섹션 감지
      const sections = ['home', 'services', 'portfolio', 'about', 'contact']
      const headerHeight = 80
      
      // 페이지 최상단에 있을 때는 활성 섹션 없음
      if (newScrollY < 100) {
        setActiveSection(null)
      } else {
        // 스크롤 위치에 따라 활성 섹션 결정
        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.getElementById(sections[i])
          if (section) {
            const sectionTop = section.offsetTop - headerHeight - 150
            if (newScrollY >= sectionTop) {
              setActiveSection(sections[i])
              break
            }
          }
        }
      }
      
      // 직접 DOM 조작으로 위치 강제 고정
      if (headerRef.current) {
        headerRef.current.style.position = 'fixed'
        headerRef.current.style.top = '0px'
        headerRef.current.style.left = '0px'
        headerRef.current.style.right = '0px'
        headerRef.current.style.width = '100%'
        headerRef.current.style.zIndex = '9999'
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    
    // 초기 실행
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  // 드롭다운 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // 스크롤 이동 함수 (개선된 버전)
  const scrollToSection = (sectionId) => {
    console.log('스크롤 시도:', sectionId, '현재 경로:', location.pathname)
    
    // 모바일 메뉴 닫기
    setIsMenuOpen(false)
    // 드롭다운 닫기
    setActiveDropdown(null)
    
    // Contact 메뉴 클릭 시 Contact 페이지로 이동
    if (sectionId === 'contact' && location.pathname !== '/') {
      // Contact 섹션이 홈에 있으므로 홈으로 이동 후 스크롤
      navigate('/')
      setTimeout(() => {
        scrollToElementById(sectionId)
      }, 800)
      return
    }
    
    // 홈 페이지가 아닌 경우 홈으로 이동 후 스크롤
    if (location.pathname !== '/') {
      navigate('/')
      // 페이지 이동 후 스크롤 - 지연 시간 증가하고 재시도 로직 추가
      let attempts = 0
      const maxAttempts = 5
      
      const tryScroll = () => {
        attempts++
        const element = document.getElementById(sectionId)
        
        if (element) {
          scrollToElementById(sectionId)
        } else if (attempts < maxAttempts) {
          setTimeout(tryScroll, 200)
        } else {
          console.warn(`섹션 ${sectionId}를 찾을 수 없습니다`)
        }
      }
      
      setTimeout(tryScroll, 300)
      return
    }

    // 홈 페이지인 경우 바로 스크롤
    scrollToElementById(sectionId)
  }

  // 실제 스크롤 실행 함수 (개선된 버전)
  const scrollToElementById = (sectionId) => {
    const element = document.getElementById(sectionId)
    console.log('찾은 요소:', element, '섹션 ID:', sectionId)
    
    if (element) {
      const headerHeight = 80 // 헤더 높이
      const elementPosition = element.offsetTop - headerHeight
      
      console.log('스크롤 위치:', elementPosition, '요소 위치:', element.offsetTop)
      
      // 브라우저의 네이티브 부드러운 스크롤 사용
      try {
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        })
        
        // 활성 섹션 즉시 업데이트
        setActiveSection(sectionId)
        
      } catch (error) {
        console.log('부드러운 스크롤 지원하지 않음, 일반 스크롤 사용:', error)
        // 폴백: 일반 스크롤
        window.scrollTo(0, elementPosition)
        setActiveSection(sectionId)
      }
    } else {
      console.error(`섹션을 찾을 수 없습니다: ${sectionId}`)
      // 홈 섹션으로 이동 (최상단)
      if (sectionId !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setActiveSection('home')
      }
    }
  }

  // 드롭다운 토글 함수
  const toggleDropdown = (menuName) => {
    setActiveDropdown(activeDropdown === menuName ? null : menuName)
  }

  const headerElement = (
    <motion.header 
      ref={headerRef}
      className={`transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-lg backdrop-blur-sm' 
          : 'bg-transparent backdrop-blur-sm'
      }`}
      style={{
        position: 'fixed !important',
        top: '0px !important',
        left: '0px !important',
        right: '0px !important',
        width: '100% !important',
        zIndex: 9999,
        // CSS 리셋 및 강제 고정
        willChange: 'auto !important',
        margin: '0 !important',
        padding: '0 !important',
        contain: 'none !important',
        // 투명 배경일 때도 텍스트가 보이도록 살짝 그림자 추가
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 1)' : 'rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)'
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="focus:outline-none"
          >
            <motion.div 
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-14 h-14 rounded-full overflow-hidden bg-white shadow-lg"
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="/assets/images/logo.png" 
                  alt="Mungki Logo" 
                  className="w-full h-full object-contain"
                  style={{
                    imageRendering: 'crisp-edges',
                    msInterpolationMode: 'nearest-neighbor'
                  }}
                />
              </motion.div>
              <h1 className={`text-2xl font-bold font-cookie transition-colors duration-300 ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Mungki
              </h1>
            </motion.div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2 relative">
            {menuItems.map((item, index) => (
              <div 
                key={item.name} 
                className="relative dropdown-container"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                {item.hasDropdown ? (
                  <>
                    {/* 대메뉴 클릭 시 스크롤 이동만 (마우스 오버 시 드롭다운 자동 열림) */}
                    <motion.button
                      onClick={() => {
                        // 스크롤 이동만 실행
                        scrollToSection(item.sectionId)
                      }}
                      className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-medium transition-all duration-300 focus:outline-none ${
                        activeSection === item.sectionId 
                          ? 'text-purple-600 bg-purple-50' 
                          : scrolled 
                            ? 'text-gray-900 hover:text-purple-600 hover:bg-purple-50' 
                            : 'text-white hover:text-purple-300 hover:bg-white/10'
                      }`}
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span>{item.name}</span>
                      <motion.i 
                        className="fas fa-chevron-down text-xs"
                        animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.button>
                  </>
                ) : (
                  <motion.button
                    onClick={() => scrollToSection(item.sectionId)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 focus:outline-none ${
                      activeSection === item.sectionId 
                        ? 'text-purple-600 bg-purple-50' 
                        : scrolled 
                          ? 'text-gray-900 hover:text-purple-600 hover:bg-purple-50' 
                          : 'text-white hover:text-purple-300 hover:bg-white/10'
                    }`}
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.name}
                  </motion.button>
                )}

                {/* 드롭다운 메뉴 */}
                <AnimatePresence>
                  {item.hasDropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                    >
                      <div className="p-4">
                        <div className="mb-3">
                          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                            {item.name}
                          </h3>
                        </div>
                        <div className="space-y-1">
                          {item.submenu.map((subItem, subIndex) => {
                            // 각 서브메뉴에 맞는 경로 설정
                            const getServiceRoute = (serviceName) => {
                              switch(serviceName) {
                                case '웹사이트 개발':
                                  return '/services/website-development'
                                case '모바일 앱 개발':
                                  return '/services/mobile-app-development'
                                case 'E-Commerce 솔루션':
                                  return '/services/ecommerce-solution'
                                default:
                                  return '/property-details'
                              }
                            }

                            return (
                              <motion.button
                                key={subItem.name}
                                onClick={() => {
                                  // 서브메뉴 클릭 시 해당 서비스 상세 페이지로 이동
                                  setActiveDropdown(null)
                                  navigate(getServiceRoute(subItem.name))
                                }}
                                className="w-full flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-left"
                                whileHover={{ x: 5 }}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: subIndex * 0.05 }}
                              >
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                  <i className={`${subItem.icon} text-purple-600 text-sm`}></i>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900">{subItem.name}</p>
                                  <p className="text-xs text-gray-500 mt-1">{subItem.description}</p>
                                </div>
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>
                      
                      {/* 하단 액션 버튼 */}
                      <div className="bg-gray-50 px-4 py-3 border-t border-gray-100">
                        <motion.button
                          onClick={() => {
                            setActiveDropdown(null)
                            scrollToSection('contact')
                          }}
                          className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 text-sm font-medium"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          무료 상담받기 →
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 focus:outline-none ${scrolled ? 'text-gray-900' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden bg-white shadow-lg rounded-lg mt-2 p-4"
              style={{ zIndex: 10000 }}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {menuItems.map((item, index) => (
                <div key={item.name} className="py-2">
                  <button
                    onClick={() => scrollToSection(item.sectionId)}
                    className={`flex items-center justify-between w-full py-3 px-2 rounded-lg transition-colors duration-300 focus:outline-none ${
                      activeSection === item.sectionId 
                        ? 'text-purple-600 font-semibold bg-purple-50' 
                        : 'text-gray-900 hover:text-purple-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    {activeSection === item.sectionId && <span className="text-purple-600">●</span>}
                  </button>
                  
                  {/* 모바일 서브메뉴 */}
                  {item.hasDropdown && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pl-4 pb-2"
                    >
                      {item.submenu.map((subItem, subIndex) => {
                        // 각 서브메뉴에 맞는 경로 설정
                        const getServiceRoute = (serviceName) => {
                          switch(serviceName) {
                            case '웹사이트 개발':
                              return '/services/website-development'
                            case '모바일 앱 개발':
                              return '/services/mobile-app-development'
                            case 'E-Commerce 솔루션':
                              return '/services/ecommerce-solution'
                            default:
                              return '/property-details'
                          }
                        }

                        return (
                          <button
                            key={subItem.name}
                            onClick={() => {
                              setIsMenuOpen(false)
                              navigate(getServiceRoute(subItem.name))
                            }}
                            className="w-full py-2 flex items-center space-x-3 text-sm text-gray-600 hover:text-purple-600 transition-colors duration-200"
                          >
                            <i className={`${subItem.icon} text-purple-500`}></i>
                            <span>{subItem.name}</span>
                          </button>
                        )
                      })}
                    </motion.div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )

  // 브라우저에서만 portal 사용
  if (typeof window === 'undefined') {
    return null
  }

  return createPortal(headerElement, document.body)
}

export default ScrollHeader 