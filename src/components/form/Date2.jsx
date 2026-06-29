import { ErrorMessage, Field } from "formik";
import moment from "moment-jalaali";
import React, { useEffect } from "react";

const DatePicker = ({ name, className, placeholder, formik }) => {
  const [years, setYears] = React.useState([]);
  const [months, setMonths] = React.useState([]);
  const [days, setDays] = React.useState([]);
  const [year, setYear] = React.useState(moment().jYear());
  const [month, setMonth] = React.useState(moment().jMonth() + 1);
  const [day, setDay] = React.useState(moment().jDate());
  const [showPicker, setShowPicker] = React.useState(false);

  useEffect(() => {
    const m = [
      { id: 1, name: "فروردین" },
      { id: 2, name: "اردیبهشت" },
      { id: 3, name: "خرداد" },
      { id: 4, name: "تیر" },
      { id: 5, name: "مرداد" },
      { id: 6, name: "شهریور" },
      { id: 7, name: "مهر" },
      { id: 8, name: "آبان" },
      { id: 9, name: "آذر" },
      { id: 10, name: "دی" },
      { id: 11, name: "بهمن" },
      { id: 12, name: "اسفند" },
    ];
    const years = [];
    for (
      let index = moment().jYear();
      index <= moment().jYear() + 10;
      index++
    ) {
      years.push(index);
    }
    const days = Array.from({ length: 31 }, (_, index) => index + 1);

    setYears(years);
    setMonths(m);
    setDays(days);
  }, []);

  const handleCheck = (e, formik) => {
    e.stopPropagation();
    formik.setFieldValue(name, `${year}-${month}-${day}`);
    setShowPicker(false);
  };

  return (
    <div className="relative p-0" onClick={() => setShowPicker(true)}>
      {showPicker ? (
        <div className="absolute grid grid-cols-4 top-1.5 w-full h-full z-10 p-0">
          <div className="mx-2">
            <select
              onChange={(e) => setDay(e.target.value)}
              className="appearance-none"
            >
              <option value="">روز</option>
              {days.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="mx-2">
            <select
              onChange={(e) => setMonth(e.target.value)}
              className="appearance-none"
            >
              <option value="">ماه</option>
              {months.map((item) => (
                <option key={item.name} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mx-3">
            <select
              onChange={(e) => setYear(e.target.value)}
              className="appearance-none"
            >
              <option value="">سال</option>
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="mx-4">
            <i
              className="fas fa-check text-green-700 cursor-pointer hover:text-green-900"
              onClick={(e) => handleCheck(e, formik)}
            ></i>
          </div>
        </div>
      ) : null}

      <div className={`input-group`} style={{ direction: "ltr" }}>
        <Field
          name={name}
          value={!showPicker ? formik?.values[name] : ""}
          className={`${className} cursor-pointer`}
          placeholder={showPicker ? null : placeholder}
          readOnly
        />
      </div>
      <div className="text-red-600">
        <ErrorMessage name={name} />
      </div>
    </div>
  );
};

export default DatePicker;
