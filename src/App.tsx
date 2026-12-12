import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CustomCursor } from './components/CustomCursor'
import { PageTransition } from './components/PageTransition'
import { ThemeProvider } from './context/ThemeContext'
import { CaseStudy } from './pages/CaseStudy'
import { CMS } from './pages/CMS'
import { Home } from './pages/Home'
import { LocalEyesCase } from './pages/LocalEyesCase'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route
          path="/work/dataflowx-data-contracts"
          element={<PageTransition><CaseStudy /></PageTransition>}
        />
        {/* Old case-study URL from before the DataFlowX rename. */}
        <Route
          path="/work/eagleeye-data-contracts"
          element={<Navigate to="/work/dataflowx-data-contracts" replace />}
        />
        <Route
          path="/work/localeyes"
          element={<PageTransition><LocalEyesCase /></PageTransition>}
        />
        <Route path="/cms" element={<CMS />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-paper text-body">
          <CustomCursor />
          <ScrollManager />
          <AnimatedRoutes />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
