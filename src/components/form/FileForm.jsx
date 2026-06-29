import { ErrorMessage, FastField } from "formik";
import React from "react";

const FileForm = ({ name, className }) => {
  const handleFileChange = (event, form) => {
    const file = event.target.files[0];
    form.setFieldValue(name, file);
  };

  return (
    <div className="col-12 col-md-6 col-lg-8">
      <div className="input-group mb-3" style={{ direction: "ltr" }}>
        <FastField name={name} type="file">
          {({ form }) => {
            return (
                <input
                  type="file"
                  className={className}
                  onChange={(e) => handleFileChange(e, form)}
                />
            );
          }}
        </FastField>

        <span className="input-group-text w_6rem justify-content-center">
          تصویر
        </span>
      </div>
      <div>
        <ErrorMessage name={name} className="text-red-600" />
      </div>
    </div>
  );
};

export default FileForm;
