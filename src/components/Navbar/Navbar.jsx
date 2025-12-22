import React from 'react';


export const Navbar = () => {
  return (
    <header className='bg-white'>
        <nav className='max-w-350 mx-auto px-10 h-[14vh] flex justify-between items-center'>
            {/* Logo */}
            <a href="#" className='text-3xl font-bold'>Sh<span className='text-orange-400 uppercase'>o</span>pping</a>

            {/* Desktop Menu */}
            <ul className='flex items-center'>
                <li><a href="">Home</a></li>
                <li><a href="">About us</a></li>
                <li><a href="">Process</a></li>
                <li><a href="">Contact us</a></li>
            </ul>

        </nav>
    </header>
  )
}
