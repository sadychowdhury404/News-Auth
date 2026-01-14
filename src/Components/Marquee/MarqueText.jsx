import React from 'react'
import Marquee from 'react-fast-marquee'

function MarqueText() {
  return (
    <>
    <div className='my-10 bg-slate-300 flex p-4 rounded-md'>
        <button className='uppercase btn btn-secondary'>breaking news</button>
        <Marquee pauseOnClick  className='font-bold' >
বাংলাদেশ টি-২০ বিশ্বকাপের ম্যাচগুলো ভারতে খেলবে না — নিরাপত্তা কারণ দেখিয়ে ক্রিকেট বোর্ড (BCB) আইসিসিকে অন্যান্য ভেন্যুর অনুরোধ করেছে।
</Marquee>
    </div>
    </>
  )
}

export default MarqueText