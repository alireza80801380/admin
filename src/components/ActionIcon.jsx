import React from "react";

const ActionIcon = ({icon,color,modal,...props}) => {  
  return (
    <i
      className={`fas ${icon} text-${color} mx-1 hoverable_text pointer has_tooltip`}
      title="ویرایش دسته"
      data-bs-toggle="modal"
      data-bs-target={modal}
      {...props}
    ></i>
  );
};

export default ActionIcon;
