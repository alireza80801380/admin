import React from "react";

const CategoryShow = ({isActive}) => {
  
  return (
    <>
      <span>
        {isActive ? (
          <span className="text-success">فعال</span>
        ) : (
          <span className="text-danger">غیرفعال</span>
        )}
      </span>
    </>
  );
};

export default CategoryShow;
