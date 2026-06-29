import React, { useEffect, useState } from "react";
import { deleteOrder, getOrders } from "../../services/order";
import PaginatedTableData from "../../components/PaginatedTableData";
import { Outlet } from "react-router";
import ActionOrder from "./action/ActionOrder";
import { alert, confirm } from "../../utils/sweetAlert";
import { rexgexAmount } from "../../utils/regexamount";
import moment from "moment-jalaali";

const OrderTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [, setEditId] = useState(null);
  const [searchChar, setSearchChar] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [totalPage, setTotalPage] = useState([]);

  useEffect(() => {
    if (searchChar) {
      getOrderesData(1, 1, searchChar);
    } else {
      getOrderesData(pageCount, 10);
    }
  }, [searchChar, pageCount]);

  const handleDelete = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteOrder(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  };

  const getOrderesData = async (pageCount, limit, value) => {
    setLoading(true);
    const res = await getOrders(pageCount, limit, value);
    res && setLoading(false);
    if (res.status === 200) {
      setData(res.data.data.data);
      let total = [];
      for (let i = 1; i <= res.data.last_page; i++) {
        total.push(i);
      }
      setTotalPage(total);
    }
  };

  const search = (value) => {
    setSearchChar(value);
  };

  const dataInfo = [
    {
      field: "id",
      title: "#",
    },
    {
      field: "",
      title: "ایدی کاربر",
      elements: (item) => item.user?.id,
    },
    {
      field: "",
      title: "نام کاربر",
      elements: (item) => item.user?.first_name,
    },
    {
      field: "",
      title: "موبایل کاربر",
      elements: (item) => item.user?.phone,
    },
    {
      field: "",
      title: "کد سبد",
      elements: (item) => item.cart_id,
    },
    {
      field: "",
      title: "تاریخ پرداخت",
      elements: (item) => moment(item.created_at).format("jYYYY/jMM/jDD"),
    },
    {
      field: "",
      title: "قیمت کل",
      elements: (item) => rexgexAmount(item.amount),
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <ActionOrder
          item={item}
          handleDelete={handleDelete}
          setEditId={setEditId}
        />
      ),
    },
  ];

  return (
    <>
      <PaginatedTableData
        productData={data}
        dataInfo={dataInfo}
        totalPage={totalPage}
        pageCount={pageCount}
        loading={loading}
        setPageCount={setPageCount}
        search={search}
        setEditId={setEditId}
        isNavigate={"/Order/orderModal"}
      />
      <Outlet context={{ setData }} />
    </>
  );
};

export default OrderTable;
