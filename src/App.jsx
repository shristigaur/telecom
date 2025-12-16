import { useState, useEffect } from 'react'
import './App.css'
import Auth from './components/Auth'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Plans from './components/Plans'
import Contact from './components/Contact'
import Profile from './components/Profile'
import OurProducts from './components/OurProducts'
import { useAuth } from './context/AuthContext'

/**
 * App.jsx - Main Application Component
 * 
 * Features:
 * - Global Dark/Light mode theme support
 * - Theme preference persisted in localStorage
 * - Smooth theme transitions
 * - Theme toggle accessible from navbar
 * - Uses AuthContext for authentication state
 */

function App() {
  // ============================================
  // AUTH CONTEXT
  // ============================================
  const { isAuthenticated, loading, logout, user } = useAuth()
  
  // Debug log
  console.log('App render - isAuthenticated:', isAuthenticated, 'loading:', loading, 'user:', user?.email);
  
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Theme state - default is LIGHT mode (false = light, true = dark)
  const [darkMode, setDarkMode] = useState(false)

  // ============================================
  // EFFECTS
  // ============================================
  
  /**
   * Initialize theme from localStorage on mount
   */
  useEffect(() => {
    // Load theme preference from localStorage
    // If no preference saved, default to light mode (darkMode = false)
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme !== null) {
      setDarkMode(savedTheme === 'true')
    } else {
      // First visit - default to light mode
      setDarkMode(false)
    }
  }, [])

  /**
   * Apply theme class to document root and save preference
   * - Adds 'light-mode' class when darkMode is false
   * - Adds 'dark-mode' class when darkMode is true
   * - Saves preference to localStorage for persistence
   */
  useEffect(() => {
    // Apply theme classes to document root
    document.documentElement.classList.toggle('light-mode', !darkMode)
    document.documentElement.classList.toggle('dark-mode', darkMode)
    
    // Save theme preference to localStorage
    localStorage.setItem('darkMode', darkMode.toString())
  }, [darkMode])

  /**
   * Toggle between dark and light mode
   */
  const toggleTheme = () => {
    setDarkMode(prevMode => !prevMode)
  }

  /**
   * Handle user logout
   * - Uses AuthContext logout method
   * - Redirects to home page
   */
  const handleLogout = () => {
    // Use AuthContext logout method (clears all data)
    logout()
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />
      case 'about':
        return <About />
      case 'products':
        return <OurProducts />
      case 'services':
        return <Services />
      case 'plans':
        return <Plans />
      case 'contact':
        return <Contact />
      case 'profile':
        return <Profile onLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} />
      default:
        return <Home setCurrentPage={setCurrentPage} />
    }
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">⏳</div>
        <p>Loading...</p>
      </div>
    )
  }

  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return <Auth darkMode={darkMode} setDarkMode={setDarkMode} />
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigateTo('home')}>
            <span className="logo-icon">📡</span>
            <span className="logo-text"> Vikas TeleCom</span>
          </div>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>

          <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
            <li 
              onClick={() => navigateTo('home')} 
              className={currentPage === 'home' ? 'active' : ''}
            >
              Home
            </li>
            <li 
              onClick={() => navigateTo('products')} 
              className={currentPage === 'products' ? 'active' : ''}
            >
              Our Products
            </li>
            <li 
              onClick={() => navigateTo('services')} 
              className={currentPage === 'services' ? 'active' : ''}
            >
              Services
            </li>
            <li 
              onClick={() => navigateTo('about')} 
              className={currentPage === 'about' ? 'active' : ''}
            >
              About
            </li>
            <li 
              onClick={() => navigateTo('plans')} 
              className={currentPage === 'plans' ? 'active' : ''}
            >
              Plans
            </li>
            <li 
              onClick={() => navigateTo('contact')} 
              className={currentPage === 'contact' ? 'active' : ''}
            >
              Contact
            </li>
          </ul>
          
          <div className="nav-actions">
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <span className={`theme-icon ${darkMode ? 'dark' : 'light'}`}>
                {darkMode ? '🌙' : '☀️'}
              </span>
            </button>
            <button className="nav-btn" onClick={() => navigateTo('contact')}>
              Get Started
            </button>
            <button className="profile-btn" onClick={() => navigateTo('profile')} title="My Profile">
              👤
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="page-content">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Vikas Telecom</h3>
              <p>Connecting the world, one call at a time.</p>
              <div className="social-links">
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="LinkedIn">💼</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#" onClick={() => navigateTo('about')}>About Us</a></li>
                <li><a href="#" onClick={() => navigateTo('services')}>Our Services</a></li>
                <li><a href="#" onClick={() => navigateTo('plans')}>Pricing Plans</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Coverage Map</a></li>
                <li><a href="#">Store Locator</a></li>
                <li><a href="#">FAQs</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul>
                <li>📞 1-800-TELECOM</li>
                <li>✉️ vikask9292@gmail.com</li>
                <li>📍 Nawada (fatehpur), Gurugram</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 TeleConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
