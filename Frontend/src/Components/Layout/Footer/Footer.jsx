import React from 'react'
import './Footer.css'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  const scrollToTop = (path) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => navigate(path), 500)
  }

  const workingHours = [
    { day: 'Monday - Friday', hours: '08:00 AM - 06:00 PM' },
    { day: 'Saturday', hours: '09:00 AM - 04:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ]

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/service' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' }
  ]

  const serviceLinks = [
    { name: 'House Cleaning', path: '/services/house-cleaning' },
    { name: 'Office Cleaning', path: '/services/office-cleaning' },
    { name: 'Industrial Cleaning', path: '/services/industrial-cleaning' },
    { name: 'Move In & Out', path: '/services/move-in-out-cleaning' },
    { name: 'Deep Cleaning', path: '/services/deep-cleaning' }
  ]

  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_content">
          {/* Company Info */}
          <div className="footer_section company_info">
            <div className="footer_logo">
              <h3>Hybrid Services</h3>
              <p>Professional Cleaning Solutions Across Scotland</p>
            </div>
            <p className="company_description">
              We deliver exceptional cleaning services with eco-friendly products and a commitment to excellence. Trusted by thousands of satisfied clients in Scotland.
            </p>
            <div className="contact_highlight">
              <i className="ri-phone-line"></i>
              <span>+44 (0) 123 456 7890</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer_section">
            <h4>Quick Links</h4>
            <ul className="footer_links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a onClick={() => scrollToTop(link.path)}>
                    <i className="ri-arrow-right-line"></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="footer_section">
            <h4>Our Services</h4>
            <ul className="footer_links">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <a onClick={() => scrollToTop(link.path)}>
                    <i className="ri-arrow-right-line"></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div className="footer_section working_hours">
            <h4>Working Hours</h4>
            <div className="hours_container">
              {workingHours.map((item, index) => (
                <div key={index} className="hour_item">
                  <span className="day">{item.day}</span>
                  <span className="time">{item.hours}</span>
                </div>
              ))}
            </div>
            <div className="emergency_note">
              <i className="ri-alert-line"></i>
              <p>Emergency cleaning available 24/7. Call for quote.</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer_divider"></div>

        {/* Footer Bottom */}
        <div className="footer_bottom">
          <div className="footer_copyright">
            <p>&copy; 2026 Hybrid Services. All rights reserved. Serving Scotland with pride.</p>
          </div>
          <div className="footer_policies">
            <a href="#">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="#">Terms of Service</a>
            <span className="separator">•</span>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>

      {/* Top Bar Accent */}
      <div className="footer_accent"></div>
    </footer>
  )
}

export default Footer