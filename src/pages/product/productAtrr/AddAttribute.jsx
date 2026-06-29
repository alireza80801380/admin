import { Fragment, useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import SpinerLoader from "../../../components/SpinerLoader";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { getAttributes } from "../../../services/category";
import {
  addProductAttribute,
  getProductAttribute,
} from "../../../services/product";
import { alert } from "../../../utils/sweetAlert";
import { object, string } from "yup";

const ProductAddAttribute = () => {
  const [attributes, setAttributes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState({});
  const [validationSchema, setValidationSchema] = useState(object({}));
  const navigate = useNavigate();
  const { state } = useLocation();
  const categoriesItem = state?.categories || [];

  const productId = categoriesItem[0]?.pivot?.product_id;

  // 📤 تابع ارسال فرم
  const onSubmit = async (values) => {
    if (!productId) return;

    const formattedValues = {};
    for (let key in values) {
      formattedValues[key] = { value: values[key] };
    }

    try {
      const res = await addProductAttribute(productId, formattedValues);
      if (res.status === 200) {
        alert("ویژگی‌ها با موفقیت ذخیره شدند ✅", true);
      }
    } catch (error) {
      console.error("Error submitting attributes:", error);
      alert("خطا در ذخیره ویژگی‌ها ❌", false);
    }
  };

  // 🧩 دریافت ویژگی‌های دسته‌ها
  const getAttributesItem = useCallback(
    async (reinitialValues) => {
      if (categoriesItem.length === 0) return;

      setLoading(true);
      try {
        const res = await Promise.all(
          categoriesItem.map((item) => getAttributes(item.id))
        );

        const validResponses = res.filter((r) => r.status === 200);
        if (validResponses.length === 0) return;

        const allAttributes = validResponses
          .map((r) => r.data.data)
          .flat()
          .filter(Boolean);



        const shapeObj = {};
        const initValues = {};



        allAttributes.forEach((item) => {
          shapeObj[item.id] = string().required(
            `لطفا ویژگی ${item.title} را وارد کنید`
          );

          const existingValue = reinitialValues?.find(
            (reinitItem) => reinitItem.property_id == item.id
          );
          initValues[item.id] = existingValue?.value ?? "";
        });

        setValidationSchema(object().shape(shapeObj));
        setInitialValues(initValues);
        setAttributes(allAttributes);
      } catch (error) {
        console.error("Error fetching attributes:", error);
      } finally {
        setLoading(false);
      }
    },
    [categoriesItem]
  );

  

  useEffect(() => {
    if (!productId) return;

    const fetchProductAttributes = async () => {
      setLoading(true);
      try {
        const res = await getProductAttribute(productId);
        if (res.status === 200) {
          const reinitialValues = res.data.data.map((item) => item.pivot);
          await getAttributesItem(reinitialValues);
        }
      } catch (error) {
        console.error("Error fetching product attributes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAttributes();
  }, [productId, getAttributesItem]);

  // 🚫 بدون داده
  if (!state?.categories) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600">
        داده‌ای برای نمایش وجود ندارد
      </div>
    );
  }

  return (
    <>
      {loading ? (
        <SpinerLoader small />
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <h5 className="mb-4">افزودن ویژگی به دسته محصول</h5>

          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            {({ isValid }) => (
              <Form className="w-full max-w-3xl p-4 bg-white rounded-lg shadow">
                {categoriesItem.map((cate) => (
                  <div
                    className="row justify-content-center border-b pb-3 mb-3"
                    key={cate.id}
                  >
                    <h5 className="text-center mb-3">{cate.title}</h5>

                    {attributes.filter((a) => a.category_id === cate.id).length >
                    0 ? (
                      attributes
                        .filter((item) => item.category_id === cate.id)
                        .map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-col items-center justify-center"
                          >
                            <Field name={String(item.id)}>
                              {({ field }) => (
                                <div className="col-12 col-md-6 col-lg-8">
                                  <div
                                    className="input-group my-3"
                                    style={{ direction: "ltr" }}
                                  >
                                    <span className="input-group-text w_6rem justify-content-center">
                                      {item.unit}
                                    </span>
                                    <input
                                      {...field}
                                      type="text"
                                      className="form-control"
                                      placeholder={`مقدار ${item.title}`}
                                    />
                                    <span className="input-group-text w_8rem justify-content-center">
                                      {item.title}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </Field>
                            <ErrorMessage name={String(item.id)}>
                              {(msg) => (
                                <div className="text-red-600 text-sm mt-1">
                                  {msg}
                                </div>
                              )}
                            </ErrorMessage>
                          </div>
                        ))
                    ) : (
                      <div className="text-center text-gray-500">
                        هیچ ویژگی‌ای برای این دسته وجود ندارد
                      </div>
                    )}
                  </div>
                ))}

                {categoriesItem.length > 0 && attributes.length > 0 && (
                  <div className="d-flex justify-content-center mt-5">
                    <button
                      className="btn btn-primary mx-3"
                      type="submit"
                      disabled={!isValid}
                    >
                      ذخیره
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(-1)}
                    >
                      انصراف
                    </button>
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
      )}
    </>
  );
};

export default ProductAddAttribute;
