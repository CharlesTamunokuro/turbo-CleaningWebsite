import React from 'react'
import Hero from '../Components/Section/Hero'
import ElevatingCleanliness from '../Components/Section/ElevatingCleanliness'
import PricingPlans from '../Components/Section/PricingPlans'
import ChooseUS from '../Components/Section/ChooseUS'
import Services from '../Components/Section/Services'
import HowItWorks from '../Components/Section/HowItWorks'
import Testimonials from '../Components/Section/Testimonials'

const Home = () => {
  return (
  
    <>
    <Hero />
    <ElevatingCleanliness />
    <Services />
    <HowItWorks />
    <ChooseUS />
    <PricingPlans />
    <Testimonials />
    </>
  )
}

export default Home
