import React from 'react';
import Heading from "../Heading/Heading";
import { IoIosArrowForward} from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import person1 from '../../assets/images/person1.png';
import person2 from '../../assets/images/person2.png';
import person3 from '../../assets/images/person3.png';
import person4 from '../../assets/images/person4.png';
import person5 from '../../assets/images/person5.png';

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

            <div className='bg-yellow-200 rounded-xl p-8'>
                <div className='flex gap-5 items-center'>
                    <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4'></div>
                    <div>
                        <h5 className='text-xl font-bold text-pink-400'>Name</h5>
                        <p className='text-blue-300'>Profession</p>
                        <span>Stars</span>
                    </div>
                </div>
                <div className='mt-10'>
                    <p className='text-blue-300'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.
                    </p>
                </div>

            </div>
        </div>
    </section>
  )
}

export default Testimonials;

const review = [
    {
        id:1,
        name: 'First Person',
        profession: 'Something',
        rating: 1,
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.',
        image: person1
    },
    {
        id:2,
        name: 'Second Person',
        profession: 'Something',
        rating: 2,
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.',
        image: person2
    },
    {
        id:3,
        name: 'Third Person',
        profession: 'Something',
        rating: 3,
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.',
        image: person3
    },
    {
        id:4,
        name: 'Fourth Person',
        profession: 'Something',
        rating: 4,
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.',
        image: person4
    },
    {
        id:5,
        name: 'Fifth Person',
        profession: 'Something',
        rating: 4,
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eaque quae, nihil sit iure incidunt suscipit voluptatum sapiente dolorum in.',
        image: person5
    },
]