import React from 'react'
import Leftside from '../Components/Content/Leftside/Leftside'
import MidSide from '../Components/Content/MidSide/MidSide'
import RightSide from '../Components/Content/RightSide/RightSide'

function Home() {
  return (
    <>
    <div className='grid  md:grid-cols-12 mt-6 mb-6'>
      <div className='md:col-span-3'><Leftside/></div>
      <div className='md:col-span-6 '><MidSide/></div>
      <div className='md:col-span-3 '><RightSide/></div>
    </div>
    </>
  )
}

export default Home