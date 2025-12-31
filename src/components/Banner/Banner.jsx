import React from 'react'

const Banner = ({title}) => {
  return (
    <div className='h-[35vh] mt-25 flex justify-center items-center bg-fuchsia-300'>
        <h2 className='text-5xl text-pink-400 p-5 rounded-xl font-bold '>{title}</h2>
    </div>
  )
}

export default Banner;