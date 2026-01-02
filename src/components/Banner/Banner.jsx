import React from 'react'

const Banner = ({title,bgImage}) => {
  return (
    <div className='h-[35vh] mt-25 flex justify-center items-center bg-center bg-cover bg-no-repeat relative'
    style={{backgroundImage:`url(${bgImage})`}}
    >
        <h2 className='text-5xl text-pink-400 p-5 rounded-xl font-bold z-10'>{title}</h2>
        <div className='bg-black/50 absolute inset-0'></div>
    </div>
  )
}

export default Banner;