import React, { useEffect, useState } from 'react'
import './Navbar.css'
import vidyasityLogo from "/vidyasity-logo.png"
import { Link } from 'react-scroll';
import menu_icon from '../../assets/menu_icon.png'


const Navbar = () => {
  const [sticky, setSticky] = useState(false);           //this is used for usestate variabel sticky and setSticky and false is used for at startup it shows as transparent
  useEffect(() => {                                 //useEffect used for dynamic change navbar colour as transparent or blue
    window.addEventListener('scroll', () => {          //here scroll is default system event when we scroll from scrollbar then it occurs 
      window.scrollY > 50 ? setSticky(true) : setSticky(false);  //scrollY means scrolling vertically and when 50 px then color shows as dark blue otherwise transparent
    })
  }, [])
  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  }
  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <Link to='hero' smooth={true} offset={0} duration={500} className="logo-div"><img src={vidyasityLogo} alt="" className='logo' />Vidyasity</Link>
      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>
        <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
        <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
        <li className='contact-btn'><Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Contact us</Link></li>
      </ul>
      <img src={menu_icon} alt='' className='menu-icon' onClick={toggleMenu} />
    </nav>
  )
}

export default Navbar
