import { ErrorMessage, FastField } from "formik";
import React from "react";

const TextAreaForm = ({ name, className, placeholder, row }) => {
  return (
    <div className="col-12 col-md-6 col-lg-8">
      <div className="input-group mb-3" style={{ direction: "ltr" }}>
        <FastField
          as="textarea"
          name={name}
          rows={row}
          placeholder={placeholder}
          className={className}
        />
        <span className="input-group-text w_6rem justify-content-center">
          توضیحات
        </span>
      </div>
      <div>
        <ErrorMessage name={name} className="text-red-600" />
      </div>
    </div>
  );
};

export default TextAreaForm;
