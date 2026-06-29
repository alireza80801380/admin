import React, {  useEffect } from "react";
import Select from "react-select";
import { getOneCart } from "../../services/cart";
import { getOneDiscount } from "../../services/discount";

const SearchableSelect = ({
  options,
  placeholder,
  formik,
  name,
  onChange,
  className,
  setSelect,
  typeRequest,
  defaultValue,
}) => {
  useEffect(() => {
    if (defaultValue) {
      hamdleDefaultValue();
    }
  },[])


  const handleChange = async (e) => {
    formik.setFieldValue(name, e.value);
    if (typeRequest == "cartid") {
      const res = await getOneCart(e.value);
      setSelect(res.data.data);
    } else if (typeRequest == "discountid") {
      const res = await getOneDiscount(e.value);
      setSelect(res.data.data);
    }
  };

  const hamdleDefaultValue = async () => {
    if (defaultValue.type == "cartid") {
      const res = await getOneCart(defaultValue.id);
      setSelect(res.data.data);
    } else if (defaultValue.type == "discountid") {
      const res = await getOneDiscount(defaultValue.id);
      setSelect(res.data.data);
    }
  };


  return (
    <>
      <div className={className}>
        <Select
          options={options}
          placeholder={placeholder}
          onChange={onChange || handleChange}
          defaultInputValue={defaultValue ? defaultValue.id : null}
        />
      </div>
    </>
  );
};

export default SearchableSelect;
