import React, { useState } from "react";
import Heading from "../Heading/Heading";
import productList from '../ProductList/ProductList';
import Cards from "../Cards/Cards";
import Button from "../Button/Button";

const Products = () => {
    const renderCards = productList.slice(0,8).map((product)=>{
        return (
            <Cards key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}/>
        )
    })
    console.log(renderCards);
    
    
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTabs, setActiveTabs] = useState("All");
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-20">
        <Heading highligt="Our" heading="Products" />
        {/* Tabs */}
        <div className="flex gap-3 justify-center mt-10">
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
        <div className="grid grid-cols-4 gap-9 mt-20">
            {renderCards}
        </div>
        <div className="mt-15 mx-auto w-fit">
            <Button content="View more..."/>
        </div>
      </div>
    </section>
  );
};

export default Products;

