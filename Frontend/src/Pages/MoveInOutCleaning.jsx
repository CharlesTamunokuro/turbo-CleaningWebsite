import React from 'react'
import './MoveInOutCleaning.css'

const MoveInOutCleaning = () => {
  return (
    <div className="service-page">
      <div className="service-hero">
        <h1>Move-In & Move-Out Cleaning</h1>
        <p>Thorough cleaning services for smooth transitions in and out of your property</p>
      </div>
      
      <div className="service-content">
        <div className="service-description">
          <h2>What We Offer</h2>
          <p>Whether you're moving into a new home or preparing to leave your current one, our move-in and move-out cleaning services ensure a fresh start. We provide detailed cleaning that meets landlord standards and prepares spaces for new occupants.</p>
          
          <div className="service-features">
            <div className="feature">
              <i className="ri-loop-left-line"></i>
              <h3>Complete Property Clean</h3>
              <p>From top to bottom cleaning of all rooms and common areas</p>
            </div>
            <div className="feature">
              <i className="ri-check-double-line"></i>
              <h3>Inspection Ready</h3>
              <p>Thorough cleaning that passes landlord and property manager inspections</p>
            </div>
            <div className="feature">
              <i className="ri-time-line"></i>
              <h3>Flexible Timing</h3>
              <p>Schedule cleaning around your move-in or move-out dates</p>
            </div>
          </div>
        </div>
        
        <div className="pricing-section">
          <h2>Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>1-2 Bedroom</h3>
              <p className="price">$250</p>
              <ul>
                <li>All rooms and bathrooms</li>
                <li>Kitchen deep clean</li>
                <li>Floor cleaning</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>3-4 Bedroom</h3>
              <p className="price">$400</p>
              <ul>
                <li>Everything in 1-2 Bedroom</li>
                <li>Wall washing</li>
                <li>Window cleaning</li>
                <li>Appliance cleaning</li>
              </ul>
            </div>
            <div className="pricing-card">
              <h3>5+ Bedroom</h3>
              <p className="price">$600</p>
              <ul>
                <li>Everything in 3-4 Bedroom</li>
                <li>Baseboard cleaning</li>
                <li>Light fixture cleaning</li>
                <li>Carpet extraction</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="booking-section">
          <h2>Book Your Move Cleaning</h2>
          <p>Get your property sparkling clean for move-in or move-out. Contact us to schedule your cleaning service.</p>
          <button className="booking-btn">Get Free Quote</button>
        </div>
      </div>
    </div>
  )
}

export default MoveInOutCleaning