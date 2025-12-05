import React from 'react'

import '../styles/Welcome.css';
import SunImage from '../assets/sun.jpg'
import MoonImage from '../assets/tree.jpg'

const Welcome = () => {
  return (
    <div className='main'>
      <h1>Welcome to the class</h1>
      <img src={ SunImage} alt="" />
      <img src={MoonImage} alt="" />
      </div>
  )
}

export default Welcome;