import { Rating } from '@smastrom/react-rating'
import React, { useEffect, useState } from 'react'
import { BiBookBookmark, BiShare } from 'react-icons/bi'
import { LuBookMarked } from 'react-icons/lu'
import '@smastrom/react-rating/style.css'

function MidSide() {
  const[news,setNews]=useState([])
  const[slice,setSlice]=useState(200)

  // console.log(news)
  useEffect(()=>{
    fetch("/public/News/News.json")
    .then(res=>res.json())
    .then(data=>setNews(data))
  },[])
  return (
    <>
    <div className='space-y-12 px-2 md:h-screen md:overflow-x-scroll'>
      {news.map((n)=>(
        <div key={n.id}  className='px-2 space-y-6 border p-2 border-amber-200'>

        {/* Content 1 */}

        <div className='flex justify-between items-center '>
          <div className='flex gap-2 items-center'>
            <img src={n.author.img} alt="" className='w-16 rounded-full' />
            <span>
              <p>{n.author.name}</p>
              <p>{n.author.published_date}</p>
            </span>
          </div>
            <span className='flex text-xl gap-2'>
              <p><LuBookMarked/></p>
              <p><BiShare/></p>
            </span>
        </div>

                {/* Content 2 */}
                <div className='space-y-2'>
                  <p className='font-bold text-xl'>{n.title}</p>
                  <img src={n.image_url} alt="" />
        
           <p className='text-lg'>{n.details.slice(0, slice)}</p>
                {slice == 200 ? <button className='text-blue-900 text-lg underline cursor-pointer' onClick={() => setSlice(n.details.length)} >read more</button> :
                    <button className='text-blue-900 text-lg underline cursor-pointer' onClick={() => setSlice(200)} >read less</button>}

                </div>

                {/* content 3 */}
                <div className='flex justify-between items-center'>
                  <div className=''><Rating
      style={{ maxWidth: 120 }}
      value={n.rating.number}
     
      readOnly
    /></div>
    <p>{n.total_view}</p>
                </div>

        </div>
      ))}
    </div>
    </>
  )
}

export default MidSide