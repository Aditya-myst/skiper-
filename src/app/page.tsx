import React from 'react'
import Navbar from '../components/navbar/navbar'
import HeroContent from '../components/navbar/landingPage/HeroContent'

import CarouselWrapper from '../components/homeCards/CardCarousel'
import TemplateCard from '@/components/homeCards/TemplateCard'
import SpecialCard from '@/components/homeCards/SpecialCard'
import ThemeChange from '@/components/homeCards/ThemeChange'


const page = () => {
  return (
    <div>
      <Navbar/>
      <HeroContent/>
      <CarouselWrapper/>
      <TemplateCard/>
      <SpecialCard/>
      <ThemeChange/>
    </div>
  )
}

export default page
