import React from "react";
import AuthInput from "./AuthInput";
import AuthSwitch from "./AuthSwitch";

const AuthFormikControl = (props) => {
  switch (props.control) {
    case "input":
      return <AuthInput {...props} />;
    case "switch":
      return <AuthSwitch {...props} />;
    default:
      break;
  }
};

export default AuthFormikControl;
