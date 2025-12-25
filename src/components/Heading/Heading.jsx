import React from "react";

const Heading = ({highligt,heading}) => {
  return (
    <div className="w-fit mx-auto">
      <h2 className="md:text-5xl text-[2.5rem] font-bold text-blue-300">
        <span className="text-pink-400">{highligt}</span> {heading}
      </h2>
      <div className="w-34 h-1 bg-pink-400 md:mt-2 mb-4 mt-3 ml-auto"></div>
    </div>
  );
};

export default Heading;


