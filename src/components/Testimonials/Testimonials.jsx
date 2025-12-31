import React from 'react';
import Heading from "../Heading/Heading";
import { IoIosArrowForward} from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

const Testimonials = () => {
  return (
    <section>
        <div className='max-w-350 px-10 mx-auto py-20'>
            <Heading highligt="Customers" heading="Saying" />

            <div className='flex justify-end py-5 gap-x-3'>
                <button className='text-2xl rounded-lg w-11 h-11 flex justify-center items-center text-pink-400 hover:bg-linear-to-b hover:text-blue-300 cursor-pointer from-pink-200 to-pink-600'>
                    <IoIosArrowForward />
                </button>
                <button className='text-2xl rounded-lg w-11 h-11 flex justify-center items-center text-pink-400 hover:bg-linear-to-b hover:text-blue-300 cursor-pointer from-pink-200 to-pink-600'>
                    <IoIosArrowBack />
                </button>
            </div>
        </div>
    </section>
  )
}

export default Testimonials;