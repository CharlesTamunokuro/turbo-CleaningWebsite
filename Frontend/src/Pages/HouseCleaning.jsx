import React from 'react'
import './HouseCleaning.css'

const HouseCleaning = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <h1>House Cleaning Services</h1>
        <p>Professional residential cleaning services tailored to your home's needs</p>
      </div>
      
      <div className="service-content">
        <div className="service-description">
          <h2>What We Offer</h2>
          <p>Our comprehensive house cleaning services ensure your home is spotless and healthy. We use eco-friendly products and modern equipment to deliver exceptional results.</p>
          
          <div className="service-features">
            <div className="feature">
              <i className="ri-home-line"></i>
              <h3>Complete Home Cleaning</h3>
              <p>From kitchen to bathroom, we clean every corner of your home</p>
            </div>
            <div className="feature">
              <i className="ri-leaf-line"></i>
              <h3>Eco-Friendly Products</h3>
              <p>Safe for your family and pets, effective against dirt and germs</p>
            </div>
            <div className="feature">
              <i className="ri-time-line"></i>
              <h3>Flexible Scheduling</h3>
              <p>Book at your convenience, including weekends and evenings</p>
            </div>
          </div>
        </div>
        
        <div className="pricing-section">
          <h2>Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Basic Clean</h3>
              <p className="price">$120</p>
              <ul>
                <li>Dusting and vacuuming</li>
                <li>Kitchen and bathroom cleaning</li>
                <li>Floor mopping</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Deep Clean</h3>
              <p className="price">$200</p>
              <ul>
                <li>Everything in Basic</li>
                <li>Inside appliances</li>
                <li>Window cleaning</li>
                <li>Carpet shampooing</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>Move-In/Out Clean</h3>
              <p className="price">$300</p>
              <ul>
                <li>Everything in Deep Clean</li>
                <li>Wall washing</li>
                <li>Baseboard cleaning</li>
                <li>Light fixture cleaning</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="booking-section">
          <h2>Book Your Cleaning</h2>
          <p>Ready to get your home sparkling clean? Contact us today for a free quote.</p>
          <button className="booking-btn">Get Free Quote</button>
        </div>
      </div>
    </div>
  )
}

export default HouseCleaning