import { FastField } from "formik";
import React from "react";

const Color = ({ name, className }) => {
  return (
    <>
      <FastField name={name}>
        {({ field, form }) => (
          <input
            {...field}
            type="color"
            className={className}
          />
        )}
      </FastField>
    </>
  );
};

export default Color;
