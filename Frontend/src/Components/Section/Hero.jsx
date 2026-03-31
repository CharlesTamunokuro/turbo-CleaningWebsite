import React from 'react'
import './Hero.css'
import growth_img1 from '../../Assets/Images/growth-close_img1.webp'
import growth_img2 from '../../Assets/Images/growth-close_img2.webp'
import growth_img3 from '../../Assets/Images/growth-close_img3.webp'    

const Hero = () => {
  return (
    
    <section className="hero">
            <div className="hero_container">
                <div className="hero_box">
                    <h1>Premium Residential & Commercial Cleaning Services</h1>
                    <p>Stop wasting your precious free time cleaning, relax while we make your home sparkle!</p>
                    <div className="hero_btns">
                        <a href="#quote">
                            <button className="btn">
                                <div className="btn_wrap">
                                    <span>Free Quote</span>
                                    <span>Free Quote</span>
                                </div>
                            </button>
                        </a>
                        <a href="./Service.html">
                            <button className="btn2">
                                <div className="btn_wrap2">
                                    <span>Our Service</span>
                                    <span>Our Service</span>
                                </div>
                            </button>
                        </a>
                    </div>
                    <ul>
                        <li>
                            <i className="fa-solid fa-check"></i>
                            <span>Professional</span>
                        </li>
                        <li>
                            <i className="fa-solid fa-check"></i>
                            <span>Friendly</span>
                        </li>
                        <li>
                            <i className="fa-solid fa-check"></i>
                            <span>Convenient</span>
                        </li>
                    </ul>
                    <img src={growth_img1} alt="growth-close_img1" id="growth_img1"/>
                    <img src={growth_img2} alt="growth-close_img2" id="growth_img2"/>
                    <img src={growth_img3} alt="growth-close_img3" id="growth_img3"/>
                </div>
            </div>
        </section>

        
    
  )
}

export default Hero