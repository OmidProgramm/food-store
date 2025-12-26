import React from "react";

const Button = ({ content }) => {
  return (
    <button
      className="bg-linear-to-b from-pink-200 to-pink-600 text-blue-700 font-bold
         px-3 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3
         text-sm sm:text-base md:text-lg
         md:hover:scale-105 md:hover:to-pink-700
         rounded-lg hover:scale-105 hover:to-pink-700 transition-all duration-300 cursor-pointer"
    >
      {content}
    </button>
  );
};

export default Button;
