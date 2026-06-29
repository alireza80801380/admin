import { ErrorMessage, FastField } from "formik";
import React from "react";

const AuthInput = ({ label, name, type, placeholder }) => {
  return (
    <>
      <label className="text-white font-bold mb-2">{label}</label>
      <FastField
        name={name}
        type={type}
        placeholder={placeholder}
        className="rounded-lg bg-gray-700/50 w-full h-10 p-2 mb-3 placeholder:text-white"
      >
        {({ field }) => (
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className="rounded-lg bg-gray-700/50 w-full h-10 p-2 mb-3 placeholder:text-white"
          />
        )}
      </FastField>
      <ErrorMessage name={name}>
        {(errorMsg) => (
          <div className="text-red-500 text-sm mb-3 flex items-center justify-center">
            {errorMsg}
          </div>
        )}
      </ErrorMessage>
    </>
  );
};

export default AuthInput;
