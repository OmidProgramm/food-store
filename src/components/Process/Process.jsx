import React from 'react';
import Heading from '../Heading/Heading';
import { TbCircleNumber1Filled,TbCircleNumber2Filled,TbCircleNumber3Filled,TbCircleNumber4Filled } from "react-icons/tb";
import { PiPlantBold,PiFactory } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
    const renderSteps = steps.map(item=>{
        return (
            <div key={item.id} className={`flex-1 flex-col items-center md:even:mt-24`}>
                 {/* number */}
                <span className='flex justify-center items-center rounded-full mx-auto w-18 h-18 text-8xl text-pink-400 bg-white outline-3 outline-dashed
        outline-offset-8'>{item.number}</span>
        
                 {/* content */}
                <div className='flex items-start mt-10 gap-x-5'>
                        <span className='flex justify-center items-center w-15 h-15 rounded-full text-3xl text-blue-300 bg-linear-to-b from-pink-200 to-pink-600'>{item.icon}</span>
                    <div>
                        <h4 className='text-pink-400 text-2xl font-bold'>{item.title}</h4>
                        <p className='text-blue-300 mt-2 p-3 max-w-xs'>{item.para}</p>
                    </div>
                </div>
            </div>
        )
    })
  return (
    <section >
        <div className='max-w-350 px-10 mx-auto py-20'>
            <div className='w-fit mr-auto'>
                <Heading highligt="Our" heading="Process"/>
            </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-y-20 gap-x-40 justify-items-center mt-16 md:mt-24'>
            {renderSteps}
        </div>
    </section>
  )
}

export default Process;

const steps = [
    {
        id:1,
        number:<TbCircleNumber1Filled />,
        title: 'Sourcing',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        icon: <PiPlantBold />
    },
    {
         id:2,
        number:<TbCircleNumber2Filled />,
        title: 'Manufacturing',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        icon: <PiFactory />
    },
    {
        id:3,
        number:<TbCircleNumber3Filled />,
        title: 'Quality Control',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        icon: <SlBadge />
    },
    {
        id:4,
        number:<TbCircleNumber4Filled />,
        title: 'Logistics',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        icon: <BsTruck />
    }
]