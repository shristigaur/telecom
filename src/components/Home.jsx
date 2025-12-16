import { useState, useEffect } from 'react'

function Home({ setCurrentPage }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">Connect to the</span>
            <span className="title-highlight">Future of Communication</span>
          </h1>
          <p className="hero-subtitle">
            Experience lightning-fast 5G connectivity, unlimited data plans, and nationwide coverage that keeps you connected wherever life takes you.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => setCurrentPage('plans')}>
              Explore Plans
            </button>
            <button className="btn btn-secondary" onClick={() => setCurrentPage('about')}>
              Learn More
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>99.9%</h3>
              <p>Network Uptime</p>
            </div>
            <div className="stat">
              <h3>50M+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>5G</h3>
              <p>Ultra-Fast Speed</p>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview">
        <div className="container">
          <h2 className="section-title">Why Choose TeleConnect</h2>
          <p className="section-subtitle">Leading innovation in telecommunications</p>
          
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">🚀</div>
              <h3>Ultra-Fast 5G</h3>
              <p>Experience the fastest mobile network with our nationwide 5G coverage.</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">💰</div>
              <h3>Best Value</h3>
              <p>Get more for less with our competitive pricing and no hidden fees.</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">🛡️</div>
              <h3>Secure & Reliable</h3>
              <p>Your data is safe with our enterprise-grade security and 99.9% uptime.</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">🎧</div>
              <h3>24/7 Support</h3>
              <p>Our expert team is always here to help you, anytime, anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Connected?</h2>
            <p>Join millions of satisfied customers and experience the best in telecom services.</p>
            <button className="btn btn-primary btn-large" onClick={() => setCurrentPage('contact')}>
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
