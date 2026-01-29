import { useEffect, useState } from 'react';
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2,TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";


export const Navbar = () => {
  const [showMenu,setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleMenu = ()=>{
    setShowMenu(!showMenu);
  }
  useEffect(()=>{
    const handelScroll = ()=>{
      setIsScrolled(window.scrollY>10);
    }
    window.addEventListener('scroll',handelScroll);
    return ()=> window.removeEventListener('scroll',handelScroll)
  },[])
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${isScrolled?'drop-shadow-[0_4px_25px_rgba(0,0,0,0.5)]':''}`}>
        <nav className='max-w-350 mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center'>
            {/* Logo */}
            <Link to="." className='text-blue-300 text-3xl font-bold'>Sho<span className='text-pink-400 uppercase'>pp</span>ing</Link>

            {/* Desktop Menu */}
            <ul className='md:flex items-center text-pink-400 gap-x-15 hidden'>
                <li><Link to="" className='text-blue-300 font-semibold tracking-wider hover:text-green-400 '>Home</Link></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>About</span></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>Process</span></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>Contact</span></li>
            </ul>

            {/* Nav Action */}
            <div className='flex items-center gap-x-5'>
              {/* Input Field */}
              <div className='md:flex bg-blue-400 p-1 border-orange-500 rounded-full hidden'>
                <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-0 text-black'/>
                <button className='bg-linear-to-b from-pink-200 to-pink-600 text-black w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                  <IoSearch />
                </button>
              </div>

              <span className='text-blue-400 text-2xl cursor-pointer'>
                <GoHeartFill />
              </span>
              <span className='text-blue-400 text-2xl cursor-pointer'>
                <HiMiniShoppingBag />
              </span>

              {/* Hamburger */}
              <span className='text-blue-400 text-3xl md:hidden cursor-pointer' onClick={toggleMenu}>
                {showMenu? <TbMenu3 />: <TbMenu2 />}
              </span>
            </div>
 
             {/* Mobile Menu */}
            <ul className={`flex flex-col gap-y-12 bg-blue-950/25 backdrop-blur-lg rounded-xl shadow-xl p-10 items-center text-pink-400 gap-x-15 md:hidden absolute top-20 -left-full transform -translate-x-1/2 transition-all duration-500  ${showMenu? "left-4/6":""}`}>
                <li><Link to="" className='text-blue-300 font-semibold tracking-wider hover:text-green-400 '>Home</Link></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>About</span></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>Process</span></li>
                <li><span className='font-semibold tracking-wider hover:text-green-400 cursor-pointer'>Contact</span></li>

                 <li className='flex bg-blue-400 p-1 border-orange-500 rounded-full md:hidden'>
                <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-0 text-black'/>
                <button className='bg-linear-to-b from-pink-200 to-pink-600 text-black w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                  <IoSearch />
                </button>
              </li>

            </ul>

        </nav>
    </header>
  )
}
