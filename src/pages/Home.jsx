import React from 'react'
import HeroSection from '../components/HeroSection'
import SecondSection from '../components/SecondSection'
import NanoSyrub from '../components/NanoSyrub'
import FourSection from '../components/FourSection'
import OfficialRetail from '../components/OfficialRetail'
import Cherry from '../components/Cherry.jsx'
import LastSection from '../components/LastSection.jsx'




const Home = () => {
  return (
    <div className="overflow-x-hidden max-w-full">
      <HeroSection />
      <SecondSection />
      <NanoSyrub />
      <FourSection />
      <OfficialRetail />
      <Cherry />
      <LastSection />
    </div>
  )
}

export default Home