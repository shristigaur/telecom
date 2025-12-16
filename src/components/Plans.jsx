function Plans() {
  return (
    <div className="plans-page">
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Choose Your Plan</h1>
          <p className="page-subtitle">Simple, transparent pricing with no hidden fees</p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <div className="plan-type-selector">
            <button className="plan-type-btn active">Mobile Plans</button>
            <button className="plan-type-btn">Internet Plans</button>
            <button className="plan-type-btn">Business Plans</button>
          </div>

          <div className="plans-grid">
            <div className="plan-card">
              <div className="plan-header">
                <h3>Basic</h3>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">29</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-description">Perfect for light users</p>
              </div>
              <ul className="plan-features">
                <li>✓ 10 GB High-Speed Data</li>
                <li>✓ Unlimited Calls & Texts</li>
                <li>✓ 4G LTE Speed</li>
                <li>✓ Mobile Hotspot (5 GB)</li>
                <li>✓ Free SIM Card</li>
                <li>✗ 5G Access</li>
                <li>✗ International Roaming</li>
                <li>✗ Premium Support</li>
              </ul>
              <button className="plan-btn">Select Plan</button>
            </div>

            <div className="plan-card featured">
              <div className="plan-badge">Most Popular</div>
              <div className="plan-header">
                <h3>Premium</h3>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">49</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-description">Best value for most users</p>
              </div>
              <ul className="plan-features">
                <li>✓ Unlimited High-Speed Data</li>
                <li>✓ Unlimited Calls & Texts</li>
                <li>✓ 5G Ultra Speed</li>
                <li>✓ 50 GB Mobile Hotspot</li>
                <li>✓ Free SIM Card</li>
                <li>✓ 5G Access</li>
                <li>✓ International Roaming (50+ countries)</li>
                <li>✓ Priority Support</li>
              </ul>
              <button className="plan-btn">Select Plan</button>
            </div>

            <div className="plan-card">
              <div className="plan-header">
                <h3>Enterprise</h3>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">99</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-description">For power users & businesses</p>
              </div>
              <ul className="plan-features">
                <li>✓ Unlimited Everything</li>
                <li>✓ Unlimited Calls & Texts</li>
                <li>✓ 5G Ultra+ Speed</li>
                <li>✓ Unlimited Mobile Hotspot</li>
                <li>✓ Free Premium Device</li>
                <li>✓ Global 5G Access</li>
                <li>✓ Worldwide Roaming (200+ countries)</li>
                <li>✓ Dedicated Account Manager</li>
              </ul>
              <button className="plan-btn">Select Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Family Plans */}
      <section className="family-plans-section">
        <div className="container">
          <h2 className="section-title">Family Plans</h2>
          <p className="section-subtitle">Save more when you add lines</p>
          
          <div className="family-plans-grid">
            <div className="family-plan-card">
              <h3>2 Lines</h3>
              <div className="family-price">$79<span>/month</span></div>
              <p>Save $19/month</p>
              <ul>
                <li>✓ Unlimited Data per line</li>
                <li>✓ Shared hotspot data</li>
                <li>✓ Family controls included</li>
              </ul>
              <button className="plan-btn">Get Started</button>
            </div>

            <div className="family-plan-card highlighted">
              <div className="family-badge">Best Value</div>
              <h3>4 Lines</h3>
              <div className="family-price">$139<span>/month</span></div>
              <p>Save $57/month</p>
              <ul>
                <li>✓ Unlimited Data per line</li>
                <li>✓ Shared hotspot data</li>
                <li>✓ Family controls included</li>
                <li>✓ Free streaming subscription</li>
              </ul>
              <button className="plan-btn">Get Started</button>
            </div>

            <div className="family-plan-card">
              <h3>6+ Lines</h3>
              <div className="family-price">Custom<span></span></div>
              <p>Maximum savings</p>
              <ul>
                <li>✓ Everything in 4 lines</li>
                <li>✓ Volume discounts</li>
                <li>✓ Business features available</li>
              </ul>
              <button className="plan-btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-section">
        <div className="container">
          <h2 className="section-title">Compare All Plans</h2>
          
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>Basic</th>
                  <th>Premium</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Monthly Data</td>
                  <td>10 GB</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>Network Speed</td>
                  <td>4G LTE</td>
                  <td>5G</td>
                  <td>5G Ultra+</td>
                </tr>
                <tr>
                  <td>Mobile Hotspot</td>
                  <td>5 GB</td>
                  <td>50 GB</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>International Roaming</td>
                  <td>✗</td>
                  <td>50+ countries</td>
                  <td>200+ countries</td>
                </tr>
                <tr>
                  <td>Customer Support</td>
                  <td>Standard</td>
                  <td>Priority</td>
                  <td>Dedicated Manager</td>
                </tr>
                <tr>
                  <td>Cloud Storage</td>
                  <td>5 GB</td>
                  <td>50 GB</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>Device Protection</td>
                  <td>Optional</td>
                  <td>Discounted</td>
                  <td>Included</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I change my plan later?</h4>
              <p>Yes! You can upgrade, downgrade, or cancel your plan anytime with no penalties.</p>
            </div>
            
            <div className="faq-item">
              <h4>Is there a contract?</h4>
              <p>No contracts required. All our plans are month-to-month with no long-term commitment.</p>
            </div>
            
            <div className="faq-item">
              <h4>What happens if I exceed my data?</h4>
              <p>On Basic plans, speeds are reduced after reaching the limit. Premium and Enterprise have unlimited data.</p>
            </div>
            
            <div className="faq-item">
              <h4>Can I keep my phone number?</h4>
              <p>Absolutely! We'll help you port your existing number at no charge.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Plans
