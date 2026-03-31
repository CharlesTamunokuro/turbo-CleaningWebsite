import React from 'react'
import './ChooseUS.css'

const ChooseUS = () => {
  const teamItems = [
    {
      icon: 'ri-home-building-line',
      title: 'Free Quote & Instant Pricing',
      description: 'Get instant pricing and get your free quote cleaning all online.'
    },
    {
      icon: 'ri-tools-line',
      title: 'Equipment & Supplies Provided',
      description: 'Our cleaners provide all the essential equipment & supplies.'
    },
    {
      icon: 'ri-shield-check-line',
      title: '100% Satisfaction Guarantee',
      description: 'If you\'re not happy with your cleaning, we\'ll be back to fix the missed areas for free.'
    },
    {
      icon: 'ri-verified-badge-line',
      title: 'Vetted & Background Checked Cleaners',
      description: 'Our cleaners go through a rigorous hiring process to make sure your home is in safe hands.'
    }
  ]

  const counterItems = [
    { icon: 'ri-time-line', number: '15', suffix: '+', label: 'years experience' },
    { icon: 'ri-home-smile-line', number: '10', suffix: '+', label: 'homes cleaned last year' },
    { icon: 'ri-time-flash-line', number: '500', suffix: '+', label: 'saved hours for our clients' },
    { icon: 'ri-star-smile-line', number: '95', suffix: '%', label: 'of our clients hire us again' }
  ]

  return (
    <section className="teams">
      <div className="team_title section_title">
        <h6>why choose us</h6>
        <h2>We Are Experienced & We Have Expert Teams</h2>
      </div>
      <div className="team_wrapper">
        {teamItems.map((item, index) => (
          <div key={index} className="team_item">
            <div className="team_icon">
              <i className={item.icon}></i>
            </div>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      <div className="counter">
        {counterItems.map((item, index) => (
          <div key={index} className="counter_col">
            <div className="counter_icon">
              <i className={item.icon}></i>
            </div>
            <h4>
              <span>{item.number}</span>
              <span>{item.suffix}</span>
            </h4>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
      {/* <div className="teams_btn">
        <button className="btn2">
          <div className="btn_wrap2">
            <span>Cleaning Process</span>
            <span>Cleaning Process</span>
          </div>
        </button>
        <div className="button_box1"></div>
        <div className="button_box2"></div>
      </div> */}
    </section>
  )
}

export default ChooseUS
