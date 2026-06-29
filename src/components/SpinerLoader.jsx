import React from "react";

const SpinerLoader = ({small , block}) => {
  return (
    <div className={`${block ? "inline-block mx-2" : "flex justify-center items-center"}`}>
      <div className={`animate-spin rounded-full border-b-2 border-gray-900 ${small ? "w-4 h-4" : "w-16 h-16"}`}></div>
    </div>
  );
};

export default SpinerLoader;
