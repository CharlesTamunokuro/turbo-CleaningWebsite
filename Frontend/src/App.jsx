import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './Components/Layout/Navbar/Nav.jsx'
import Footer from './Components/Layout/Footer/Footer.jsx'
import Home from './Pages/Home'
import Service from './Pages/Service'
import ServiceAreas from './Pages/ServiceAreas'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Blog from './Pages/Blog'
import HouseCleaning from './Pages/HouseCleaning'
import OfficeCleaning from './Pages/OfficeCleaning'
import IndustrialCleaning from './Pages/IndustrialCleaning'
import MoveInOutCleaning from './Pages/MoveInOutCleaning'
import DeepCleaning from './Pages/DeepCleaning'

function App() {
  return (
    <>
      <Nav />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service" element={<Service />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/services/house-cleaning" element={<HouseCleaning />} />
          <Route path="/services/office-cleaning" element={<OfficeCleaning />} />
          <Route path="/services/industrial-cleaning" element={<IndustrialCleaning />} />
          <Route path="/services/move-in-out-cleaning" element={<MoveInOutCleaning />} />
          <Route path="/services/deep-cleaning" element={<DeepCleaning />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App
