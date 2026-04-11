import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import Banner from '../components/Banner'
import Footer from '../components/Footer'
import Testimonials from '../components/Testimonials'

const Home = () => {
  return (
    <>
      <Hero />  
      <FeaturedSection />
      <Testimonials />
      <Banner />
    </>
  )
}

export default Home
