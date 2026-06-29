import React, { Fragment, useEffect, useState } from "react";
import PaginatedTableData from "../../components/PaginatedTableData";
import ProductActions from "./productActions/ProductActions";
import { deleteProduct, getProducts, toggle_notification } from "../../services/product";
import { alert, confirm } from "../../utils/sweetAlert";
import ProductModal from "./ProductModal";

const ProductTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [searchChar, setSearchChar] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [totalPage, setTotalPage] = useState([]);

  useEffect(() => {
    if(searchChar) {
      getProductsData(1, 1, searchChar);
    }else {
      getProductsData(pageCount, 10);
    }
  }, [searchChar, pageCount]);

  

  const handleDelete = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteProduct(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setData(data.filter((item) => item.id !== id));
      }
    }
  };

  const handle_toggel_status = async (id) => {
    const res = await toggle_notification(id);
    if (res.status === 200) {
      alert("وضعیت با موفقیت تغییر یافت", true);
    }
  };

  const getProductsData = async (pageCount, limit, value) => {
    setLoading(true);
    const res = await getProducts(pageCount, limit, value);
    res && setLoading(false);
    if (res.status === 200) {
      setData(res.data.data);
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
      title: "دسته بندی",
      elements: (item) => item.categories[0]?.title,
    },
    {
      field: "title",
      title: "عنوان",
    },
    {
      field: "price",
      title: "قیمت",
    },
    {
      field: "stock",
      title: "موجودی",
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <ProductActions
          item={item}
          handleDelete={handleDelete}
          setEditId={setEditId}
          handle_toggel_status={handle_toggel_status}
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
      />
      <ProductModal editId={editId} />
    </>
  );
};

export default ProductTable;
