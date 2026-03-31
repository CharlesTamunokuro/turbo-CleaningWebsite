import React from 'react'
import './Services.css'
import { useNavigate } from 'react-router-dom'

const Services = () => {
  const navigate = useNavigate()

  const services = [
    {
      icon: 'ri-home-line',
      title: 'House Cleaning',
      description: 'Professional residential cleaning services for homes of all sizes. Deep cleaning of bedrooms, bathrooms, kitchens, and living areas.',
      link: '/services/house-cleaning'
    },
    {
      icon: 'ri-building-2-line',
      title: 'Office Cleaning',
      description: 'Expert commercial office cleaning maintaining a professional work environment. Includes desks, common areas, and restrooms.',
      link: '/services/office-cleaning'
    },
    {
      icon: 'ri-bank-line',
      title: 'Industrial Cleaning',
      description: 'Specialized industrial facility cleaning with heavy-duty equipment. Perfect for warehouses, factories, and manufacturing spaces.',
      link: '/services/industrial-cleaning'
    },
    {
      icon: 'ri-loop-left-line',
      title: 'Move In & Out Cleaning',
      description: 'Complete move-in and move-out cleaning services ensuring properties are pristine for new occupants or departure.',
      link: '/services/move-in-out-cleaning'
    },
    {
      icon: 'ri-water-flash-line',
      title: 'Deep Cleaning',
      description: 'Intensive deep cleaning service reaching every corner and crevice. Ideal for seasonal cleaning or special occasions.',
      link: '/services/deep-cleaning'
    }
  ]

  const handleServiceClick = (link) => {
    navigate(link)
  }

  return (
    <section className="services">
      <div className="services_container">
        <div className="services_header">
          <h6>Our Services</h6>
          <h2>Professional Cleaning Services</h2>
          <p>Choose from our range of specialized cleaning services tailored to your specific needs</p>
        </div>

        <div className="services_grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service_card"
              onClick={() => handleServiceClick(service.link)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleServiceClick(service.link)
              }}
            >
              <div className="service_icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service_arrow">
                <i className="ri-arrow-right-line"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

