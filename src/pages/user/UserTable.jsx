import React, { useEffect, useState } from "react";
import { deleteUser, getAllUsers } from "../../services/user";
import PaginatedTableData from "../../components/PaginatedTableData";
import { Outlet } from "react-router";
import UserAction from "./actions/UserAction";
import { alert, confirm } from "../../utils/sweetAlert";

const UserTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [searchChar, setSearchChar] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [totalPage, setTotalPage] = useState([]);


  useEffect(() => {    
    if (searchChar) {
      getusers(1, 5, searchChar);
    }
    getusers(pageCount, 20, searchChar);
  }, [pageCount, searchChar]);

  
  const getusers = async (pageCount, limit, value) => {
    setLoading(true);
    const res = await getAllUsers(pageCount, limit, value);    
    res && setLoading(false);
    if (res.status === 200) {
      setData(res.data.data.data);
      let total = [];
      for (let i = 1; i <= res.data.data.last_page; i++) {
        total.push(i);
      }
      setTotalPage(total);
    }
  };

  const handelDelete = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteUser(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  };

  const search = (value) => {
    setSearchChar(value);
    getusers(1, 5, value);
  };

  const dataInfo = [
    {
      field: "id",
      title: "#",
    },
    {
      field: "user_name",
      title: "نام کاربری",
    },
    {
      field: "phone",
      title: "موبایل",
    },
    {
      field: "email",
      title: "ایمیل",
    },
    {
      field: "",
      title: "جنسیت",
      elements: (item) => <span>{item.gender ? "مرد" : "زن"}</span>,
    },
    {
      field: "",
      title: "نقش کاربر",
      elements: (item) =>
        item.roles.map((item) => <span key={item.id}>{item.description}</span>),
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => <UserAction item={item} handelDelete={handelDelete} />,
    },
  ];

  const isNavigate = "/user/usermodal";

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
        isNavigate={isNavigate}
      />
      <Outlet context={{setData}} />
    </>
  );
};

export default UserTable;
