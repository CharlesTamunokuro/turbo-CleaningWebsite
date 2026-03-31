import React, { useState } from 'react'
import './ElevatingCleanliness.css'
import HeroImage from '../../assets/Images/hero2.jpg'
import growth_img1 from '../../assets/Images/hero3.jpg'
import growth_img2 from '../../assets/Images/growth-close_img2.webp'
import growth_img3 from '../../assets/Images/hero4.jpg'

const ElevatingCleanliness = () => {
  return (
    <section className="elevating-section">
      <div className="elevating-container">
        <div className="elevating-left">
          <div className="elevating-content">
            <h1>Elevating <br /> Home Cleanliness</h1>
            <p>At trix, we go beyond home cleaning. Our mission is to bring you a completely spotless home of yours. We provide quality services with highly trained professionals, so turn everyday spaces into sparkling sanctuaries!</p>
            
            <div className="elevating-btns">
              <button className="btn-book">
                <span>Book a Cleaning Now</span>
              </button>
              <button className="btn-call">
                <span>Call</span>
              </button>
            </div>
          </div>
        </div>

        <div className="elevating-right">
          <div className="elevating-image-wrapper">
            <img src={HeroImage} alt="Professional Cleaner" className="elevating-main-image" />
            
            <img src={growth_img1} alt="Service 1" className="elevating-card-img card-img-topleft" />
            <img src={growth_img3} alt="Service 3" className="elevating-card-img card-img-bottomright" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ElevatingCleanliness
