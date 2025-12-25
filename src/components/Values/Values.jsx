import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import basketVegetable from '../../assets/images/basket_Vegetable.png';

const Values = () => {
    const leftValues = values.slice(0,2).map(value=>{
        return (
            <div className="flex md:flex-row-reverse items-center gap-7" key={value.id}>
                <div><span className="flex justify-center items-center text-3xl text-red-700 bg-linear-to-b from-blue-200 to-pink-600 w-15 h-15 rounded-full">{value.icon}</span></div>
                <div className="md:text-right">
                    <h3 className="text-pink-400 text-2xl font-bold">{value.title}</h3>
                    <p className="text-blue-300 mt-2">{value.para}</p>
                </div>

            </div>
        )
    })
    const rightValues = values.slice(2).map(value=>{
        return (
            <div className="flex items-center gap-7" key={value.id}>
                <div><span className="flex justify-center items-center text-3xl text-red-700 bg-linear-to-b from-blue-200 to-pink-600 w-15 h-15 rounded-full">{value.icon}</span></div>
                <div>
                    <h3 className="text-pink-400 text-2xl font-bold">{value.title}</h3>
                    <p className="text-blue-300 mt-2">{value.para}</p>
                </div>

            </div>
        )
    })
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-10">
        <Heading highligt="Our" heading="Value" />
        <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">
            {/* Left Values */}
            <div className="md:min-h-100 md:flex-1 gap-15 flex flex-col justify-between">
                {leftValues}
            </div>

            <div className="md:flex-2 md:flex w-1/2 hidden">
                <img src={basketVegetable} alt="basket Vegetable" className="object-cover -scale-x-100 rounded-4xl"/>
            </div>

            {/* right Values */}
            <div className="md:min-h-100 md:flex-1 gap-15 flex flex-col justify-between">
                {rightValues}
            </div>
        </div>
        
      </div>
    </section>
  );
};

export default Values;
const values = [
  {
    id: 1,
    title: "Trust",
    para:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title:  "Always Fresh",
    para:
      "It is a long established fact that a reader will be distracted by the readable",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safty",
    para:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat,",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Organic",
    para:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eaque fugiat,",
    icon: <FaSeedling />,
  },
];
