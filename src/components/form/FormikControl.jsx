import React from "react";
import InputForm from "./InputForm";
import CheckBoxForm from "./CheckBoxForm";
import SelectForm from "./SelectForm";
import TextAreaForm from "./TextAreaForm";
import FileForm from "./FileForm";
import CheckBoxAttribute from "./CheckBoxAttribute";
import Color from "./Color";
import MultiSelect from "./MultiSelect";
import DatePicker from "./DatePicker";
import CheckBoxs from "./CheckBoxs";
import SearchableSelect from "./SearchableSelect";
import InputForm2 from "./InputForm2";
import Date2 from "./Date2";

const FormikControl = (props) => {
  switch (props.control) {
    case "input":
      return <InputForm {...props} />;
    case "input2":
      return <InputForm2 {...props} />;
    case "date":
      return <DatePicker {...props} />;
    case "date2":
      return <Date2 {...props} />;
    case "select":
      return <SelectForm {...props} />;
    case "multiselect":
      return <MultiSelect {...props} />;
    case "searchableselect":
      return <SearchableSelect {...props} />;
    case "textarea":
      return <TextAreaForm {...props} />;
    case "file":
      return <FileForm {...props} />;
    case "switch":
      return <CheckBoxForm {...props} />;
    case "color":
      return <Color {...props} />;
    case "switch2":
      return <CheckBoxAttribute {...props} />;
    case "checkboxs":
      return <CheckBoxs {...props} />;
    default:
      break;
  }
};

export default FormikControl;
