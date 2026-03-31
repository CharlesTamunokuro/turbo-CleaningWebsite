import React from 'react'
import './HowItWorks.css'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Free Quote & Booking',
      description: 'Contact us for a free, no-obligation quote. We\'ll discuss your cleaning needs and schedule a convenient time.',
      icon: 'ri-file-text-line'
    },
    {
      number: '02',
      title: 'Professional Cleaning',
      description: 'Our trained professionals arrive with eco-friendly products and equipment to thoroughly clean your space.',
      icon: 'ri-sparkling-line'
    },
    {
      number: '03',
      title: 'Relax & Enjoy',
      description: 'Sit back and enjoy your freshly cleaned space. We ensure complete satisfaction with our quality guarantee.',
      icon: 'ri-armchair-line'
    }
  ]

  return (
    <section className="how_it_works">
      <div className="how_container">
        <div className="how_header">
          <h6>How It Works</h6>
          <h2>Simple 3-Step Process</h2>
          <p>Get your space professionally cleaned in just three easy steps</p>
        </div>

        <div className="steps_wrapper">
          {steps.map((step, index) => (
            <div key={index} className="step_card">
              <div className="step_number">{step.number}</div>
              <div className="step_icon">
                <i className={step.icon}></i>
              </div>
              <div className="step_content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step_connector">
                  <i className="ri-arrow-right-line"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks