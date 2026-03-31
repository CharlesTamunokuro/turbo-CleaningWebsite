import React from 'react'
import './IndustrialCleaning.css'

const IndustrialCleaning = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <h1>Industrial Cleaning Services</h1>
        <p>Heavy-duty cleaning solutions for industrial facilities and warehouses</p>
      </div>
      
      <div className="service-content">
        <div className="service-description">
          <h2>What We Offer</h2>
          <p>Our industrial cleaning services are designed for large-scale facilities that require specialized equipment and expertise. We handle everything from manufacturing plants to distribution centers with safety and efficiency in mind.</p>
          
          <div className="service-features">
            <div className="feature">
              <i className="ri-bank-line"></i>
              <h3>Heavy-Duty Equipment</h3>
              <p>Industrial-grade cleaning equipment for large spaces and tough stains</p>
            </div>
            <div className="feature">
              <i className="ri-shield-check-line"></i>
              <h3>Safety First</h3>
              <p>Certified technicians trained in industrial safety protocols</p>
            </div>
            <div className="feature">
              <i className="ri-time-line"></i>
              <h3>Minimal Downtime</h3>
              <p>Efficient cleaning schedules that minimize disruption to operations</p>
            </div>
          </div>
        </div>
        
        <div className="pricing-section">
          <h2>Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Basic Industrial Clean</h3>
              <p className="price">$300</p>
              <ul>
                <li>Floor cleaning and maintenance</li>
                <li>Trash removal</li>
                <li>Surface disinfection</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Comprehensive Clean</h3>
              <p className="price">$500</p>
              <ul>
                <li>Everything in Basic</li>
                <li>Equipment cleaning</li>
                <li>High-pressure washing</li>
                <li>Hazardous waste handling</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Full Facility Clean</h3>
              <p className="price">$800</p>
              <ul>
                <li>Everything in Comprehensive</li>
                <li>Ceiling and wall cleaning</li>
                <li>Air duct cleaning</li>
                <li>Complete sanitization</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="booking-section">
          <h2>Book Your Industrial Cleaning</h2>
          <p>Keep your industrial facility clean and compliant. Contact us for specialized cleaning solutions.</p>
          <button className="booking-btn">Get Free Quote</button>
        </div>
      </div>
    </div>
  )
}

export default IndustrialCleaning