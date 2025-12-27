import React from 'react';
import shopping from '../../assets/images/shopping.png';
import fruit from '../../assets/images/fruit.png';
import Button from '../Button/Button';

const Hero = () => {
  return (
    <section>
        <div className='max-w-350 min-h-screen mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-35'>
            {/* Hero Content */}
            <div className='flex-1'>
                <span className='bg-pink-400 text-blue-700 font-bold text-lg px-5 py-2 rounded-full'>Sell Best Quality...</span>
                <h1 className='md:text-7xl/20 text-5xl/14 mt-4 font-bold text-blue-400'>Bio Organic <span className='text-pink-400'>Fruits</span> & <span className='text-pink-400'>Food</span> in Berlin</h1>
                <p className='text-blue-300 md:text-lg text-md max-w-132.5 mt-5 mb-10'>
                    Bread rich in beneficial nutrients. All our products are fresh and healthy .
                </p>
                <Button content="Shop Now"/>
            </div>

            {/* Hero Image */}
            <div className='flex-1 mt-3'>
                <img src={fruit} alt="Hero Image" className='rounded-[90px]'/>
            </div>
        </div>
    </section>
  )
}

export default Hero;
