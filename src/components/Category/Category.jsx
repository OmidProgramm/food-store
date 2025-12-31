import React from "react";
import Heading from "../Heading/Heading";
import FruitsCat from "../../assets/images/fruits_vegetables.png";
import eggMilk from "../../assets/images/egg_milk.png";
import meatSeafood from "../../assets/images/meat_seafood.png";
import { Link } from "react-router-dom";

const Category = () => {
  const renderCards = category.map((card) => {
    // Card
    return (
      <div className="md:flex-1 base-[300px]" key={card.id}>
        {/* Card Image */}
        <div className="h-3/5 md:h-1/3 w-full min-h-[30vh] relative -mb-10">
          <img
            src={card.image}
            alt="card image"
            className="h-1/1 object-cover w-3/4 md:w-1/1 rounded-4xl absolute left-10 md:left-0 bottom-0"
          />
        </div>
        {/* Card Content */}
        <div className="pt-17 pb-15 p-8 rounded-xl">
          <h3 className="text-pink-400 text-3xl font-bold">{card.title}</h3>
          <p className="text-blue-300 mt-3 mb-9 text-left">
            {card.description}
          </p>
          <Link
            to={card.path}
            className="bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold
         px-3 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3
         text-sm sm:text-base md:text-lg
         md:hover:scale-105 md:hover:to-pink-700
         rounded-lg hover:scale-105 hover:to-pink-700 transition-all duration-300 cursor-pointer"
          >
            See All
          </Link>
        </div>
      </div>
    );
  });
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-20">
        <Heading highligt="Shop" heading="by Category" />

        {/* Category Cards */}
        <div className="flex gap-10 md:mt-15 mt-10 flex-wrap">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Descover a wide selection of seasonal fruits and crisp vegetables.",
    image: FruitsCat,
    path:'/fruits'
  },
  {
    id: 2,
    title: "Meat & SeaFood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more",
    image: meatSeafood,
    path:'/seefood'
    
  },
  {
    id: 3,
    title: "Dairy and Eggs",
    description:
      "Wholesome dairy products and free-range-eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: eggMilk,
    path:'/dairy'
  },
];
