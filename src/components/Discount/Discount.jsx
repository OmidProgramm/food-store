import React from 'react';
import Button from '../Button/Button';
import discountFruit from '../../assets/images/discount_fruit.png';
const Discount = () => {
  return (
    <section
  className="
    relative
    bg-cover md:bg-contain
    bg-center md:bg-right
    bg-no-repeat
    rounded-xl
    overflow-hidden
    py-10
  "
  style={{ backgroundImage: `url(${discountFruit})` }}
>
  
  <div className="absolute inset-0 bg-black/40 md:hidden" />

  <div className="
    relative
    flex flex-col md:flex-row
    max-w-6xl mx-auto
    px-6 md:px-10
    text-white md:text-inherit
  ">
    
    <span className="
      text-red-500
      text-5xl md:text-8xl
      font-bold
      md:-rotate-90
      md:self-center
      mb-4 md:mb-0
    ">
      20%
    </span>

    <div className="max-w-md">
      <h3 className="text-pink-400 text-lg sm:text-xl md:text-2xl font-semibold">
        First Order Discount
      </h3>

      <p className="text-blue-200 mb-3 md:text-blue-300 text-sm sm:text-base md:text-lg mt-2 line-clamp-2 w-[88%]">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo adipisci vitae nam laborum.
      </p>

      <Button content="Get a Discount" />
    </div>

  </div>
</section>
  )
}

export default Discount