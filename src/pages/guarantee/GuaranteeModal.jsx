import React, { useState } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import { initailValues, onSubmit, validationSchema } from "./core";


const GuaranteeModal = ({ setData, editId }) => {
  const [reIntalValues, setReIntailValues] = useState(initailValues);
  

  React.useEffect(() => {
    if (editId) {
      setReIntailValues({
        title: editId?.title || "",
        descriptions: editId?.descriptions || "",
        length: editId?.length || "",
        length_unit: editId?.length_unit || "",
      });
    }else{
      setReIntailValues(initailValues);
    }
  }, [editId]);

  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_guarantee_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن گارانتی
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
                  initialValues={reIntalValues || initailValues}
                  onSubmit={(values) => onSubmit(values, setData, editId)}
                  validationSchema={validationSchema}
                  enableReinitialize
                >
                  <Form className="row justify-content-center">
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
                      label="توضیحات"
                      name="descriptions"
                      className="form-control"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="مدت"
                      name="length"
                      className="form-control"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="زمان"
                      name="length_unit"
                      className="form-control"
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

export default GuaranteeModal;
