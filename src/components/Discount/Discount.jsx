import React from 'react';
import Button from '../Button/Button';
import discountFruit from '../../assets/images/discount_fruit.png';
const Discount = () => {
  return (
    <section>
        <div className='py-10 max-w-350 mx-auto px-10 flex'>
            <span className='text-red-500 text-5xl font-bold transform -rotate-90 h-fit self-center'>20%</span>
            <div className='max-w-175'>
                <h3 className='text-pink-400 text-lg sm:text-xl md:text-2xl font-semibold'>First Order Discount</h3>
                <p className='text-blue-300 text-sm sm:text-base md:text-lg mt-2 line-clamp-2'>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo adipisci vitae nam laborum.
                </p>
                <Button content="Get a Discount"/>
            </div>
        </div>
    </section>
  )
}

export default Discount