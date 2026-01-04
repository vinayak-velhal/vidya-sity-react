import React from 'react'
import './Campus.css'
import gallery_1 from '../../assets/gallery_1.png'
import gallery_2 from '../../assets/gallery_2.png'
import gallery_3 from '../../assets/gallery_3.png'
import gallery_4 from '../../assets/gallery_4.png'
import rightArrow from '../../assets/right-arrow.png'


const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallery_1} alt="img1" />
        <img src={gallery_2} alt="img2" />
        <img src={gallery_3} alt="img3" />
        <img src={gallery_4} alt="img4" />
      </div>
    </div>
  );
}

export default Campus
