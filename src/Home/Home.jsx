import React from 'react'
import Leftside from '../Components/Content/Leftside/Leftside'
import MidSide from '../Components/Content/MidSide/MidSide'
import RightSide from '../Components/Content/RightSide/RightSide'

function Home() {
  return (
    <>
    <div className='grid grid-cols-12 mt-6 mb-6'>
      <div className='col-span-3'><Leftside/></div>
      <div className='col-span-6 '><MidSide/></div>
      <div className='col-span-3 '><RightSide/></div>
    </div>
    </>
  )
}

export default Home