import React, { useEffect } from "react";
import ModalPortal from "../../components/ModalPortal";
import { Form, Formik } from "formik";
import FormikControl from "../../components/form/FormikControl";
import * as Yup from "yup";
import { getOneProduct, getProducts } from "../../services/product";
import { addCart, editCart, getOneCart } from "../../services/cart";
import { alert } from "../../utils/sweetAlert";
import { useLocation, useNavigate, useOutletContext } from "react-router";

const initialValues = {
  user_id: "",
  products: "",
  product_id: "",
  color_id: "",
  guarantee_id: "",
  count: "",
};

const onSubmit = async (values, products, setData, editId) => {
  values = {
    user_id: values.user_id,
    products,
  };  

  if (editId) {
    const res = await editCart(editId, values);
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === editId);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addCart(values);    
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

const vaildationSchema = Yup.object({
  user_id: Yup.string().required("لطفا کاربر را انتخاب کنید"),
  product_id: Yup.string().required("لطفا محصول را انتخاب کنید"),
  color_id: Yup.number(),
  guarantee_id: Yup.number(),
  count: Yup.number().required("لطفا تعداد را وارد کنید"),
});

const CartModal = () => {
  const [allProducts, setAllProducts] = React.useState([]);
  const [allColors, setAllColors] = React.useState([]);
  const [allGuarantees, setAllGuarantees] = React.useState([]);
  const [products, setProducts] = React.useState([]);
  const [reintialvalues, setReintialvalues] = React.useState(initialValues);
  const [price, setPrice] = React.useState(0);
  const {setData} = useOutletContext()
  const naigate = useNavigate();
  const location = useLocation();
  const editId = location.state?.id;

  useEffect(() => {
    getAllProducts();
  }, []);

  useEffect(() => {
    getonecart();
  }, [editId]);

  const getonecart = async () => {
    const res = await getOneCart(editId);    
    const data = res.data.data;
    if (res.status == 200) {
      setReintialvalues({
        user_id: data.user.id,
      });
      for (const item of data.items) {        
        setProducts(product=>{
          return [
            ...product,
            {
              product_id: item.product?.id,
              color_id: item.color?.id,
              guarantee_id: item.guarantee?.id,
              count: item?.count,
              price: item?.product.price
            },
          ]
        });
      }
    }
  };
  

  const getAllProducts = async () => {
    const res = await getProducts();
    if (res.status === 200) {
      setAllProducts(
        res.data.data.map((item) => ({ label: item.title, value: item.id }))
      );
    }
  };

  const handleChange = async (e, formik) => {
    const res = await getOneProduct(e.value);
    if (res.status === 200) {
      formik.setFieldValue("product_id", e.value);
      setPrice(res.data.data.price);
      setAllColors(
        res.data.data.colors.map((item) => ({
          label: item.title,
          value: item.id,
        }))
      );
      setAllGuarantees(
        res.data.data.guarantees.map((item) => ({
          label: item.title,
          value: item.id,
        }))
      );
    }
  };

  const handleSetProduct = (formik) => {
    setProducts([
      ...products,
      {
        product_id: formik.values.product_id,
        color_id: formik.values.color_id,
        guarantee_id: formik.values.guarantee_id,
        count: formik.values.count,
        price: price,
      },
    ]);
  };

  const handleRemoveProduct = (id) => {
    setProducts(products.filter((item, index) => index !== id));
  };

  return (
    <ModalPortal>
      <div className="show block animate__animated animate__fadeIn h-dvh">
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                جزئیات سبد خرید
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
                  initialValues={reintialvalues || initialValues}
                  onSubmit={(values) => onSubmit(values, products, setData, editId)}
                  validationSchema={vaildationSchema}
                  enableReinitialize
                >
                  {(formik) => (
                    <Form className="row my-3 justify-content-center">
                      <FormikControl
                        control="input"
                        type="text"
                        label="ایدی کاربر"
                        name="user_id"
                        placeholder="ایدی کاربر"
                        className="col-lg-4 form-control"
                      />
                      <FormikControl
                        control="searchableselect"
                        label="محصول"
                        name="product_id"
                        placeholder="محصول"
                        options={allProducts}
                        onChange={(e) => handleChange(e, formik)}
                      />
                      <FormikControl
                        control="searchableselect"
                        label="رنگ"
                        name="color_id"
                        placeholder="رنگ"
                        options={allColors}
                        formik={formik}
                      />
                      <FormikControl
                        control="searchableselect"
                        label="گارانتی"
                        name="guarantee_id"
                        placeholder="گارانتی"
                        options={allGuarantees}
                        formik={formik}
                      />
                      <FormikControl
                        control="input"
                        type="number"
                        label="تعداد"
                        name="count"
                        placeholder="تعداد"
                        className="col-lg-4 form-control"
                      />
                      <div className="col-4 col-lg-1 d-flex justify-content-center align-items-center my-1">
                        <i
                          className="fas fa-check text-light bg-success rounded-circle p-2 mx-1 hoverable_text hoverable pointer has_tooltip hoverable_text"
                          title="ثبت ویژگی"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          onClick={() => handleSetProduct(formik)}
                        ></i>
                      </div>
                      <hr className="mt-3" />
                      <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                        <button className="btn btn-primary">ذخیره</button>
                      </div>
                    </Form>
                  )}
                </Formik>
                <div className="row justify-content-center">
                  {products.map((item, index) => {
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
                            <i
                              className="fas fa-times text-danger hoverable_text pointer mx-1 has_tooltip"
                              title="حذف محصول از سبد"
                              data-bs-placement="top"
                              onClick={() => handleRemoveProduct(index)}
                            ></i>
                            (محصول شماره :{item.product_id}),
                            {item.color_id
                              ? `(رنگ شماره :${item.color_id})`
                              : ""}
                            {item.guarantee_id
                              ? `(گارانتی شماره :${item.guarantee_id})`
                              : ""}{" "}
                            ,{item.price ? `(قیمت :${item.price})` : ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  <div className="col-6">
                    <div
                      className="input-group my-3"
                      style={{ direction: "ltr" }}
                    >
                      <span className="input-group-text justify-content-center w-75">
                        {products.reduce((a, b) => a + b.count * b.price, 0)}
                      </span>
                      <span className="input-group-text w-25 text-center">
                        {" "}
                        جمع کل{" "}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={() => naigate("/cart")}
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

export default CartModal;
