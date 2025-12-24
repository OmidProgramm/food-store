import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import basketVegetable from '../../assets/images/basket_Vegetable.png';

const Values = () => {
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-10">
        <Heading highligt="Our" heading="Value" />
        <div className="flex">
            {/* Left Values */}
            <div></div>

            <div>
                <img src={basketVegetable} alt="" />
            </div>

            {/* right Values */}
            <div></div>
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
