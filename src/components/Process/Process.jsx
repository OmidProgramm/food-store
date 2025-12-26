import React from 'react';
import Heading from '../Heading/Heading';
import { TbCircleNumber1Filled,TbCircleNumber2Filled,TbCircleNumber3Filled,TbCircleNumber4Filled } from "react-icons/tb";
import { PiPlantBold,PiFactory } from "react-icons/pi";


const Process = () => {
  return (
    <section >
        <div className='max-w-350 px-10 mx-auto py-20'>
            <div className='w-fit mr-auto'>
                <Heading highligt="Our" heading="Process"/>
            </div>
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
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat',
        icon: <PiPlantBold />
    },
    {
         id:2,
        number:<TbCircleNumber2Filled />,
        title: 'Manufacturing',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat',
        icon: <PiFactory />
    },
    {
        id:3,
         title: 'Quality Control',
        number:<TbCircleNumber3Filled />,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat',
        icon: <PiPlantBold />
    },
    {
        id:4,
        number:<TbCircleNumber4Filled />,
        title: 'Logistics',
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat',
        icon: <PiPlantBold />
    },     
]