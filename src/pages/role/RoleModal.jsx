import React, { useEffect } from "react";
import ModalPortal from "../../components/ModalPortal";
import { useLocation, useNavigate, useOutletContext } from "react-router";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import FormikControl from "../../components/form/FormikControl";
import { getAllPermissions } from "../../services/permissions";
import { addRole, editPermissions, editRole } from "../../services/roles";
import { alert } from "../../utils/sweetAlert";

const initailValues = {
  title: "",
  description: "",
  permissions_id: [],
};

const onSubmit = async (values, setData, id,editType) => {
  if (id) {
    if(editType === "role"){
      const res = await editRole(id, values);
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === id);
        data[index] = res.data.data;
        return [...data];
      });
    }
    }else if (editType === 'permission') {
      const res = await editPermissions(id, values);
      if (res.status === 200) {
        alert("ویرایش با موفقیت انجام شد", true);
        setData((data) => {
          const index = data.findIndex((item) => item.id === id);
          data[index] = res.data.data;
          return [...data];
        });
      }
    }
    
  } else {
    const res = await addRole(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

const validationSchema = Yup.object({
  title: Yup.string().when('setPermission',{
    is : true,
    then:()=>null,
    otherwise : ()=> Yup.string().required("لطفا عنوان را وارد کنید"),
  }),
  description: Yup.string().when('setPermission',{
    is:true,
    then:()=>null,
    otherwise:()=>Yup.string().required("لطفا توضیحات را وارد کنید"),
  }),
  permissions_id: Yup.array().when('setPermission',{
    is:true,
    then:()=>Yup.array().required("لطفا دسترسی ها را انتخاب کنید").min(1,"لطفا حداقل یک دسترسی را انتخاب کنید"),
  })
});

const RoleModal = () => {
  const [permissions, setPermissions] = React.useState([]);
  const [reInitailValues, setReInitailValues] = React.useState(initailValues);
  const navigate = useNavigate();
  const location = useLocation();
  const id = location?.state?.item?.id;
  const editType = location?.state?.editType;

  const { setData } = useOutletContext();
  useEffect(() => {
    getPermissions();
  }, []);

  useEffect(() => {
    if (location?.state) {
      const permission = location?.state?.item?.permissions.map(
        (item) => item.id
      );
      if (editType == "role") {
        setReInitailValues({
          title: location?.state?.item.title,
          description: location?.state?.item.description,
        });
      } else if (editType == "permission") {
        setReInitailValues({
          permissions_id: permission,
          setPermission: true,
        });
      }
    }
  }, [location.state]);

  const getPermissions = async () => {
    const res = await getAllPermissions();
    const data = res.data.data.map((item) => {
      return { id: item.id, title: item.description };
    });
    if (res.status === 200) {
      setPermissions(data);
    }
  };

  return (
    <ModalPortal>
      <div className="show d-block animate__animated animate__fadeInDownBig h-dvh">
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title flex-fill" id="exampleModalLabel">
                {!editType
                  ? "افزودن نقش"
                  : editType == "role"
                  ? "ویرایش نقش"
                  : editType == "permission"
                  ? "ویرایش دسترسی ها"
                  : ""}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate("/Role")}
              ></button>
            </div>
            <div className="modal-body">
              <div className="container">
                <Formik
                  initialValues={reInitailValues || initailValues}
                  onSubmit={(values) => onSubmit(values, setData, id,editType)}
                  validationSchema={validationSchema}
                  enableReinitialize
                >
                  <Form>
                    <div className="row justify-content-center">
                      {editType !== "permission" ? (
                        <>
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
                            label="توضیحات"
                            name="description"
                            className="col-12 form-control"
                          />
                        </>
                      ) : null}

                      {editType !== "role" ? (
                        <FormikControl
                          control="checkboxs"
                          label="دسترسی ها"
                          name="permissions_id"
                          options={permissions}
                          className="col-12"
                        />
                      ) : null}

                      <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                        <button className="btn btn-primary " type="submit">
                          ذخیره
                        </button>
                      </div>
                    </div>
                  </Form>
                </Formik>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/Role")}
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

export default RoleModal;
