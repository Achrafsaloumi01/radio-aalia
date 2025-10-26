import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Hero from './components/Hero'
import NewsTicker from './components/NewsTicker'
import FeaturedSections from './components/FeaturedSections'
import LiveSection from './components/LiveSection'
import ProgramSchedule from './components/ProgramSchedule'
import MobileApps from './components/MobileApps'
import Footer from './components/Footer'
import RadioPlayer from './components/RadioPlayer'
import MobileMenu from './components/MobileMenu'
import AaliaPhotos from './components/AaliaPhotos'
import { RadioProvider } from './RadioContext'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <RadioProvider>
      <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

      {/* Mobile Header */}
      <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Main Content */}
      <div className={`transition-all duration-300 bg-gray-50 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        {/* Logo Section */}
        <div className="hidden lg:flex items-center justify-center bg-gradient-to-r from-purple-900 to-purple-700 py-3">
          <img
            src="/Logo.png"
            alt="Aalia Radio"
            className="h-12 w-auto object-contain"
          />
        </div>
        
        <div className="lg:hidden h-16 bg-purple-900"></div>
        
        <NewsTicker />
        <Hero />
         <AaliaPhotos />
        <FeaturedSections />
        <LiveSection />
        <ProgramSchedule />
        <MobileApps />
        <Footer />
      </div>

      {/* Fixed Radio Player */}
      <RadioPlayer isSidebarOpen={isSidebarOpen} />
      </div>
    </RadioProvider>
  )
}

export default App
