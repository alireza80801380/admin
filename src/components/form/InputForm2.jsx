import { ErrorMessage, Field } from "formik";
import React from "react";

const InputForm2 = ({ name, className, placeholder, type, disabled }) => {
  return (
    <>
      <div className={className}>
          <Field
            type={type}
            name={name}
            className={'form-control'}
            placeholder={placeholder}
            disabled={disabled}
          />
        <div className="text-red-600">
          <ErrorMessage name={name} />
        </div>
      </div>
    </>
  );
};

export default InputForm2;
