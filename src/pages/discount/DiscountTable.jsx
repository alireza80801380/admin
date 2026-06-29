import React, { useEffect } from "react";
import DiscountActions from "./actions/DiscountActions";
import { deleteDiscount, getDiscount } from "../../services/discount";
import PageTabel from "../../components/PageTabel";
import { Outlet } from "react-router";
import { alert, confirm } from "../../utils/sweetAlert";
import moment from "moment-jalaali";

const DiscountTable = () => {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    getData();
  }, []);

  const handelDelete = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteDiscount(id);      
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  };

  const getData = async () => {
    const res = await getDiscount();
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
      field: "",
      title: "تاریخ انقضا",
      elements: (item) => moment(item.expire_at).format("jYYYY/jMM/jDD"),
    },
    {
      field: "",
      title: "برای همه",
      elements: (item) => (item.for_all ? "بله" : "خیر"),
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <DiscountActions item={item} handelDelete={handelDelete} />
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

export default DiscountTable;
