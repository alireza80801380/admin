import React, { useEffect, useState } from "react";
import PageTable from "../../../components/PageTabel";
import { deleteAttribute, getAttributes } from "../../../services/category";
import { useLocation } from "react-router";
import CategoryShow from "../categoryactions/categoryShow";
import FormikControl from "../../../components/form/FormikControl";
import { Form, Formik } from "formik";
import { alert, confirm } from "../../../utils/sweetAlert";
import { initalValues, onSubmit, validationSchema } from "./core";
import ActionAttributes from "./ActionAttributes";

const AddAttribute = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [reinitialdata, setReinitialdata] = useState(null);
  const location = useLocation();
  const { state } = location;

  const handelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        const res = await deleteAttribute(id);
        if (res.status === 200) {
          alert("پاک شد", true);
          setData(data.filter((item) => item.id !== id));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "title", title: "عنوان" },
    { field: "unit", title: "واحد" },
  ];

  const additionalInfo = [
    {
      title: "عملیات",
      elements: (item) => (
        <ActionAttributes
          item={item}
          handelDelete={handelDelete}
          setEditId={setEditId}
        />
      ),
    },
    {
      title: "نمایش",
      elements: (item) => (
        <CategoryShow isActive={item.in_filter ? true : false} />
      ),
    },
  ];

  const getAttributeData = async (id) => {
    try {
      const res = await getAttributes(id);
      if (res.status === 200) {
        setData(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAttributeData(state.id);
  }, [state.id]);

  useEffect(() => {    
    setReinitialdata({
      title: editId?.title || "",
      unit: editId?.unit  || "",
      in_filter: editId?.in_filter ? true : false,
    });
    
  }, [editId]);

  console.log(reinitialdata);
  

  return (
    <div className="w-full h-full flex absolute flex-col items-center top-12 left-0 ">
      <div>
        <h5 className="modal-title flex-fill" id="exampleModalLabel">
          {editId ? "ویرایش ویژگی" : "افزودن ویژگی"}
        </h5>
      </div>
      <div className="w-10/12">
        <div className="row justify-content-center">
          <Formik
            initialValues={reinitialdata || initalValues}
            validationSchema={validationSchema}
            onSubmit={(values) => onSubmit(values, setData, state.id, editId)}
            enableReinitialize
          >
            <Form className="row my-3 justify-content-center align-items-center">
              <FormikControl
                control="input"
                name="title"
                className="form-control"
                placeholder="عنوان ویژگی جدید"
                type="text"
                col={4}
                label="none"
              />
              <FormikControl
                control="input"
                name="unit"
                className="form-control"
                placeholder="واحد ویژگی جدید"
                type="text"
                col={4}
                label="none"
              />
              <FormikControl
                control="switch2"
                name="in_filter"
                placeholder="عنوان دسته بندی"
                type="text"
              />
              <div className="col-4 col-lg-2 d-flex justify-content-center align-items-center my-1">
                <button
                  className="fas fa-check text-light bg-success rounded-circle p-2 mx-1 hoverable_text hoverable pointer has_tooltip hoverable_text"
                  title="ثبت ویژگی"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  type="submit"
                ></button>
                {editId && (
                  <button
                    type="button"
                    onClick={() => setEditId(null)}
                    className="btn-sm btn-danger "
                  >
                    انصراف
                  </button>
                )}
              </div>
            </Form>
          </Formik>
          <hr />
          <div className="row justify-content-between"></div>
          <PageTable
            data={data}
            dataInfo={dataInfo}
            additionalInfo={additionalInfo}
            editId={editId}
          />
        </div>
      </div>
    </div>
  );
};

export default AddAttribute;
