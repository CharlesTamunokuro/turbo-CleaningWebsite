import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Service.css'
import HowItWorks from '../Components/Section/HowItWorks'

const Service = () => {
  const navigate = useNavigate()

  const services = [
    {
      id: 1,
      title: 'House Cleaning',
      description: 'Professional residential cleaning services for homes of all sizes. Deep cleaning of bedrooms, bathrooms, kitchens, and living areas with eco-friendly products.',
      icon: 'ri-home-line',
      features: ['Dust & Vacuum', 'Kitchen Cleaning', 'Bathroom Sanitization', 'Floor Mopping'],
      path: '/services/house-cleaning'
    },
    {
      id: 2,
      title: 'Office Cleaning',
      description: 'Expert commercial office cleaning maintaining a professional work environment. Includes desks, common areas, restrooms, and break rooms.',
      icon: 'ri-building-2-line',
      features: ['Desk Cleaning', 'Floor Maintenance', 'Restroom Sanitization', 'After-Hours Service'],
      path: '/services/office-cleaning'
    },
    {
      id: 3,
      title: 'Industrial Cleaning',
      description: 'Specialized industrial facility cleaning with heavy-duty equipment. Perfect for warehouses, factories, and manufacturing spaces.',
      icon: 'ri-bank-line',
      features: ['Heavy-Duty Equipment', 'Safety Certified', 'Minimal Downtime', 'Hazard Handling'],
      path: '/services/industrial-cleaning'
    },
    {
      id: 4,
      title: 'Move In & Out Cleaning',
      description: 'Complete move-in and move-out cleaning services ensuring properties are pristine for new occupants or departure.',
      icon: 'ri-loop-left-line',
      features: ['Complete Property Clean', 'Inspection Ready', 'Flexible Timing', 'Detail Oriented'],
      path: '/services/move-in-out-cleaning'
    },
    {
      id: 5,
      title: 'Deep Cleaning',
      description: 'Intensive deep cleaning service reaching every corner and crevice. Ideal for seasonal cleaning or special occasions.',
      icon: 'ri-water-flash-line',
      features: ['Thorough Sanitization', 'Eco-Friendly Products', 'Time-Saving', 'Complete Coverage'],
      path: '/services/deep-cleaning'
    }
  ]

  const handleServiceClick = (path) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => navigate(path), 500)
  }

  const addOns = [
    {
      id: 1,
      title: 'Inside Empty Refrigerator / Freezer',
      price: '$35',
      icon: 'ri-refrigerator-line'
    },
    {
      id: 2,
      title: 'Inside Occupied Refrigerator / Freezer',
      price: '$35',
      icon: 'ri-refrigerator-line'
    },
    {
      id: 3,
      title: 'Clean Exterior of Kitchen Cabinets',
      price: '$35',
      icon: 'ri-layout-grid-line'
    },
    {
      id: 4,
      title: 'Oven & Stovetop Deep Cleaning',
      price: '$40',
      icon: 'ri-fire-line'
    },
    {
      id: 5,
      title: 'Window Washing (Exterior)',
      price: '$50',
      icon: 'ri-window-line'
    },
    {
      id: 6,
      title: 'Carpet Shampooing & Steam Cleaning',
      price: '$45',
      icon: 'ri-landscape-line'
    }
  ]

  return (
    <div className="service_page">
      {/* Hero Section */}
      <section className="service_hero">
        <div className="service_hero_content">
          <h1>Our Professional Cleaning Services</h1>
          <p>Comprehensive cleaning solutions tailored to meet all your needs across Scotland</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services_section">
        <div className="services_wrapper">
          <div className="section_header">
            <h2>All Services</h2>
            <p>Choose from our range of specialized cleaning services</p>
          </div>

          <div className="services_grid">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                className="service_card"
                onClick={() => handleServiceClick(service.path)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleServiceClick(service.path)
                }}
              >
                <div className="card_header">
                  <div className="service_icon">
                    <i className={service.icon}></i>
                  </div>
                  <span className="service_number">0{index + 1}</span>
                </div>

                <div className="card_content">
                  <h3>{service.title}</h3>
                  <p className="description">{service.description}</p>

                  <div className="features">
                    <p className="features_label">What's Included:</p>
                    <ul>
                      {service.features.map((feature, idx) => (
                        <li key={idx}>
                          <i className="ri-check-line"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="card_footer">
                    <span>Learn More</span>
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </div>

                <div className="card_border"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="addons_section">
        <div className="addons_wrapper">
          <div className="addons_header">
            <p className="addons_label">ADD-ON SERVICES</p>
            <h2>Add-On Services For A Deeper Clean</h2>
            <p className="addons_description">Our services go beyond a basic cleaning. Before each visit, you can choose the add-ons that will make your life simpler.</p>
          </div>

          <div className="addons_grid">
            {addOns.map((addon) => (
              <div key={addon.id} className="addon_card">
                <div className="addon_icon">
                  <i className={addon.icon}></i>
                </div>
                <div className="addon_info">
                  <span className="addon_price">{addon.price} extra</span>
                  <h4>{addon.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* CTA Section */}
      <section className="service_cta">
        <div className="cta_content">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today for a free quote and let us help you maintain a clean and healthy space</p>
          <button className="cta_button">Get Free Quote</button>
        </div>
      </section>
    </div>
  )
}

export default Service
