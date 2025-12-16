import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    interested: 'mobile'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for contacting us! We will get back to you soon.')
    console.log('Form submitted:', formData)
  }

  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">We're here to help! Reach out to us anytime</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-wrapper">
            {/* Contact Info */}
            <div className="contact-info-column">
              <h2>Get in Touch</h2>
              <p className="contact-intro">
                Have questions? We'd love to hear from you. Send us a message and 
                we'll respond as soon as possible.
              </p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📞</div>
                  <div className="method-details">
                    <h4>Phone</h4>
                    <p>1-800-TELECOM (835-3266)</p>
                    <span>Mon-Fri: 8AM - 8PM EST</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">✉️</div>
                  <div className="method-details">
                    <h4>Email</h4>
                    <p>vikask9292@gmail.com</p>
                    <span>We'll reply within 24 hours</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">💬</div>
                  <div className="method-details">
                    <h4>Live Chat</h4>
                    <p>Chat with our team</p>
                    <span>Available 24/7</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📍</div>
                  <div className="method-details">
                    <h4>Visit Us</h4>
                    <p>Nawada (fatehpur) sec-86 near Microtek Greenbug</p>
                    <span>Gurugram, Haryana</span>
                  </div>
                </div>
              </div>

              <div className="business-hours">
                <h4>Business Hours</h4>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-column">
              <div className="contact-form-card">
                <h3>Send us a Message</h3>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        placeholder="John"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john.doe@example.com"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="interested">I'm interested in</label>
                    <select
                      id="interested"
                      name="interested"
                      value={formData.interested}
                      onChange={handleChange}
                    >
                      <option value="mobile">Mobile Plans</option>
                      <option value="internet">Home Internet</option>
                      <option value="business">Business Solutions</option>
                      <option value="tv">TV & Streaming</option>
                      <option value="other">Other Services</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Preferred Contact Method</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="email"
                          checked={formData.preferredContact === 'email'}
                          onChange={handleChange}
                        />
                        <span>Email</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="phone"
                          checked={formData.preferredContact === 'phone'}
                          onChange={handleChange}
                        />
                        <span>Phone</span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>

                  <p className="form-note">
                    * Required fields. We respect your privacy and will never share your information.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Find Our Location</h2>
          <p className="map-subtitle">Visit us at Nawad Fatehpur, Sector 86, Gurugram - Near Microtek Greenburg</p>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.6825097716447!2d76.94769047549855!3d28.39246897578723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d3d1e0e6f1e3d%3A0x8c2a1c8e8c8e8c8e!2sMicrotek%20Greenburg%2C%20Sector%2086%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1702700000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '20px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vikas TeleCom Location - Nawad Fatehpur Sec 86, Gurugram"
            ></iframe>
          </div>
          <div className="map-info">
            <div className="map-address">
              <span className="map-address-icon">📍</span>
              <div>
                <strong>Vikas TeleCom</strong>
                <p>Nawad Fatehpur, Sector 86, Gurugram</p>
                <p>Near Microtek Greenburg, Haryana</p>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/dir//Microtek+Greenburg,+Sector+86,+Gurugram,+Haryana" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary directions-btn"
            >
              🧭 Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
