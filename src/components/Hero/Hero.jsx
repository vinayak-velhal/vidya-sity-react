import React from 'react'
import { Link } from 'react-scroll';
import './Hero.css' 

const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>We Ensure better education for a better world</h1>
        <p>Our cutting-edge curriculum is designed to empower students
        with the knowledge, skills, and experiences needed to excel in
        the dynamic field of education</p>
        <button className='btn'><Link to='program' smooth={true} offset={-260} duration={500}>Explore More</Link></button>
      </div>
    </div>
  )
}

export default Hero
