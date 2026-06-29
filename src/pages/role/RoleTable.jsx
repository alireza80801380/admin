import React, { useEffect } from "react";
import { deleteRole, getRoles } from "../../services/roles";
import RoleActtions from "./roleAction/RoleActtions";
import PageTabel from "../../components/PageTabel";
import { Outlet } from "react-router";
import { alert, confirm } from "../../utils/sweetAlert";

const RoleTable = () => {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    getData();
  }, []);


  const handelDelete = async (id)=>{
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteRole(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  }

  const getData = async () => {
    const res = await getRoles();
    if (res.status === 200) {
      setData(res.data.data);
    }
  };

  const dataInfo = [
    {
      field: "id",
      title: "#",
    },
    {
      field: "title",
      title: "عنوان",
    },
    {
      field: "description",
      title: "توضیحات",
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <RoleActtions item={item} handelDelete={handelDelete} />
      ),
    },
  ];

  return (
    <>
      <PageTabel data={data} dataInfo={dataInfo} />
      <Outlet context={{ setData }} />
    </>
  );
};

export default RoleTable;
