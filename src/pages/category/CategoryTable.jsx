import React, { Fragment, useEffect, useState } from "react";
import PageTabel from "../../components/PageTabel";
import { deleteCategory, getCategories } from "../../services/category";
import CategoryActions from "./categoryactions/categoryActions";
import CategoryShow from "./categoryactions/categoryShow";
import CategoryDate from "./categoryactions/categoryDate";
import { useLocation, useParams } from "react-router";
import ModalCategory from "./CategoryModal.jsx";
import { alert, confirm } from "../../utils/sweetAlert.js";

const CategoryTable = () => {
  const [data, setData] = useState([]);
  const [forcerender, setForcerender] = useState(1);
  const [editIds, setEditIds] = useState(null);
  const params = useParams();
  const location = useLocation();

  const getData = async () => {
    try {
      const res = await getCategories(`${params.id ? params.id : ""}`);
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        alert("پاک شد", true);
        await deleteCategory(id);
        setData(data.filter((item) => item.id !== id));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, [params, forcerender]);

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "parent_id", title: "زیرمجموعه" },
    { field: "title", title: "عنوان" },
    {
      field: "",
      title: "تاریخ",
      elements: (item) => <CategoryDate data={item} />,
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <CategoryActions item={item} handelDelete={handelDelete} />
      ),
    },
    {
      field: "",
      title: "نمایش",
      elements: (item) => (
        <CategoryShow isActive={item.show_in_menu ? true : false} />
      ),
    },
  ];

  return (
    <Fragment>
      {location.state ? (
        <div>
          <h4 className="text-center my-3 text-sky-400">{`دسته بندی ها :${location.state?.title}`}</h4>
        </div>
      ) : null}
      <PageTabel
        data={data}
        dataInfo={dataInfo}
        setButton={true}
        modalId="add_product_category_modal"
        setEditIds={setEditIds}
      />
      <ModalCategory setForcerender={setForcerender} />
    </Fragment>
  );
};

export default CategoryTable;
