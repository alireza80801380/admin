import { ErrorMessage, FastField, Field } from "formik";
import { useEffect, useState } from "react";

const MultiSelect = ({
  className,
  name,
  label,
  options = [],
  handeleChange,
  formik,
  editData,
}) => {
  const [selected, setSelected] = useState([]);  

  useEffect(() => {
    if (editData && formik.values[name]) {
      // اگر مقدار فعلی یک رشته است (مثل "1-2-3")
      if (typeof formik.values[name] === "string") {
        const initialValues = formik.values[name].split("-").filter(Boolean);
        setSelected(initialValues);
      }
      // اگر مقدار فعلی یک آرایه از آبجکت‌ها است (مثل [{id: 1}, {id: 2}])
      else if (Array.isArray(formik.values[name])) {
        const initialValues = formik.values[name].map((item) =>
          typeof item === "object" ? item.id.toString() : item.toString()
        );
        setSelected(initialValues);
      }
    } else if (!editData && !formik?.values[name]) {
      setSelected([]);
    }
  }, [editData, formik?.values[name]]);

  

  useEffect(() => {
    formik?.setFieldValue(name, selected.join("-"));
  }, [selected]);

  



  const handelOnChange = (e) => {
    const value = e.target.value;
    if (!value) return; // 

    if (!selected.includes(value)) {
      setSelected((prev) => [...prev, value]);
    }
    
    e.target.value = "";
  };

  

  const handelDelete = (id) => {
    setSelected(selected.filter((item) => item !== id));
  };

  const getLabelByValue = (value) => {
    const option = options?.find((opt) => opt.value === value);
    return option ? option.label : value;
  };

  return (
    <div className="col-12 col-md-6 col-lg-8">
      <div className="input-group mb-3" style={{ direction: "ltr" }}>
        <Field name={name}>
          {({ field, form }) => (
            <>
              {handeleChange || handelOnChange ? (
                <select
                  {...field}
                  className={className}
                  value="" // همیشه خالی باشد تا بتوان دوباره همان گزینه را انتخاب کرد
                  onChange={(e) => {
                    if (handelOnChange) {
                      handelOnChange(e, form);
                    } else {
                      handeleChange(e, form);
                    }
                  }}
                >
                  <option value="">انتخاب کنید</option>
                  {options?.map((item) => (
                    <option
                      key={item.value ? item.value.toString() : item.title}
                      value={item.value ? item.value : item.title && item.id}
                      disabled={selected.includes(
                        item.value ? item.value.toString() : item.title
                      )} // گزینه‌های انتخاب شده را غیرفعال می‌کند
                    >
                      {item.label ? item.label : item.title}
                    </option>
                  ))}
                </select>
              ) : (
                <select {...field} className={className}>
                  <option value="">انتخاب کنید</option>
                  {options?.map((item) => (
                    <>
                      <option key={item.value} value={item.value}>
                        {item.label ? item.label : item.title}
                      </option>
                    </>
                  ))}
                </select>
              )}
            </>
          )}
        </Field>

        <span className="input-group-text w_6rem justify-content-center">
          {label}
        </span>
      </div>

      <div className="col-12 col-md-6 col-lg-8 text-white my-3">
        {selected && selected.length > 0 ? (
          selected.map((item) => (
            <span className="chips_elem !bg-gray-600" key={item}>
              <i
                className="fas fa-times text-danger cursor-pointer"
                onClick={() => handelDelete(item)}
              ></i>
              {getLabelByValue(item)}
            </span>
          ))
        ) : (
          <p className="text-gray-500">موردی انتخاب نشده است</p>
        )}
      </div>

      <div>
        <ErrorMessage name={name}>
          {(msg) => <div className="text-red-600">{msg}</div>}
        </ErrorMessage>
      </div>
    </div>
  );
};

export default MultiSelect;
