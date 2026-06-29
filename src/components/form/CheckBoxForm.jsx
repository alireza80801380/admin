import { ErrorMessage, FastField } from "formik";
import React from "react";

const CheckBoxForm = ({ name, className }) => {
  return (
    <div className="col-12 col-md-6 col-lg-8 row justify-content-start">
      <div className="form-check form-switch col-5 col-md-2">
        <FastField name={name} type="checkbox" className={className} />

        <label
          className="form-check-label pointer w-100"
          htmlFor="flexSwitchCheckDefault"
        >
          وضعیت فعال
        </label>
      </div>
      <div>
        <ErrorMessage name={name} className="text-red-600" />
      </div>
    </div>
  );
};

export default CheckBoxForm;
