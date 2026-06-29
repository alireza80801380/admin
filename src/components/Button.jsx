import React from "react";
import SpinerLoader from "./SpinerLoader";

const Button = ({f}) => {
  return (
    <button
      className="btn btn-primary disabled:opacity-50 p-2"
      type="submit"
      disabled={f.isSubmitting}
    >
      ذخیره
      {f.isSubmitting && <SpinerLoader small={true} block={true} />}
    </button>
  );
};

export default Button;
