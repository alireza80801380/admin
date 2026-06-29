import { FastField } from "formik";
import React from "react";

const CheckBoxAttribute = ({ name ,label }) => {
  return (
    <div className="col-8 my-3">
      <div className="form-check form-switch d-flex justify-content-center align-items-center p-0 h-100">
        <label
          className="form-check-label pointer mx-3"
          htmlFor="flexSwitchCheckDefault"
        >
          {label ? label : "نمایش در فیلتر"}
        </label>
        <FastField name={name} type="checkbox" className="form-check-input" />
      </div>
    </div>
  );
};

export default CheckBoxAttribute;
