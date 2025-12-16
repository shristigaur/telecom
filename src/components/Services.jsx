function Services() {
  return (
    <div className="services-page">
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">Comprehensive solutions for all your connectivity needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-section">
        <div className="container">
          <div className="services-grid">
            <div className="service-card large">
              <div className="service-icon">📱</div>
              <h3>Mobile Services</h3>
              <p>
                Stay connected on the go with our flexible mobile plans. Choose from prepaid or 
                postpaid options with unlimited talk, text, and data packages. Experience lightning-fast 
                5G speeds across our nationwide network.
              </p>
              <ul className="service-features">
                <li>✓ 5G Network Access</li>
                <li>✓ Unlimited Calls & SMS</li>
                <li>✓ International Roaming</li>
                <li>✓ Mobile Hotspot</li>
                <li>✓ Free SIM Card</li>
              </ul>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card large">
              <div className="service-icon">🌐</div>
              <h3>Home Internet</h3>
              <p>
                Supercharge your home with our ultra-fast fiber optic internet. Stream 4K videos, 
                game online, and work from home without interruption. Speeds up to 1 Gbps available 
                in select areas.
              </p>
              <ul className="service-features">
                <li>✓ Up to 1 Gbps Speed</li>
                <li>✓ Unlimited Data</li>
                <li>✓ Free Router</li>
                <li>✓ No Contracts</li>
                <li>✓ 24/7 Support</li>
              </ul>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card large">
              <div className="service-icon">💼</div>
              <h3>Business Solutions</h3>
              <p>
                Empower your business with enterprise-grade connectivity and communication tools. 
                From small businesses to large corporations, we have scalable solutions with dedicated 
                account management.
              </p>
              <ul className="service-features">
                <li>✓ Dedicated Business Lines</li>
                <li>✓ Cloud PBX Systems</li>
                <li>✓ Unified Communications</li>
                <li>✓ Priority Support</li>
                <li>✓ Custom Solutions</li>
              </ul>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">📺</div>
              <h3>TV & Streaming</h3>
              <p>Access 200+ channels, on-demand content, and premium streaming services all in one place.</p>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">☁️</div>
              <h3>Cloud Services</h3>
              <p>Secure cloud storage with automated backups and easy file sharing across all your devices.</p>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>Security & Protection</h3>
              <p>Advanced cybersecurity, antivirus protection, and identity theft monitoring included.</p>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">🌍</div>
              <h3>International Services</h3>
              <p>Global roaming, international calling plans, and worldwide coverage in 200+ countries.</p>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">📞</div>
              <h3>VoIP Services</h3>
              <p>Crystal-clear voice calls over the internet with advanced call management features.</p>
              <button className="service-btn">Learn More</button>
            </div>

            <div className="service-card">
              <div className="service-icon">🎮</div>
              <h3>Gaming & Entertainment</h3>
              <p>Low-latency gaming packages and exclusive partnerships with streaming platforms.</p>
              <button className="service-btn">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="addons-section">
        <div className="container">
          <h2 className="section-title">Popular Add-ons</h2>
          <p className="section-subtitle">Enhance your service with these extras</p>
          
          <div className="addons-grid">
            <div className="addon-card">
              <h4>📱 Device Protection</h4>
              <p>$10/month</p>
              <span>Full coverage for lost, stolen, or damaged devices</span>
            </div>
            
            <div className="addon-card">
              <h4>🎵 Music Streaming</h4>
              <p>$8/month</p>
              <span>Unlimited music streaming that doesn't count against your data</span>
            </div>
            
            <div className="addon-card">
              <h4>🌐 VPN Service</h4>
              <p>$5/month</p>
              <span>Secure browsing with premium VPN access</span>
            </div>
            
            <div className="addon-card">
              <h4>👨‍👩‍👧‍👦 Family Controls</h4>
              <p>$3/month</p>
              <span>Advanced parental controls and content filtering</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
