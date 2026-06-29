import React, { useEffect } from "react";
import ModalPortal from "../../components/ModalPortal";
import { useLocation, useNavigate, useOutletContext } from "react-router";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import { getCart } from "../../services/cart";
import { getDelivery } from "../../services/deliverys";
import { getDiscount } from "../../services/discount";
import { rexgexAmount } from "../../utils/regexamount";
import moment from "moment-jalaali";
import { addOrder } from "../../services/order";
import { alert } from "../../utils/sweetAlert";

const initailValues = {
  cart_id: "",
  discount_id: "",
  delivery_id: "",
  address: "",
  phone: "",
  email: "",
  pay_at: "",
  pay_card_number: "",
  pay_bank: "",
};

const onSubmit = async (values, setData) => {
  values = {
    ...values,
    pay_at: moment(values.pay_at, "jYYYY,jMM,jDD").format("YYYY-MM-DD"),
  };

  const res = await addOrder(values);
  if (res.status === 201) {
    alert("افزودن با موفقیت انجام شد", true);
    setData((data) => [...data, res.data.data]);
  }
};

let formikRef;

const OrderModal = () => {
  const [allCarts, setAllCarts] = React.useState([]);
  const [allDiscount, setAllDiscount] = React.useState([]);
  const [allDelivery, setAllDelivery] = React.useState([]);
  const [selectCart, setSelectCart] = React.useState(null);
  const [selectDiscount, setSelectDiscount] = React.useState(null);
  const [reinitalValues, setReinitailValues] = React.useState(initailValues);
  const { setData } = useOutletContext();
  const navigate = useNavigate();
  const loaction = useLocation();
  const oneOrder = loaction.state;
  
  

  useEffect(() => {
    getAllData();
  }, []);


  useEffect(() => {
    if (oneOrder) {
      setReinitailValues({
        cart_id: oneOrder.cart_id,
        discount_id: oneOrder.discount_id,
        delivery_id: oneOrder.delivery_id,
        address: oneOrder.address,
        phone: oneOrder.phone,
        email: oneOrder.email,
        pay_at: moment(oneOrder.pay_at, "YYYY-MM-DD").format("jYYYY,jMM,jDD"),
        pay_card_number: oneOrder.pay_card_number,
        pay_bank: oneOrder.pay_bank,
      });
    }
  }, [oneOrder]);

  const getAllData = async () => {
    const response = await getCart();
    setAllCarts(
      response.data.data.map((item) => {
        return { label: item.id, value: item.id };
      })
    );
    const response2 = await getDiscount();
    setAllDiscount(
      response2.data.data.map((item) => {
        return { label: item.title, value: item.id };
      })
    );

    const response3 = await getDelivery();
    setAllDelivery(
      response3.data.data.map((item) => {
        return { label: item.title, value: item.id };
      })
    );
  };
  const submitform = (formik) => {
    formik.submitForm();
  };
  const handlePrice = () => {
    let price = selectCart?.items.map(
      (item) => item.count * item.product.price
    );
    let total = price?.reduce((a, b) => a + b);
    const res = rexgexAmount(total);
    return res;
  };
  return (
    <ModalPortal>
      <div className="show block animate__animated animate__fadeIn h-dvh">
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن سفارش
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate(-1)}
              ></button>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row my-1 justify-content-center">
                  <Formik
                    initialValues={reinitalValues || initailValues}
                    onSubmit={(values) => onSubmit(values, setData)}
                    enableReinitialize
                  >
                    {(formik) => {
                      formikRef = formik;
                      return (
                        <Form className="row my-1 justify-content-center">
                          <FormikControl
                            control="searchableselect"
                            name="cart_id"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="سبد خرید"
                            options={allCarts}
                            formik={formik}
                            setSelect={setSelectCart}
                            typeRequest="cartid"
                            defaultValue={{id:oneOrder?.cart_id,type:"cartid"}}
                          />
                          <div className="col-12 col-md-4 col-lg-2 my-1">
                            <FormikControl
                              control="date2"
                              name="pay_at"
                              className="form-control"
                              placeholder="تاریخ پرداخت"
                              formik={formik}
                            />
                          </div>
                          <div className="col-12 col-md-4 col-lg-2 my-1">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="مبلغ پرداخت"
                              value={
                                selectCart ? "مبلغ" + " : " + handlePrice() : ""
                              }
                              disabled
                            />
                          </div>
                          <FormikControl
                            control="searchableselect"
                            type="text"
                            name="discount_id"
                            label="کد تخفیف"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="کد تخفیف"
                            options={allDiscount}
                            formik={formik}
                            setSelect={setSelectDiscount}
                            typeRequest="discountid"
                            defaultValue={{id:oneOrder?.discount_id, type : "discountid"}}
                          />
                          <div className="col-12 col-md-4 col-lg-2 my-1">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="درصد تخفیف"
                              value={
                                selectDiscount
                                  ? "درصد تخفیف" +
                                    " : " +
                                    selectDiscount?.percent
                                  : ""
                              }
                              disabled
                            />
                          </div>
                          <div className="col-12"></div>
                          <FormikControl
                            control="input2"
                            name="address"
                            className="col-12 col-md-10 my-1"
                            placeholder="ادرس"
                          />
                          <div className="col-12"></div>
                          <FormikControl
                            control="searchableselect"
                            type="text"
                            name="delivery_id"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="پست"
                            options={allDelivery}
                            formik={formik}
                            defaultValue={oneOrder?.delivery_id}
                          />
                          <FormikControl
                            control="input2"
                            name="phone"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="شماره تماس"
                          />
                          <FormikControl
                            control="input2"
                            name="email"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="ایمیل"
                          />
                          <FormikControl
                            control="input2"
                            name="pay_card_number"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="شماره کارت"
                          />
                          <FormikControl
                            control="input2"
                            name="pay_bank"
                            className="col-12 col-md-4 col-lg-2 my-1"
                            placeholder="بانک"
                          />
                        </Form>
                      );
                    }}
                  </Formik>
                  <hr className="mt-3" />
                </div>
                <div className="row justify-content-center">
                  {selectCart?.items?.map((item, index) => {
                    return (
                      <div
                        className="col-12 col-md-6 col-lg-8"
                        key={item.id + index}
                      >
                        <div
                          className="input-group my-3"
                          style={{ direction: "ltr" }}
                        >
                          <span className="input-group-text justify-content-center w_15">
                            عدد
                          </span>
                          <input
                            type="number"
                            className="form-control text-center w_15"
                            placeholder=""
                            value={item.count}
                            readOnly
                          />
                          <span className="input-group-text text-end w_70 font_08 d-flex align-items-center text_truncate">
                            (محصول شماره :{item.product_id}),
                            {item.color_id
                              ? `(رنگ شماره :${item.color_id})`
                              : ""}
                            {item.guarantee_id
                              ? `(گارانتی شماره :${item.guarantee_id})`
                              : ""}{" "}
                            ,{item.price || item.unit_price ? `(قیمت :${item.price||item.unit_price})` : ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {!oneOrder ? (
                  <div className="btn_box text-center col-12 mt-4">
                    <button
                      className="btn btn-primary"
                      onClick={() => submitform(formikRef)}
                    >
                      ذخیره
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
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

export default OrderModal;
