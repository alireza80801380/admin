import React, { useEffect, useState } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl.jsx";
import { getCategories } from "../../services/category/index.js";
import SpinerLoader from "../../components/SpinerLoader.jsx";
import { getBrands } from "../../services/brand/index.js";
import { getColor } from "../../services/color/index.js";
import { getGuarantee } from "../../services/guaranti/index.js";
import { getOneProduct } from "../../services/product/index.js";
import { initialValues, onSubmit, validationSchema } from "./core.js";

const ProductModal = ({ editId }) => {
  const [category, setCategory] = useState([]);
  const [brands, setBrands] = useState([]);
  const [colors, setColors] = useState([]);
  const [guarantee, setGuarantee] = useState([]);
  const [childCategory, setChildCategory] = useState(null);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState(null);
  const [reinitialValues, setReinitalValues] = useState(initialValues);

  useEffect(() => {
    if (editData) {
      setReinitalValues({
        category_ids: editData.categories,
        title: editData.title,
        price: editData.price,
        weight: editData.weight,
        brand_id:
          typeof editData.brand_id === "number"
            ? [{ id: editData.brand_id }]
            : editData.brand_id,
        color_ids: editData.colors,
        guarantee_ids: editData.guarantees,
        descriptions: editData.descriptions,
        stock: editData.stock,
        discount: editData.discount,
      });
    }
    if (editId == null) {
      setReinitalValues(null);
      setEditData(null);
    }
  }, [editData, editId]);

  useEffect(() => {
    if (editId) {
      OneProduct(editId);
    }
  }, [editId]);

  const OneProduct = async (id) => {
    const res = await getOneProduct(id);
    if (res.status === 200) {
      setEditData(res.data.data);
    }
  };

  const getParentCategories = async () => {
    const res = await getCategories();
    if (res.status === 200) {
      setCategory(
        res.data.data.map((item) => {
          return { label: item.title, value: item.id };
        })
      );
    }
  };
  const getBrand = async () => {
    const res = await getBrands();
    if (res.status === 200) {
      setBrands(
        res.data.data.map((item) => {
          return { label: item.persian_name, value: item.id };
        })
      );
    }
  };
  const getColors = async () => {
    const res = await getColor();
    if (res.status === 200) {
      setColors(
        res.data.data.map((item) => {
          return { label: item.title, value: item.id };
        })
      );
    }
  };
  const getGuarant = async () => {
    const res = await getGuarantee();
    if (res.status === 200) {
      setGuarantee(
        res.data.data.map((item) => {
          return { label: item.title, value: item.id };
        })
      );
    }
  };

  const handeleChange = async (e) => {
    setLoading(true);
    setChildCategory([]);
    const res = await getCategories(e.target.value);
    if (res.status === 200) {
      setLoading(false);
      setChildCategory(
        res.data.data.map((item) => {
          return { label: item.title, value: item.id };
        })
      );
    } else {
      setChildCategory(null);
    }
  };

  useEffect(() => {
    getParentCategories();
    getBrand();
    getColors();
    getGuarant();
  }, []);

  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_product_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن محصول جدید
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row justify-content-center">
                  <Formik
                    initialValues={reinitialValues || initialValues}
                    onSubmit={(value) => onSubmit(value, editId)}
                    validationSchema={validationSchema}
                    enableReinitialize
                  >
                    {(formik) => {
                      return (
                        <Form className="row justify-content-center">
                          {category.length > 0 && (
                            <FormikControl
                              control="select"
                              type="text"
                              label="دسته والد"
                              name="parentCategory"
                              options={category}
                              className="form-control"
                              handeleChange={handeleChange}
                            />
                          )}
                          <div className="text-red-700 flex  items-center flex-col">
                            {!loading ? (
                              <FormikControl
                                control="multiselect"
                                type="text"
                                label="دسته فرزند"
                                name="category_ids"
                                options={childCategory}
                                className="form-control"
                                selected={selected}
                                setSelected={setSelected}
                                formik={formik}
                                editData={editData}
                              />
                            ) : (
                              <SpinerLoader small={true} />
                            )}

                            <FormikControl
                              control="input"
                              type="text"
                              label="عنوان"
                              name="title"
                              className="form-control"
                            />
                            <FormikControl
                              control="input"
                              type="text"
                              label="قیمت"
                              name="price"
                              className="form-control"
                            />
                            <FormikControl
                              control="input"
                              type="text"
                              label="وزن"
                              name="weight"
                              className="form-control"
                            />
                            <FormikControl
                              control="multiselect"
                              type="text"
                              label="برند"
                              name="brand_id"
                              className="form-control"
                              options={brands}
                              formik={formik}
                              editData={editData}
                            />
                            <FormikControl
                              control="multiselect"
                              type="text"
                              label="رنگ"
                              name="color_ids"
                              className="form-control"
                              options={colors}
                              formik={formik}
                              editData={editData}
                            />
                            <FormikControl
                              control="multiselect"
                              type="text"
                              label="گارانتی"
                              name="guarantee_ids"
                              className="form-control"
                              options={guarantee}
                              formik={formik}
                              editData={editData}
                            />
                            <FormikControl
                              control="textarea"
                              type="text"
                              label="توضیحات"
                              name="descriptions"
                              className="form-control"
                            />
                            {!editId && (
                              <FormikControl
                                control="file"
                                type="text"
                                label="تصویر"
                                name="image"
                                className="form-control"
                              />
                            )}

                            <FormikControl
                              control="input"
                              type="text"
                              label="موجودی"
                              name="stock"
                              className="form-control"
                            />
                            <FormikControl
                              control="input"
                              type="text"
                              label="تخفیف"
                              name="discount"
                              className="form-control"
                            />
                          </div>

                          <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                            <button className="btn btn-primary" type="submit">
                              ذخیره
                            </button>
                          </div>
                        </Form>
                      );
                    }}
                  </Formik>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};

export default ProductModal;
