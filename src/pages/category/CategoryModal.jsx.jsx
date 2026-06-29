import React, { useEffect, useState } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import {
  getCategories,
  getOneCategories,
} from "../../services/category";
import Button from "../../components/Button";
import { useParams } from "react-router";
import { CategoryContext } from "../../layout/content/categoryContext/Index";
import { initialValues, onSubmit, validationSchema } from "./categoryactions/core";


const ModalCategory = ({ setForcerender }) => {
  const params = useParams();
  const [options, setOptions] = useState([]);
  const [reInitialData, setReinitialdata] = useState(null);
  const [editData, setEditData] = useState(null);
  const { editId } = React.useContext(CategoryContext);
  


  const getOptions = async () => {
    const res = await getCategories();
    setOptions(
      res.data.data.map((item) => {
        return {
          value: item.id,
          label: item.title,
        };
      })
    );
  };

  const getEditData = async (id) => {
    const res = await getOneCategories(id);
    setEditData(res.data.data);
  };

  useEffect(() => {
    if (editId) {
      getEditData(editId);
    }else{
      setEditData(null)
    }
  }, [editId]);

  useEffect(() => {
    getOptions();
  }, []);

  useEffect(() => {
    if (editData) {
      setReinitialdata({
        title: editData.title,
        descriptions: editData.descriptions || "",
        parent_id: editData.parent_id || "",
        is_active: editData.is_active ? true : false,
      });
    } else if (params.id) {
      setReinitialdata({
        ...initialValues,
        parent_id: params.id,
      });
    }else{
      setReinitialdata({
        ...initialValues
      });
    }
  }, [params, editData]);
  

  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_product_category_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className={`modal-dialog modal-fullscreen`}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن دسته جدید
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <Formik
              initialValues={reInitialData || initialValues}
              onSubmit={(values, actios) =>
                onSubmit(values, actios, setForcerender, editId)
              }
              validationSchema={validationSchema}
              enableReinitialize
            >
              {(f) => (
                <>
                  <Form className="modal-body">
                    <div className="container">
                      <div className="row justify-content-center">
                        {options.length > 0 && (
                          <FormikControl
                            control="select"
                            name="parent_id"
                            className="form-control"
                            options={options}
                            label="دسته والد"
                          />
                        )}
                        <FormikControl
                          control="input"
                          name="title"
                          className="form-control"
                          placeholder="عنوان دسته"
                          label="عنوان دسته"
                        />

                        <FormikControl
                          control="textarea"
                          name="descriptions"
                          className="form-control"
                          placeholder="توضیحات"
                          rows="5"
                        />

                        {!editId ? (
                          <FormikControl
                            control="file"
                            name="image"
                            className="form-control"
                            placeholder="تصویر"
                          />
                        ) : null}

                        <FormikControl
                          control="switch"
                          name="is_active"
                          className="form-check-input"
                        />

                        <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                          <Button f={f} />
                        </div>
                      </div>
                    </div>
                  </Form>
                </>
              )}
            </Formik>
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

export default ModalCategory;
