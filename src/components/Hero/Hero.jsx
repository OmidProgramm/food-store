import React from 'react';
import shopping from '../../assets/images/shopping.png';

const Hero = () => {
  return (
    <section>
        <div className='max-w-350 mx-auto px-10'>
            {/* Hero Content */}
            <div>
                <span className='bg-pink-400 text-black text-lg px-5 py-2 rounded-full'>Sell Best Quality...</span>
                <h1 className='text-7xl font-bold text-blue-400'>Bio Organic <span className='text-pink-400'>Fruits</span> & <span className='text-pink-400'>Food</span> in Berlin</h1>
                <p className='text-blue-300 text-lg'>
                    Bread rich in beneficial nutrients. All our products are fresh and healthy .
                </p>
            </div>

            {/* Hero Image */}
            <div>
                <img src={shopping} alt="Hero Image" />
            </div>
        </div>
    </section>
  )
}

export default Hero;
