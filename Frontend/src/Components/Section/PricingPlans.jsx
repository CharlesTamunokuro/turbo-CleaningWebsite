import React, { useState } from 'react'
import './PricingPlans.css'

const PricingPlans = () => {
  const [activeTab, setActiveTab] = useState('house')

  const housePlans = [
    {
      id: 1,
      icon: 'ri-home-line',
      title: 'Residential',
      price: 49,
      features: ['Monthly Cleaning', '4 Booking Per day', 'Full Service Reservation'],
      highlighted: false
    },
    {
      id: 2,
      icon: 'ri-building-2-line',
      title: 'Apartments',
      price: 69,
      features: ['Monthly Cleaning', '4 Booking Per day', 'Full Service Reservation'],
      highlighted: true
    },
    {
      id: 3,
      icon: 'ri-building-line',
      title: 'Commercial',
      price: 79,
      features: ['Monthly Cleaning', '4 Booking Per day', 'Full Service Reservation'],
      highlighted: false
    }
  ]

  const businessPlans = [
    {
      id: 1,
      icon: 'ri-home-line',
      title: 'Startup',
      price: 99,
      features: ['Bi-weekly Cleaning', '8 Booking Per day', 'Priority Support'],
      highlighted: false
    },
    {
      id: 2,
      icon: 'ri-building-2-line',
      title: 'Professional',
      price: 149,
      features: ['Weekly Cleaning', 'Unlimited Bookings', 'Dedicated Manager'],
      highlighted: true
    },
    {
      id: 3,
      icon: 'ri-building-line',
      title: 'Enterprise',
      price: 199,
      features: ['Daily Cleaning', 'Unlimited Bookings', '24/7 Support'],
      highlighted: false
    }
  ]

  const plans = activeTab === 'house' ? housePlans : businessPlans

  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-header">
          <h2>Best Pricing <span>Plan</span></h2>
          
          <div className="pricing-tabs">
            <button 
              className={`tab-btn ${activeTab === 'house' ? 'active' : ''}`}
              onClick={() => setActiveTab('house')}
            >
              House
            </button>
            <button 
              className={`tab-btn ${activeTab === 'business' ? 'active' : ''}`}
              onClick={() => setActiveTab('business')}
            >
              Business
            </button>
          </div>
        </div>

        <div className="pricing-cards">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
            >
              <div className="card-icon">
                <i className={plan.icon}></i>
              </div>
              
              <h3 className="card-title">{plan.title}</h3>
              
              <div className="card-price">
                <span className="price">${plan.price}</span>
                <span className="period">/monthly</span>
              </div>

              <ul className="card-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <i className="ri-check-line"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="choose-btn">Choose Package</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingPlans
