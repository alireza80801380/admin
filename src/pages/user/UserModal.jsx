import React, { useEffect } from "react";
import ModalPortal from "../../components/ModalPortal";
import { useLocation, useNavigate, useOutletContext } from "react-router";
import { Formik, Form } from "formik";
import FormikControl from "../../components/form/FormikControl";
import * as Yup from "yup";
import { Title } from "chart.js";
import moment from "moment-jalaali";
import { getRoles } from "../../services/roles";
import { addUser, editUser } from "../../services/user";
import { alert } from "../../utils/sweetAlert";

const initialValues = {
  user_name: "",
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  password: "",
  birth_date: "",
  gender: "",
  roles_id: [],
};

const onSubmit = async (values, setData, editId) => {
  
  values = {
    ...values,
    roles_id: values.roles_id.split("-").map((item) => parseInt(item)),
    gender: values.gender === "مرد" ? 1 : 0,
  };
  if (values.birth_date) {
    values.birth_date = moment(values.birth_date, "jYYYY,jMM,jDD").format(
      "YYYY-MM-DD"
    );
  }

  if (editId) {
    const res = await editUser(editId, values);    
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === editId);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addUser(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

const validationSchema = Yup.object({
  user_name: Yup.string().required("نام کاربری الزامی است"),
  first_name: Yup.string().required("نام الزامی است"),
  last_name: Yup.string().required("نام خانوادگی الزامی است"),
  phone: Yup.string().required("شماره همراه الزامی است"),
  email: Yup.string().required("ایمیل الزامی است"),
  password: Yup.string().when("isedit", {
    is: false,
    then: ()=> Yup.string().required("پسورد الزامی است"),
    otherwise:()=> Yup.string(),
  }),
  birth_date: Yup.string(),
  gender: Yup.string().required("جنسیت الزامی است"),
  roles_id: Yup.string().required("نقش الزامی است"),
});

const UserModal = () => {
  const [roleOptions, setRoleOptions] = React.useState([]);
  const [reinitalize, setReinitialize] = React.useState(initialValues);
  const navigate = useNavigate();
  const location = useLocation();
  const { setData } = useOutletContext();
  const editItem = location.state;
  

  useEffect(() => {
    if (editItem) {
      setReinitialize({
        user_name: editItem.user_name || "",
        first_name: editItem.first_name || "",
        last_name: editItem.last_name || "",
        phone: editItem.phone || "",
        email: editItem.email || "",
        password: "",
        birth_date: moment(editItem.birth_date).format("jYYYY/jMM/jDD") || "",
        gender: editItem.gender === 1 ? "مرد" : "زن",
        roles_id: editItem.roles.map((item) => item.id) || "",
        isedit: true,
      });
    }
  }, [editItem]);

  useEffect(() => {
    getAllRole();
  }, []);

  const getAllRole = async () => {
    const res = await getRoles();
    if (res.status === 200) {
      const data = res.data.data.map((item) => {
        return { id: item.id, title: item.title };
      });
      setRoleOptions(data);
    }
  };
  return (
    <ModalPortal>
      <div className="show block animate__animated animate__fadeIn h-dvh">
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                افزودن کاربر
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate("/user")}
              ></button>
            </div>
            <div className="modal-body">
              <div className="container">
                <Formik
                  initialValues={reinitalize || initialValues}
                  onSubmit={(values) => onSubmit(values, setData, editItem?.id)}
                  validationSchema={validationSchema}
                  enableReinitialize
                >
                  {(formik) => (
                    <Form>
                      <div className="row justify-content-center">
                        <FormikControl
                          control="input"
                          type="text"
                          label="نام کاربری"
                          name="user_name"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="نام"
                          name="first_name"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="نام خانوادگی"
                          name="last_name"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="شماره همراه"
                          name="phone"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="رمز عبور"
                          name="password"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="input"
                          type="email"
                          label="ایمیل"
                          name="email"
                          className="col-12 col-md-6 col-lg-8 form-control"
                        />
                        <FormikControl
                          control="date"
                          label="تاریخ تولد"
                          name="birth_date"
                          className="col-12 col-md-6 col-lg-8 form-control"
                          formik={formik}
                        />
                        <FormikControl
                          control="select"
                          type="text"
                          label="جنسیت"
                          name="gender"
                          className="col-12 col-md-6 col-lg-8 form-control"
                          options={[
                            { label: "مرد", value: "مرد" },
                            { label: "زن", value: "زن" },
                          ]}
                        />
                        <FormikControl
                          control="multiselect"
                          type="text"
                          label="نقش"
                          name="roles_id"
                          className="col-12 col-md-6 col-lg-8 form-control"
                          options={roleOptions}
                          formik={formik}
                          editData={editItem?.id}
                        />
                        <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                          <button className="btn btn-primary" type="submit">
                            ذخیره
                          </button>
                        </div>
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
                onClick={() => navigate("/user")}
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

export default UserModal;
