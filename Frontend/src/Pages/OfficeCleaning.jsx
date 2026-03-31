import React from 'react'
import './OfficeCleaning.css'

const OfficeCleaning = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <h1>Office Cleaning Services</h1>
        <p>Professional commercial cleaning services to maintain a healthy and productive workspace</p>
      </div>
      
      <div className="service-content">
        <div className="service-description">
          <h2>What We Offer</h2>
          <p>Keep your office environment clean, hygienic, and professional with our comprehensive office cleaning services. We understand the importance of a clean workspace for employee productivity and client impressions.</p>
          
          <div className="service-features">
            <div className="feature">
              <i className="ri-building-2-line"></i>
              <h3>Commercial Cleaning</h3>
              <p>Specialized cleaning for office spaces, conference rooms, and common areas</p>
            </div>
            <div className="feature">
              <i className="ri-leaf-line"></i>
              <h3>Eco-Friendly Products</h3>
              <p>Safe for office environments and compliant with workplace safety standards</p>
            </div>
            <div className="feature">
              <i className="ri-time-line"></i>
              <h3>After-Hours Service</h3>
              <p>Cleaning services performed after business hours to minimize disruption</p>
            </div>
          </div>
        </div>
        
        <div className="pricing-section">
          <h2>Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Standard Office Clean</h3>
              <p className="price">$150</p>
              <ul>
                <li>Desk and surface cleaning</li>
                <li>Trash removal</li>
                <li>Floor maintenance</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Deep Office Clean</h3>
              <p className="price">$250</p>
              <ul>
                <li>Everything in Standard</li>
                <li>Kitchen and break room cleaning</li>
                <li>Restroom sanitization</li>
                <li>Window cleaning</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Executive Suite Clean</h3>
              <p className="price">$350</p>
              <ul>
                <li>Everything in Deep Clean</li>
                <li>High-end furniture care</li>
                <li>Carpet extraction</li>
                <li>Air vent cleaning</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="booking-section">
          <h2>Book Your Office Cleaning</h2>
          <p>Ensure your office maintains the highest standards of cleanliness. Contact us for a customized cleaning plan.</p>
          <button className="booking-btn">Get Free Quote</button>
        </div>
      </div>
    </div>
  )
}

export default OfficeCleaning