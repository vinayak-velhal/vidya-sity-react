import React, { useRef } from 'react'
import './Testimonials.css'
import rightArrow from "../../assets/right-arrow.png"
import leftArrow from "../../assets/left-arrow.png"
import user_1 from "../../assets/user_1.png"
import user_2 from "../../assets/user_2.png"
import user_3 from "../../assets/user_3.png"
import user_4 from "../../assets/user_4.png"

const Testimonials = () => {

  const slider = useRef();
  let tx = 0;
  const slideForward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  }
  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  }

  return (
    <div className='testimonials'>
      <img src={rightArrow} alt="" className='next-btn' onClick={slideForward} />
      <img src={leftArrow} alt="" className='back-btn' onClick={slideBackward} />
      <div className='slider'>
        <ul ref={slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_1} alt="" />
                <div>
                  <h3>William Jackson 1</h3>
                  <span>Vidyasity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Vidysity was one of
                the best decisions I've ever made. The supportive
                community, state-of-the-art facilities, and commitment
                to academic excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_2} alt="" />
                <div>
                  <h3>William Jackson 2</h3>
                  <span>Vidyasity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Vidysity was one of
                the best decisions I've ever made. The supportive
                community, state-of-the-art facilities, and commitment
                to academic excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_3} alt="" />
                <div>
                  <h3>William Jackson 3</h3>
                  <span>Vidyasity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Vidysity was one of
                the best decisions I've ever made. The supportive
                community, state-of-the-art facilities, and commitment
                to academic excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_4} alt="" />
                <div>
                  <h3>William Jackson 4</h3>
                  <span>Vidyasity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Vidysity was one of
                the best decisions I've ever made. The supportive
                community, state-of-the-art facilities, and commitment
                to academic excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
