import React from 'react';
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";


export const Navbar = () => {
  return (
    <header>
        <nav className='max-w-350 mx-auto px-10 h-[14vh] flex justify-between items-center'>
            {/* Logo */}
            <a href="#" className='text-blue-300 text-3xl font-bold'>Sho<span className='text-pink-400 uppercase'>pp</span>ing</a>

            {/* Desktop Menu */}
            <ul className='flex items-center text-pink-400 gap-x-15'>
                <li><a href="" className='text-blue-300 font-semibold tracking-wider hover:text-green-400 '>Home</a></li>
                <li><a href="" className='font-semibold tracking-wider hover:text-green-400'>About us</a></li>
                <li><a href="" className='font-semibold tracking-wider hover:text-green-400'>Process</a></li>
                <li><a href="" className='font-semibold tracking-wider hover:text-green-400'>Contact us</a></li>
            </ul>

            {/* Nav Action */}
            <div className='flex items-center gap-x-5'>
              {/* Input Field */}
              <div className='flex bg-blue-400 p-1 border-orange-500 rounded-full'>
                <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-0 text-black'/>
                <button className='bg-gradient-to-b from-pink-200 to-pink-600 text-black w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                  <IoSearch />
                </button>
              </div>

              <a href="" className='text-blue-400 text-2xl'>
                <GoHeartFill />
              </a>
              <a href="" className='text-blue-400 text-2xl'>
                <HiMiniShoppingBag />
              </a>
            </div>

        </nav>
    </header>
  )
}
