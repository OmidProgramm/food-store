import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa';
import Button from '../Button/Button';
const Cards = ({ name,price, image }) => {
  return (
    <div className='p-5 rounded-xl'>
         {/* Card Icons */}
        <div className=' flex justify-between'>
            <span className='text-3xl text-blue-300'>
                <FaHeart/>
            </span>
            <button className='bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold text-xl px-4 py-3 rounded-lg'>
                <FaPlus/>
            </button>
        </div>
        {/* Card Image */}
        <div className='w-full h-50'>
            <img src={image} alt={name} className='w-full h-full object-contain mx-auto'/>
        </div>
        {/* Card Content */}
        <div className='text-center'>
            <h3 className='text-pink-400 text-2xl font-semibold'>{name}</h3>
            <p className='text-blue-300 text-2xl font-bold mt-4 mb-3'>€{parseFloat(price).toFixed(2)}</p>
            <Button content="Shop Now"/>
        </div>
        
    </div>
  )
}

export default Cards;