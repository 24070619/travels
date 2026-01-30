import React from 'react'
import bg from '../assets/bg.svg'

const Bg = ({color}) => {
  return (

    <div  className={`w-full h-full bg-["#630f33"] overflow-hidden absolute top-0 -z-999`}>
     <img src={bg} alt="bg" className='opacity-25 object-cover h-full' />
     </div>)
}

export default Bg