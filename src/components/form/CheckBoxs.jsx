import { ErrorMessage, Field } from "formik";

const CheckBoxs = ({ options, name }) => {
    

  return (
    <div className="row mt-10">
      <Field name={name}>
        {({ form, field }) => {            
          return options.map((item) => (
            <div className="col-3" key={item.title}>
              <input
                id={`${item.id}` + `${item.title}`}
                type="checkbox"
                {...field}
                value={item.id}
                className="form-check-input"
                checked={form.values[name].includes(item.id)}
                onChange={(e) => {                    
                  const checked = e.target.checked;
                  if (checked) {
                    form.setFieldValue(name, [...form.values[name], item.id]);
                  } else {
                    form.setFieldValue(
                      name,
                      form.values[name].filter((id) => id !== item.id)
                    );
                  }
                }}
              />
              <label htmlFor={`${item.id}` + `${item.title}`} className="mx-3">
                {item.title}
              </label>
            </div>
          ));
        }}
      </Field>
      <ErrorMessage name={name}>
        {(errorMsg) => (
          <div className="text-red-500 text-sm mb-3 flex items-center justify-center mt-4">
            {errorMsg}
          </div>
        )}
      </ErrorMessage>
    </div>
  );
};

export default CheckBoxs;
