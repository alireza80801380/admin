import { ErrorMessage, FastField } from "formik";
import React from "react";

const SelectForm = ({
  name,
  label,
  options = [],
  className,
  handeleChange,
  handelOnChange,
}) => {
  return (
    <div className="col-12 col-md-6 col-lg-8">
      <div className="input-group mb-3" style={{ direction: "ltr" }}>
        <FastField name={name}>
          {({ field,form }) => (
            <>
              {handeleChange || handelOnChange ? (
                <select
                  {...field}
                  name={name}
                  className={className}
                  onChange={(e) => {
                    if (handelOnChange) {
                      handelOnChange(e, form);
                    }else{
                      handeleChange(e,form);
                    }
                  }}
                >
                  <option value="">انتخاب کنید</option>
                  {options?.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              ) : (
                <select {...field} name={name} className={className}>
                  <option value="">انتخاب کنید</option>
                  {options?.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              )}
            </>
          )}
        </FastField>

        <span className="input-group-text w_6rem justify-content-center">
          {label}
        </span>
      </div>

      <div>
        <ErrorMessage name={name}>
          {(msg) => <div className="text-red-600">{msg}</div>}
        </ErrorMessage>
      </div>
    </div>
  );
};

export default SelectForm;
