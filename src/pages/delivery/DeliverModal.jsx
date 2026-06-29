import React from "react";
import ModalPortal from "../../components/ModalPortal";
import { Formik, Form } from "formik";
import FormikControl from "../../components/form/FormikControl";
import * as Yup from "yup";
import { addDelivery, editDelivery } from "../../services/deliverys";
import { alert } from "../../utils/sweetAlert";

const initailValues = {
  title: "",
  amount: "",
  time: "",
  time_unit: "",
};

const vaildationSchema = Yup.object().shape({
  title: Yup.string().required("لطفا عنوان را وارد کنید"),
  amount: Yup.number().required("لطفا مبلغ را وارد کنید"),
  time: Yup.number()
    .typeError("لطفا عدد وارد کنید")
    .required("لطفا زمان را وارد کنید"),
  time_unit: Yup.string().required("لطفا واحد زمان را وارد کنید"),
});

const onSubmit = async (values, setData, id) => {
  values = {
    ...values,
    time: typeof values.time === "string" ? parseInt(values.time) : values.time,
  };
  if (id) {
    const res = await editDelivery(id, values);
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === id);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addDelivery(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

const DeliverModal = ({ editId, setData }) => {
  const [reinitalValues, setReinitailValues] = React.useState(initailValues);

  React.useEffect(() => {
    if (editId) {
      setReinitailValues(editId);
    } else {
      setReinitailValues(initailValues);
    }
  }, [editId]);

  return (
    <ModalPortal>
      <div
        className="modal fade"
        id="add_delivery_modal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن روش ارسال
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
                  initialValues={reinitalValues || initailValues}
                  validationSchema={vaildationSchema}
                  onSubmit={(values) => onSubmit(values, setData, editId.id)}
                  enableReinitialize
                >
                  <Form className="row justify-content-center">
                    <FormikControl
                      control="input"
                      type="text"
                      label="عنوان"
                      name="title"
                      className="col-12 form-control"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="بها"
                      name="amount"
                      className="col-12 form-control"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="زمان"
                      name="time"
                      className="col-12 form-control"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="واحد زمان"
                      name="time_unit"
                      className="col-12 form-control"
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

export default DeliverModal;
