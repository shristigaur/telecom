function About() {
  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">About TeleConnect</h1>
          <p className="page-subtitle">Connecting people and businesses for over a decade</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, VikasTelecom has grown from a small startup to one of the leading 
                telecommunications providers in the country. Our mission has always been simple: 
                provide reliable, affordable, and innovative connectivity solutions to everyone.
              </p>
              <p>
                At the heart of our service is integrity, reliability, and a sincere
                commitment to our customers. Backed by four years of trusted experience in
                the telecom industry, we deliver authentic products, expert advice, and
                dependable support that extends beyond the sale. We believe in earning trust
                through transparency, care, and consistency. Connect with us and experience 
                a partnership built on confidence, value, and long-term reliability.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <div className="image-icon">🏢</div>
                <p>Company Headquarters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide world-class telecommunications services that empower individuals and 
                businesses to achieve more through seamless connectivity.
              </p>
            </div>
            
            <div className="mv-card">
              <div className="mv-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted and innovative telecommunications provider, connecting 
                communities and driving digital transformation globally.
              </p>
            </div>
            
            <div className="mv-card">
              <div className="mv-icon">💎</div>
              <h3>Our Values</h3>
              <p>
                Innovation, integrity, customer-first approach, sustainability, and excellence 
                in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Our Leadership</h2>
          <p className="section-subtitle">Meet the team driving innovation</p>
          
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <span>👨‍💼</span>
              </div>
              <h4>John Anderson</h4>
              <p className="member-role">Chief Executive Officer</p>
              <p className="member-bio">20+ years in telecommunications and technology leadership</p>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">
                <span>👩‍💼</span>
              </div>
              <h4>Sarah Martinez</h4>
              <p className="member-role">Chief Technology Officer</p>
              <p className="member-bio">Expert in 5G infrastructure and network innovation</p>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">
                <span>👨‍💻</span>
              </div>
              <h4>Michael Chen</h4>
              <p className="member-role">Chief Operating Officer</p>
              <p className="member-bio">Specialist in operations and customer experience</p>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">
                <span>👩‍💻</span>
              </div>
              <h4>Emily Johnson</h4>
              <p className="member-role">Chief Marketing Officer</p>
              <p className="member-bio">Award-winning marketing and brand strategist</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-box">
              <h3>50M+</h3>
              <p>Active Customers</p>
            </div>
            <div className="stat-box">
              <h3>500+</h3>
              <p>Cities Covered</p>
            </div>
            <div className="stat-box">
              <h3>99.9%</h3>
              <p>Network Uptime</p>
            </div>
            <div className="stat-box">
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
