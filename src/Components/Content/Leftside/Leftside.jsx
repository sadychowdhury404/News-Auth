import React from 'react'
import Category from '../../LeftSide/Category'
import Card from '../../LeftSide/Card'

function Leftside() {
  return (
    <>
    <div className='md:h-screen md:overflow-scroll'>

   <Category/>
   <Card/>
    </div>
    </>
  )
}

export default Leftside