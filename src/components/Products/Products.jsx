import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from '../ProductList/ProductList';
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";

const Products = () => {

  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTabs, setActiveTabs] = useState("All");
  const [count, setCount] = useState(8);
  let filterdItems= activeTabs === "All"
  ?ProductList : ProductList.filter((item)=>item.category===activeTabs);
const renderCards = filterdItems.slice(0,count).map((product)=>{
        return (
            <Cards key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}/>
        )
    })
    const handelClick = ()=>{
      setCount(prev=>prev===8?ProductList.length:8)
    }
    console.log(count);
    
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-20">
        <Heading highligt="Our" heading="Products" />
        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category, index) => {
            return (
              <button key={index} className={`px-5 py-2 text-lg font-bold hover:text-green-400 cursor-pointer rounded-lg ${activeTabs===category?'text-blue-700 bg-linear-to-b from-pink-200 to-pink-600':'text-pink-400'}`}
              onClick={()=>setActiveTabs(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
        {/* Product Listing */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-9 mt-20">
            {renderCards}
        </div>
        <div className="mt-15 mx-auto w-fit">
            <Link
            to="/allproducts"
            className="bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold
         px-3 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3
         text-sm sm:text-base md:text-lg
         md:hover:scale-105 md:hover:to-pink-700
         rounded-lg hover:scale-105 hover:to-pink-700 transition-all duration-300 cursor-pointer"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;

