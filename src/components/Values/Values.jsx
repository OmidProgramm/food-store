import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import basketVegetable from '../../assets/images/basket_Vegetable.png';

const Values = () => {
    const leftValues = values.slice(0,2).map(value=>{
        return (
            <div className="flex flex-row-reverse" key={value.id}>
                <div><span className="flex justify-center items-center text-3xl text-red-700 bg-linear-to-b from-blue-200 to-pink-600 w-15 h-15 rounded-full">{value.icon}</span></div>
                <div className="text-right">
                    <h3 className="text-pink-400 text-3xl font-bold">{value.title}</h3>
                    <p className="text-blue-300 ">{value.para}</p>
                </div>

            </div>
        )
    })
    const rightValues = values.slice(2).map(value=>{
        return (
            <div className="flex flex-row-reverse" key={value.id}>
                <div><span className="flex justify-center items-center text-3xl text-red-700 bg-linear-to-b from-blue-200 to-pink-600 w-15 h-15 rounded-full">{value.icon}</span></div>
                <div className="text-right">
                    <h3 className="text-pink-400 text-3xl font-bold">{value.title}</h3>
                    <p className="text-blue-300 ">{value.para}</p>
                </div>

            </div>
        )
    })
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-10">
        <Heading highligt="Our" heading="Value" />
        <div className="flex">
            {/* Left Values */}
            <div className="flex-1">
                {leftValues}
            </div>

            <div className="flex-2 flex justify-center items-center">
                <img src={basketVegetable} alt="basket Vegetable" className="rounded-[80px]"/>
            </div>

            {/* right Values */}
            <div className="flex-1">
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
