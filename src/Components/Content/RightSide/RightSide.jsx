import React, { useContext } from 'react'
import { DiGithub } from 'react-icons/di'
import { FaTwitterSquare } from 'react-icons/fa'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6'
import { GrGithub, GrGoogle } from 'react-icons/gr'
import { AuthContext } from '../../../Provider/AuthProvider'

function RightSide() {
  const {handleGoogleLogIn,user,handleGithub}=useContext(AuthContext)
  // console.log(user,'right')
  return (
    <>
    <div className='px-2 mt-4 md:px-0 md:mt-0'>

      <div className='space-y-2 '>

      <h1 className='flex justify-center mx-auto text-xl font-bold'>Login With</h1>
      <div className='flex flex-col space-y-2'>
        <button onClick={()=>{handleGoogleLogIn()}} className='btn bg-gray-700 text-lg rounded-md text-white'><GrGoogle/> Google</button>
        <button onClick={()=>{handleGithub()}} className='btn bg-gray-700 text-lg rounded-md text-white'><GrGithub/> Github</button>
      </div>
    </div>

     <div className="py-10 space-y-2  ">
                <h1 className="text-2xl font-bold">Find Us On</h1>
                <div className="">
                    <a className="flex items-center gap-4 border rounded-t-lg p-3"> <FaFacebook></FaFacebook> Facebook</a>
                    <a className="flex items-center gap-4 border-x p-3"><FaTwitterSquare/> Twitter</a>
                    <a className="flex items-center gap-4 border rounded-b-lg p-3"><FaInstagram/> Instagram</a>
                </div>

            </div>

    {/* CONTENT 3 */}
    {/* <div className="space-y-4">
      <h1 className="text-2xl font-bold">Q-Zone</h1>
      <div className="space-y-4">

        <div className="flex justify-center flex-col items-center">
          <img src={img} alt="img1" className="h-[260px]"/>
          <p className="text-lg font-bold">Cartoon</p>
        </div>
        <div className="flex justify-center flex-col items-center">
          <img src={img2} alt="img1" className="h-[260px] w-[230px] rounded-sm"/>
          <p className="text-lg font-bold">Gaming</p>
        </div>
        <div className="flex justify-center flex-col items-center">
          <img src={img3} alt="img1" className="h-[260px] w-[230px] rounded-sm"/>
          <p className="text-lg font-bold">Design</p>
        </div>

      </div>
    </div> */}


    {/* CONTENT 4 */}
{/* <div className="h-[500px] w-[240px] opacity-220 rounded-md flex flex-col justify-center items-center mx-auto px-4 gap-6 text-center bg-center bg-no-repeat text-white"style={{backgroundImage:`url(${backg})`}}>
  <h1 className="text-3xl font-bold">Create an Amazing Newspaper</h1>
  <p className="text-lg">Discover thousands of options, easy to customize layouts, one-click to import demo and much more..</p>
  <button className="uppercase btn btn-primary">Learn More</button>
</div> */}

      </div>


      
    </>
  )
}

export default RightSide