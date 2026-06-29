import { ErrorMessage, Field } from "formik";
import React from "react";

const InputForm = ({ name, className, placeholder, label, type, disabled }) => {
  return (
    <>
      <div className="col-12">
        <div className="input-group my-3" style={{ direction: "ltr" }}>
          <Field
            type={type}
            name={name}
            className={className}
            placeholder={placeholder}
            disabled={disabled}
          />
          <span className="input-group-text w_8rem justify-content-center">
            {label}
          </span>
        </div>
        <div className="text-red-600">
          <ErrorMessage name={name} />
        </div>
      </div>
    </>
  );
};

export default InputForm;
