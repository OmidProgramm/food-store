import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa';
import Button from '../Button/Button';
const Cards = ({ name,price, image }) => {
  return (
    <div className='p-4 md:p-5 rounded-xl flex flex-col h-[400-450px] md:h-[480-520px]'>
         {/* Card Icons */}
        <div className='basis-[15%] md:basis-{17%] flex justify-between items-center'>
            <span className='text-2xl mr-2 md:text-3xl text-blue-300'>
                <FaHeart/>
            </span>
            <button className='bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold text-lg md:text-xl px-2 py-2 rounded-lg box-border'>
                <FaPlus/>
            </button>
        </div>
        {/* Card Image */}
        <div className='basis-[60%] md:basis-[50%] mt-2'>
            <img src={image} alt={name} className='w-full h-full object-cover rounded-2xl md:rounded-3xl'/>
        </div>
        {/* Card Content */}
        <div className='text-center basis-[25%] md:basis-[30%] box-border'>
            <h3 className='text-pink-400 text-xl md:text-2xl font-semibold'>{name}</h3>
            <p className='text-blue-300 text-xl md:text-2xl font-bold mt-2 md:mt-4 mb-2 md:mb-3'>€{parseFloat(price).toFixed(2)}</p>
            <Button content="Shop Now"/>
        </div>
        
    </div>
  )
}

export default Cards;