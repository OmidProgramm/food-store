import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa';
import Button from '../Button/Button';
const Cards = ({ name, category,price, image }) => {
  return (
    <div>
         {/* Card Icons */}
        <div className='text-blue-300'>
            <span>
                <FaHeart/>
            </span>
            <button>
                <FaPlus/>
            </button>
        </div>
        {/* Card Image */}
        <div>
            <img src={image} alt="" />
        </div>
        {/* Card Content */}
        <div>
            <h3 className='text-pink-400'>{name}</h3>
            <p className='text-blue-300'>{price}</p>
            <Button content="Shop Now"/>
        </div>
    </div>
  )
}

export default Cards;