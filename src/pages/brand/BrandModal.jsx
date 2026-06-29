import  { useState } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import { getOneBrands } from "../../services/brand";
import { useEffect } from "react";
import { initalValues, onSubmit, validationSchema } from "./core";


const BrandModal = ({ setData, editId }) => {
  const [reInatialValues, setReInatialValues] = useState(initalValues);
  const [editData, setEditData] = useState(null);

  const getOneBrand = async (id) => {
    if (!id) return;
    const res = await getOneBrands(id);
    if (res.status === 200) {
      setEditData(res.data.data);
    }
  };

  useEffect(() => {
    if(editId) {
       setReInatialValues({
      original_name: editData?.original_name || "",
      persian_name: editData?.persian_name || "",
      descriptions: editData?.descriptions || "",
      logo: editData?.logo,
    });
    }else{
      setReInatialValues(initalValues);
    }
   
  }, [editId, editData]);

  useEffect(() => {
    getOneBrand(editId);
  }, [editId]);

  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_brand_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                {editId ? "ویرایش برند" : "افزودن برند"}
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
                  initialValues={reInatialValues || initalValues}
                  onSubmit={(values, form) =>
                    onSubmit(values, form, setData, editId)
                  }
                  validationSchema={validationSchema}
                  enableReinitialize
                >
                  {(formik) => {
                    return (
                      <Form className="row justify-content-center">
                        <FormikControl
                          control="input"
                          type="text"
                          name="original_name"
                          className="form-control"
                          label="نام اصلی"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="نام فارسی"
                          className="form-control"
                          name="persian_name"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="توضیحات"
                          name="descriptions"
                          className="form-control"
                        />
                        <FormikControl
                          control="file"
                          type="file"
                          label="لوگو"
                          name="logo"
                          className="form-control"
                        />
                        <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                          <button
                            className="btn btn-primary disabled:opacity-30"
                            type="submit"
                            disabled={formik.isSubmitting}
                          >
                            {editId ? "ویرایش" : "افزودن"}
                          </button>
                        </div>
                      </Form>
                    );
                  }}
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

export default BrandModal;
