import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import Contact from './pages/Contact'
import ScrollProgress from './components/ui/ScrollProgress'
import { FloatingShapes } from './components/animation/FloatingElements'
import PageTransition from './components/ui/PageTransition'
import Footer from './components/layout/Footer'

function MainAppContent() {
  return (
    <div className="App" style={{ width: '100%', margin: '0 auto' }}>
      <FloatingShapes />
      <ScrollProgress />
      <main style={{ width: '100%', overflow: 'hidden' }}>
        <Routes>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/properties" element={<PageTransition><Properties /></PageTransition>} />
          <Route path="/property-details" element={<PageTransition><PropertyDetails /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default MainAppContent 