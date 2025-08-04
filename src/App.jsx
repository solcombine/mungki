import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import Contact from './pages/Contact'
import WebsiteDevelopment from './pages/WebsiteDevelopment'
import MobileAppDevelopment from './pages/MobileAppDevelopment'
import EcommerceSolution from './pages/EcommerceSolution'
import ScrollProgress from './components/ui/ScrollProgress'
import { FloatingShapes } from './components/animation/FloatingElements'
import PageTransition from './components/ui/PageTransition'
import SmoothScroll from './components/ui/SmoothScroll'
import ScrollToTopButton from './components/ui/ScrollToTopButton'
import PopupBanner from './components/ui/PopupBanner'
import './App.css'
import ScrollHeader from './components/layout/ScrollHeader'

// 앱 내용을 별도 컴포넌트로 분리
function AppContent() {
  const location = useLocation()
  
  const handlePopupButtonClick = () => {
    // 버튼 클릭 시 원하는 페이지로 이동하거나 액션 수행
    console.log('팝업 배너 버튼 클릭됨')
    // 예: window.location.href = '/contact'
  }

  // 홈페이지에서만 배너 표시
  const showBanner = location.pathname === '/'

  return (
    <SmoothScroll>
      <div className="App" style={{ width: '100%', margin: '0 auto' }}>
        <FloatingShapes />
        <ScrollProgress />
        <ScrollHeader />
        <ScrollToTopButton />
        
                 {/* 팝업 배너 - 홈페이지에서만 */}
         {/* {showBanner && (
           <PopupBanner
             title="홈페이지 맞춤제작"
             subtitle="압도적 퀄리티로 제작해드립니다"
             price="290,000"
             originalPrice="450,000"
             seller="웹마스터프로"
             tags={["PC+모바일 반응형", "SEO 최적화"]}
             buttonText="무료 상담받기"
             onButtonClick={handlePopupButtonClick}
             image="/assets/images/featured.jpg"
             autoShow={true}
             showDelay={3000}
             showOnce={false}
             badge="PICKUP"
           />
         )} */}
        
        {/* <Header /> */}
        <main style={{ width: '100%', overflow: 'hidden' }}>
          <Routes>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/properties" element={<PageTransition><Properties /></PageTransition>} />
            <Route path="/property-details" element={<PageTransition><PropertyDetails /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/services/website-development" element={<PageTransition><WebsiteDevelopment /></PageTransition>} />
            <Route path="/services/mobile-app-development" element={<PageTransition><MobileAppDevelopment /></PageTransition>} />
            <Route path="/services/ecommerce-solution" element={<PageTransition><EcommerceSolution /></PageTransition>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App 