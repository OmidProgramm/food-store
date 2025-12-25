import React, { useState } from "react";
import Heading from "../Heading/Heading";

const Products = () => {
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
              <button key={index} className={` px-5 py-2 text-lg ${activeTabs===category?'text-blue-300':'text-pink-400'}`}>
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
