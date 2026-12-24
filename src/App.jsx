import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar/Navbar'
import Footer from './components/layout/Footer/Footer'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Reserver from './pages/Reserver'
import ContactPage from './pages/ContactPage'
import MentionsLegales from './pages/MentionsLegales'
import Cgv from './pages/Cgv'

// BrowserRouter ne remonte pas en haut de page tout seul au changement de route
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Le routeur est posé autour : navigateur (main.jsx) ou prérendu (entry-server.jsx)
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/reserver" element={<Reserver />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/cgv" element={<Cgv />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </MotionConfig>
  )
}

export default App
