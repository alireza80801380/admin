import React, { useEffect, useState } from "react";
import { alert, confirm } from "../../utils/sweetAlert";
import PaginatedTableData from "../../components/PaginatedTableData";
import { deleteCart, getCart } from "../../services/cart";
import CartAction from "./cartaction/CartAction";
import CartModal from "./CartModal";
import { Outlet } from "react-router";

const CartTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [, setEditId] = useState(null);
  const [searchChar, setSearchChar] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [totalPage, setTotalPage] = useState([]);


  useEffect(() => {
    if (searchChar) {
      getProductsData(1, 1, searchChar);
    } else {
      getProductsData(pageCount, 10);
    }
  }, [searchChar, pageCount]);

  const handleDelete = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteCart(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  };

  const getProductsData = async (pageCount, limit, value) => {
    setLoading(true);
    const res = await getCart(pageCount, limit, value);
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
      field: "user_id",
      title: "ایدی کاربر",
    },
    {
      field: "",
      title: "نام کاربر",
      elements: (item) => item.user?.first_name,
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <CartAction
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
        isNavigate={'/cart/addcart'}
      />
      <Outlet context={{setData}}/>
    </>
  );
};

export default CartTable;
