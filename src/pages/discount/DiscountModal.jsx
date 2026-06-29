import React, { useEffect, useState } from "react";
import "animate.css";
import ModalPortal from "../../components/ModalPortal";
import {
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router";
import * as Yup from "yup";
import { Formik, Form } from "formik";
import FormikControl from "../../components/form/FormikControl";
import { allTitlesProduct } from "../../services/product";
import { editDiscount, postDicount } from "../../services/discount";
import moment from "moment-jalaali";
import { alert } from "../../utils/sweetAlert";

const initailValues = {
  title: "",
  code: "",
  percent: 0,
  expire_at: "",
  for_all: true,
  product_ids: "",
};

const onSubmit = async (values, setData, reData) => {

  if (values.for_all) {
    values.product_ids = "";
  }  

  values = {
    ...values,
    expire_at: moment(values.expire_at, "jYYYY,jMM,jDD").format("YYYY-MM-DD"),
  };




  if (reData) {
    const res = await editDiscount(reData.id, values);
    console.log(res.data.data);
    
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === reData.id);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await postDicount(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

const vaildationSchema = Yup.object().shape({
  title: Yup.string().required("لطفا عنوان را وارد کنید"),
  code: Yup.string().required("لطفا کد را وارد کنید"),
  percent: Yup.number().required("لطفا درصد را وارد کنید"),
  expire_at: Yup.string().required("لطفا تاریخ را وارد کنید"),
  for_all: Yup.bool(),
  product_ids: Yup.string().when("for_all", {
    is: false,
    then: (schema) => schema.required("لطفا محصول را انتخاب کنید"),
  }),
});

const DiscountModal = () => {
  const [product, setProduct] = useState([]);
  const [reinitalValues, setReinitailValues] = useState(initailValues);
  const navigate = useNavigate();
  const { setData } = useOutletContext();
  const location = useLocation();
  const reData = location.state;
  

  useEffect(() => {
    getProducts();
    if (reData) {
      setReinitailValues({
        title: reData?.title,
        code: reData?.code,
        percent: reData?.percent,
        expire_at: moment(reData?.expire_at, "YYYY-MM-DD").format(
          "jYYYY,jMM,jDD"
        ),
        product_ids: reData?.products,
        for_all: reData?.for_all ? true : false,
      });
    }
  }, []);

  const getProducts = async () => {
    const res = await allTitlesProduct();
    if (res.status === 200) {
      setProduct(res.data.data);
    }
  };

  return (
    <ModalPortal>
      <div className="show d-block animate__animated animate__fadeInDownBig">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن کد تخفیف
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate("/Discount")}
              ></button>
            </div>
            <div className="modal-body">
              <div className="container">
                <Formik
                  initialValues={reinitalValues || initailValues}
                  validationSchema={vaildationSchema}
                  onSubmit={(values) => onSubmit(values, setData, reData)}
                  enableReinitialize
                >
                  {(formik) => (
                    <Form className="row justify-content-center">
                      <FormikControl
                        control="input"
                        type="text"
                        label="عنوان"
                        name="title"
                        className="form-control"
                        placeholder="عنوان"
                      />

                      <FormikControl
                        control="input"
                        type="text"
                        label="کد"
                        name="code"
                        className="form-control"
                        placeholder="کد تخفیف"
                      />
                      <FormikControl
                        control="input"
                        type="number"
                        label="درصد تخفیف"
                        name="percent"
                        className="form-control"
                        placeholder="درصد تخفیف"
                      />
                      <FormikControl
                        control="date"
                        label="تاریخ اعتبار"
                        name="expire_at"
                        className="form-control"
                        placeholder="مثلا 1400/10/10"
                        formik={formik}
                      />
                      <FormikControl
                        control="switch2"
                        name="for_all"
                        label="کد تخفیف برای همه محصولات"
                      />

                      {!formik.values.for_all && (
                        <FormikControl
                          control="multiselect"
                          label="محصول"
                          name="product_ids"
                          className="form-control"
                          options={product}
                          formik={formik}
                          editData={reData?.products}
                        />
                      )}

                      <div className="btn_box text-center col-12">
                        <button className="btn btn-primary " type="submit">
                          ذخیره
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={() => navigate("/Discount")}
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

export default DiscountModal;
