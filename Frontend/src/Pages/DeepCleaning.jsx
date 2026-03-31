import React from 'react'
import './DeepCleaning.css'

const DeepCleaning = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <h1>Deep Cleaning Services</h1>
        <p>Comprehensive cleaning that reaches every corner and surface of your space</p>
      </div>
      
      <div className="service-content">
        <div className="service-description">
          <h2>What We Offer</h2>
          <p>Our deep cleaning services go beyond regular cleaning to provide a thorough sanitization of your entire property. Perfect for seasonal cleaning, post-renovation, or when you need everything sparkling clean.</p>
          
          <div className="service-features">
            <div className="feature">
              <i className="ri-water-flash-line"></i>
              <h3>Thorough Sanitization</h3>
              <p>Deep cleaning of all surfaces, including hard-to-reach areas</p>
            </div>
            <div className="feature">
              <i className="ri-leaf-line"></i>
              <h3>Eco-Friendly Solutions</h3>
              <p>Powerful yet safe cleaning products for a healthy environment</p>
            </div>
            <div className="feature">
              <i className="ri-time-line"></i>
              <h3>Time-Saving</h3>
              <p>Comprehensive cleaning that reduces the need for frequent maintenance</p>
            </div>
          </div>
        </div>
        
        <div className="pricing-section">
          <h2>Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Apartment Deep Clean</h3>
              <p className="price">$180</p>
              <ul>
                <li>All surfaces and fixtures</li>
                <li>Inside appliances</li>
                <li>Baseboards and moldings</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>House Deep Clean</h3>
              <p className="price">$300</p>
              <ul>
                <li>Everything in Apartment</li>
                <li>Window cleaning</li>
                <li>Wall washing</li>
                <li>Carpet deep cleaning</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Premium Deep Clean</h3>
              <p className="price">$450</p>
              <ul>
                <li>Everything in House</li>
                <li>Air vent cleaning</li>
                <li>Upholstery cleaning</li>
                <li>Complete disinfection</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="booking-section">
          <h2>Book Your Deep Cleaning</h2>
          <p>Experience the difference of a truly deep clean. Contact us to schedule your comprehensive cleaning service.</p>
          <button className="booking-btn">Get Free Quote</button>
        </div>
      </div>
    </div>
  )
}

export default DeepCleaning