import React from 'react'

const Button = ({content}) => {
  return (
    
        <button className='bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-pink-700 transition-all duration-300 cursor-pointer'>
            {content}
        </button>
    
  )
}

export default Button