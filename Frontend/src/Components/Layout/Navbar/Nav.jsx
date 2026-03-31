import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Nav.css'
import Button from '../../Ui/Button/Button'

const Nav = () => {
  const navigate = useNavigate()
  const [menuActive, setMenuActive] = useState(false)
  const [navbarScrolled, setNavbarScrolled] = useState(false)
  const [phoneActive, setPhoneActive] = useState(false)
  const [isNavbarVisible, setIsNavbarVisible] = useState(true)
  const [prevScrollY, setPrevScrollY] = useState(0)

  const handleToggle = () => {
    setMenuActive(!menuActive)
  }

  const handlePhoneClick = () => {
    setPhoneActive(!phoneActive)
  }

  const handleNavLink = (path) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => {
      navigate(path)
      setMenuActive(false)
    }, 500)
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Check if navbar should be scrolled (dark background)
      if (currentScrollY > 100) {
        setNavbarScrolled(true)
      } else {
        setNavbarScrolled(false)
      }

      // Get the height of the footer (approximately)
      const footer = document.querySelector('footer')
      const footerStart = footer ? footer.offsetTop - 100 : document.documentElement.scrollHeight - 500

      // If scrolling down and not near the top, hide navbar
      // If scrolling up, show navbar
      // Always show navbar when near footer
      if (currentScrollY > prevScrollY && currentScrollY > 300 && currentScrollY < footerStart) {
        setIsNavbarVisible(false)
      } else {
        setIsNavbarVisible(true)
      }

      setPrevScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevScrollY])

  return (
    <>
   
     <nav className={`navbar ${navbarScrolled ? 'scrolled' : ''} ${!isNavbarVisible ? 'hidden' : ''}`}>
            <div className="logo">
                <h2>
                    <a onClick={() => handleNavLink('/')} style={{ cursor: 'pointer' }}>
                        Hybrid<span>Services</span>
                    </a>
                </h2>
            </div>
            <ul className={`menu ${menuActive ? 'active' : ''}`}>
                <li>
                    <a onClick={() => handleNavLink('/service')} style={{ cursor: 'pointer' }}>Service</a>
                </li>
                {/* <li>
                    <a onClick={() => handleNavLink('/service-areas')} style={{ cursor: 'pointer' }}>Service areas</a>
                </li> */}
                <li>
                    <a onClick={() => handleNavLink('/about')} style={{ cursor: 'pointer' }}>About us</a>
                </li>
                <li>
                    <a onClick={() => handleNavLink('/contact')} style={{ cursor: 'pointer' }}>Contact us</a>
                </li>
                {/* <li>
                    <a onClick={() => handleNavLink('/blog')} style={{ cursor: 'pointer' }}>Blog</a>
                </li> */}
            </ul>
            <div className="nav_right">
                <div className="number">
                    <i className="ri-phone-line"></i>
                    <div className="number_btn_wrap">
                        <span>
                            <a href="tel:+1 (456) 768-7053">+1 (456) 768-7053</a>
                        </span>
                        <span>
                            
                            <a href="tel:+1 (456) 768-7053">+1 (456) 768-7053</a>
                        </span>
                    </div>
                </div>
                {/* <i className="fa-solid fa-magnifying-glass search"></i> */}
                    <Button/>
                <i className="fa-solid fa-magnifying-glass nav_right_icon"></i>
                <i className="fa-solid fa-phone nav_right_icon" onClick={handlePhoneClick}></i>
                <i className="fa-solid fa-bars nav_right_icon" onClick={handleToggle}></i>
            </div>
            {phoneActive && (
              <div className="phone_display">
                <a href="tel:+1 (456) 768-7053">+1 (456) 768-7053</a>
              </div>
            )}
        </nav>
    
    </>
  )
}

export default Nav