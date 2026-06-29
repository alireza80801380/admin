import React, { useEffect, useState } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import { initailValues, onSubmit, validationSchema } from "./core";


const ColorsModal = ({ setData, editId }) => {
  const [reInitailValues, setReInitailValues] = useState(initailValues);  



  const formatColor = (c) => {
  if (!c) return "#000000";
  if (typeof c !== "string") return "#000000";
  const s = c.trim();
  if (/^#[0-9A-Fa-f]{6}$/.test(s)) return s;
  if (/^[0-9A-Fa-f]{6}$/.test(s)) return `#${s}`;
  return "#000000";
};

  useEffect(() => {
    if (editId) {
      setReInitailValues({
        title: editId?.title || '',
        code: formatColor(editId?.code),
      });
    }else{
      setReInitailValues(initailValues);
    }
  }, [editId]);


  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_color_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                {editId ? "ویرایش رنگ" : "افزودن رنگ"}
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
                <Formik
                  initialValues={reInitailValues||initailValues}
                  onSubmit={(values) => onSubmit(values, setData, editId)}
                  validationSchema={validationSchema}
                  enableReinitialize
                >
                  <Form className="row justify-content-center">
                    <FormikControl
                      control="input"
                      type="text"
                      label="نام رنگ"
                      name="title"
                      className="form-control"
                    />
                    <FormikControl
                      control="color"
                      label="نام رنگ"
                      name="code"
                      className="col-12 col-md-6 col-lg-6"
                    />
                    <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                      <button className="btn btn-primary " type="submit">
                        ذخیره
                      </button>
                    </div>
                  </Form>
                </Formik>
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

export default ColorsModal;
